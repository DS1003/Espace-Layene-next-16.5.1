import { isAdminAuthenticated, isAdminPasswordConfigured } from '@/lib/admin-auth'
import {
  DEFAULT_ADMIN_USER,
  ROLE_PERMISSIONS,
  type AdminSession,
} from '@/lib/admin/permissions'

export async function getCurrentAdminSession(): Promise<AdminSession> {
  const passwordConfigured = isAdminPasswordConfigured()
  const authenticated = passwordConfigured ? await isAdminAuthenticated() : false

  if (!authenticated) {
    return {
      authenticated: false,
      passwordConfigured,
      user: null,
      permissions: [],
    }
  }

  return {
    authenticated: true,
    passwordConfigured,
    user: DEFAULT_ADMIN_USER,
    permissions: ROLE_PERMISSIONS[DEFAULT_ADMIN_USER.role],
  }
}
