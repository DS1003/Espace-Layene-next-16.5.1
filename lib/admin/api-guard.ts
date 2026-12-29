import type { NextResponse } from 'next/server'
import {
  hasAdminPermission,
  type AdminPermission,
  type AdminSession,
} from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { getClientIpHash, jsonNoStore, verifySameOrigin } from '@/lib/security'

export type AdminApiGuardResult =
  | { ok: true; session: AdminSession; ipHash: string }
  | { ok: false; response: NextResponse }

/**
 * Centralized server-side security guard for ALL /api/admin/* endpoints:
 * 1. CSRF defense-in-depth (Origin / Referer check on mutating methods)
 * 2. Revocable server-side session authentication check
 * 3. Explicit RBAC permission check
 * 4. Guaranteed `Cache-Control: no-store` on error responses
 */
export async function requireAdminApiAccess(
  request: Request,
  requiredPermission: AdminPermission,
): Promise<AdminApiGuardResult> {
  if (!verifySameOrigin(request)) {
    return {
      ok: false,
      response: jsonNoStore(
        { error: 'Origine de requête non autorisée.' },
        { status: 403 },
      ),
    }
  }

  const session = await getCurrentAdminSession()
  if (!session.authenticated || !session.user) {
    return {
      ok: false,
      response: jsonNoStore(
        { error: 'Authentification requise.' },
        { status: 401 },
      ),
    }
  }

  if (!hasAdminPermission(session.permissions, requiredPermission)) {
    return {
      ok: false,
      response: jsonNoStore(
        { error: 'Permissions insuffisantes pour cette opération.' },
        { status: 403 },
      ),
    }
  }

  return {
    ok: true,
    session,
    ipHash: getClientIpHash(request),
  }
}
