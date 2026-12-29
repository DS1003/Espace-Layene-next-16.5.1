export type AdminRole = 'super_admin' | 'editor' | 'moderator'

export type AdminPermission =
  | 'dashboard:view'
  | 'articles:manage'
  | 'messages:manage'
  | 'content:manage'
  | 'admin:settings'

export type AdminUserProfile = {
  displayName: string
  role: AdminRole
  roleLabel: string
  initials: string
  emailLabel: string
}

export type AdminSession = {
  authenticated: boolean
  passwordConfigured: boolean
  user: AdminUserProfile | null
  permissions: AdminPermission[]
}

export const ROLE_PERMISSIONS: Record<AdminRole, AdminPermission[]> = {
  super_admin: [
    'dashboard:view',
    'articles:manage',
    'messages:manage',
    'content:manage',
    'admin:settings',
  ],
  editor: ['dashboard:view', 'articles:manage', 'content:manage'],
  moderator: ['dashboard:view', 'messages:manage'],
}

export const DEFAULT_ADMIN_USER: AdminUserProfile = {
  displayName: 'Administrateur',
  role: 'super_admin',
  roleLabel: 'Administration générale',
  initials: 'EL',
  emailLabel: 'Espace Layène',
}

export function hasAdminPermission(
  permissions: readonly AdminPermission[],
  required: AdminPermission,
): boolean {
  return permissions.includes(required)
}
