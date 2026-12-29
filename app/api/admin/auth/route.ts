import { cookies } from 'next/headers'
import {
  ADMIN_COOKIE_NAME,
  buildAdminCookieOptions,
  buildClearAdminCookieOptions,
  isAdminAuthConfigured,
  isAdminAuthenticated,
  issueRevocableAdminSession,
  revokeAdminSessionToken,
  verifyAdminPassword,
} from '@/lib/admin-auth'
import {
  checkRateLimit,
  getClientIpHash,
  getSafeUserAgent,
  jsonNoStore,
  logAdminAudit,
  readJsonBodyWithLimit,
  resetRateLimit,
  verifySameOrigin,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

const AUTH_MAX_FAILED_ATTEMPTS = 5
const AUTH_WINDOW_SECONDS = 15 * 60 // 15 minutes
const AUTH_BLOCK_SECONDS = 15 * 60 // 15 minutes lockout
const AUTH_SCOPE = 'admin_login'

export async function GET() {
  const authenticated = isAdminAuthConfigured() ? await isAdminAuthenticated() : false
  return jsonNoStore({ authenticated })
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return jsonNoStore({ error: 'Origine de requête non autorisée.' }, { status: 403 })
  }

  if (!isAdminAuthConfigured()) {
    return jsonNoStore(
      { error: 'L’accès administrateur est temporairement indisponible.' },
      { status: 503 },
    )
  }

  const ipHash = getClientIpHash(request)

  // Check if IP is currently locked out before verifying password
  const preCheck = await checkRateLimit({
    scope: AUTH_SCOPE,
    keyHash: ipHash,
    maxHits: AUTH_MAX_FAILED_ATTEMPTS,
    windowSeconds: AUTH_WINDOW_SECONDS,
    blockSeconds: AUTH_BLOCK_SECONDS,
    increment: false,
  })

  if (!preCheck.allowed) {
    await logAdminAudit({
      action: 'auth.login_rate_limited',
      ipHash,
      meta: { retryAfterSeconds: preCheck.retryAfterSeconds },
    })
    return jsonNoStore(
      {
        error:
          'Trop de tentatives échouées. Veuillez patienter quelques minutes avant de réessayer.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(preCheck.retryAfterSeconds) },
      },
    )
  }

  const parsed = await readJsonBodyWithLimit<{ password?: unknown }>(request, 4 * 1024)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  const password = typeof parsed.data.password === 'string' ? parsed.data.password : ''
  if (!password || password.length > 256 || !verifyAdminPassword(password)) {
    const decision = await checkRateLimit({
      scope: AUTH_SCOPE,
      keyHash: ipHash,
      maxHits: AUTH_MAX_FAILED_ATTEMPTS,
      windowSeconds: AUTH_WINDOW_SECONDS,
      blockSeconds: AUTH_BLOCK_SECONDS,
      increment: true,
    })

    await logAdminAudit({
      action: 'auth.login_failed',
      ipHash,
      meta: { remainingAttempts: decision.remaining },
    })

    if (!decision.allowed) {
      return jsonNoStore(
        {
          error:
            'Trop de tentatives échouées. Veuillez patienter quelques minutes avant de réessayer.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(decision.retryAfterSeconds) },
        },
      )
    }

    return jsonNoStore({ error: 'Identifiants invalides.' }, { status: 401 })
  }

  try {
    await resetRateLimit(AUTH_SCOPE, ipHash)

    // Rotate out any pre-existing session cookie (prevents session fixation)
    const cookieStore = await cookies()
    const previousToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value
    if (previousToken) {
      await revokeAdminSessionToken(previousToken)
    }

    const token = await issueRevocableAdminSession({
      ipHash,
      userAgent: getSafeUserAgent(request),
    })

    await logAdminAudit({
      action: 'auth.login_success',
      ipHash,
    })

    const response = jsonNoStore({ authenticated: true })
    response.cookies.set({
      ...buildAdminCookieOptions(),
      value: token,
    })
    return response
  } catch (err) {
    console.error('[POST /api/admin/auth]', err)
    return jsonNoStore(
      { error: 'Impossible d’ouvrir la session pour le moment.' },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request) {
  if (!verifySameOrigin(request)) {
    return jsonNoStore({ error: 'Origine de requête non autorisée.' }, { status: 403 })
  }

  const ipHash = getClientIpHash(request)
  const cookieStore = await cookies()
  const existingToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value

  if (existingToken) {
    await revokeAdminSessionToken(existingToken)
    await logAdminAudit({
      action: 'auth.logout',
      ipHash,
    })
  }

  const response = jsonNoStore({ authenticated: false })
  response.cookies.set(buildClearAdminCookieOptions())
  return response
}
