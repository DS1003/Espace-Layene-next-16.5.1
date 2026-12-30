import {
  isCloudinaryConfigured,
  isOwnedCloudinaryPublicId,
  isTrustedCloudinaryUrl,
} from '@/lib/cloudinary'
import { getDbPool, isDatabaseConfigured } from '@/lib/db'
import { hasControlOrNewline } from '@/lib/security'
import {
  getFallbackPublicTeam,
  isValidTeamPhotoUrl,
  slugifyTeamName,
  TEAM_ICON_KEYS,
  TEAM_MEMBER_TYPES,
  TEAM_POLES,
  TEAM_TONES,
  type PublicTeamData,
  type TeamCollaborator,
  type TeamIconKey,
  type TeamMember,
  type TeamMemberRecord,
  type TeamMemberType,
  type TeamPole,
  type TeamTone,
  type TeamWriteInput,
} from '@/lib/team-content'

type TeamRow = {
  id: string | number
  slug: string
  name: string
  member_type: TeamMemberType
  pole: TeamPole
  tone: TeamTone
  icon: TeamIconKey | null
  roles_fr: string[] | null
  roles_ar: string[] | null
  roles_wo: string[] | null
  photo_url: string | null
  photo_public_id: string | null
  hide_avatar: boolean
  featured: boolean
  sort_order: number
  is_active: boolean
  created_at: Date | string
  updated_at: Date | string
}

const TEAM_COLUMNS = `
  id, slug, name, member_type, pole, tone, icon,
  roles_fr, roles_ar, roles_wo,
  photo_url, photo_public_id,
  hide_avatar, featured, sort_order, is_active,
  created_at, updated_at
`

function toIso(val: Date | string): string {
  return val instanceof Date ? val.toISOString() : new Date(val).toISOString()
}

function mapRow(row: TeamRow): TeamMemberRecord {
  return {
    id: Number(row.id),
    slug: row.slug,
    name: row.name,
    memberType: row.member_type,
    pole: row.pole,
    tone: row.tone,
    icon: row.icon,
    rolesFr: Array.isArray(row.roles_fr) ? row.roles_fr : [],
    rolesAr: Array.isArray(row.roles_ar) ? row.roles_ar : [],
    rolesWo: Array.isArray(row.roles_wo) ? row.roles_wo : [],
    photoUrl: row.photo_url,
    photoPublicId: row.photo_public_id,
    hideAvatar: Boolean(row.hide_avatar),
    featured: Boolean(row.featured),
    sortOrder: Number(row.sort_order) || 0,
    isActive: Boolean(row.is_active),
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  }
}

function normalizeRoleList(raw: unknown, fallback?: string[]): string[] {
  let list: string[] = []
  if (Array.isArray(raw)) {
    list = raw
      .filter((item): item is string => typeof item === 'string')
      .map((item) => item.replace(/[\r\n\0]+/g, ' ').trim())
      .filter(Boolean)
      .slice(0, 4)
      .map((item) => item.slice(0, 120))
  } else if (typeof raw === 'string') {
    list = raw
      .split(/\r?\n/)
      .map((item) => item.replace(/\0/g, '').trim())
      .filter(Boolean)
      .slice(0, 4)
      .map((item) => item.slice(0, 120))
  }
  return list.length > 0 ? list : (fallback ?? [])
}

export function validateTeamMemberInput(raw: unknown): {
  data?: TeamWriteInput
  error?: string
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: 'Corps de requête invalide.' }
  }
  const obj = raw as Record<string, unknown>

  const name = typeof obj.name === 'string' ? obj.name.trim() : ''
  if (name.length < 2 || name.length > 120 || hasControlOrNewline(name)) {
    return { error: 'Le nom doit contenir entre 2 et 120 caractères valides.' }
  }

  const memberTypeRaw =
    typeof obj.memberType === 'string' ? obj.memberType.trim() : 'responsable'
  if (!TEAM_MEMBER_TYPES.includes(memberTypeRaw as TeamMemberType)) {
    return { error: 'Type de membre invalide (responsable ou collaborateur).' }
  }
  const memberType = memberTypeRaw as TeamMemberType

  const poleRaw = typeof obj.pole === 'string' ? obj.pole.trim() : 'edition-tech'
  if (!TEAM_POLES.includes(poleRaw as TeamPole)) {
    return { error: 'Pôle invalide.' }
  }
  const pole = poleRaw as TeamPole

  const toneRaw = typeof obj.tone === 'string' ? obj.tone.trim() : 'ocean'
  if (!TEAM_TONES.includes(toneRaw as TeamTone)) {
    return { error: 'Teinte visuelle invalide.' }
  }
  const tone = toneRaw as TeamTone

  let icon: TeamIconKey | null = null
  if (typeof obj.icon === 'string' && obj.icon.trim() !== '') {
    const cleanIcon = obj.icon.trim()
    if (!TEAM_ICON_KEYS.includes(cleanIcon as TeamIconKey)) {
      return { error: 'Icône métier invalide.' }
    }
    icon = cleanIcon as TeamIconKey
  }

  const defaultFr = memberType === 'collaborateur' ? ['Collaborateur'] : []
  const rolesFr = normalizeRoleList(obj.rolesFr, defaultFr)
  if (memberType === 'responsable' && rolesFr.length === 0) {
    return { error: 'Veuillez renseigner au moins un rôle en français pour un responsable.' }
  }
  const rolesAr = normalizeRoleList(
    obj.rolesAr,
    memberType === 'collaborateur' ? ['متعاون'] : [],
  )
  const rolesWo = normalizeRoleList(
    obj.rolesWo,
    memberType === 'collaborateur' ? ['Jàppalekat'] : [],
  )

  const rawPhotoUrl =
    typeof obj.photoUrl === 'string' && obj.photoUrl.trim() ? obj.photoUrl.trim() : null
  if (!isValidTeamPhotoUrl(rawPhotoUrl)) {
    return {
      error:
        'La photo doit provenir de Cloudinary (https://res.cloudinary.com/...) ou d’un fichier local /images/.',
    }
  }
  if (
    rawPhotoUrl &&
    rawPhotoUrl.startsWith('https://') &&
    !isTrustedCloudinaryUrl(rawPhotoUrl)
  ) {
    return {
      error: 'URL Cloudinary non autorisée pour ce compte.',
    }
  }

  const rawPublicId =
    typeof obj.photoPublicId === 'string' && obj.photoPublicId.trim()
      ? obj.photoPublicId.trim()
      : null
  if (rawPublicId) {
    if (!rawPhotoUrl || !rawPhotoUrl.startsWith('https://res.cloudinary.com/')) {
      return { error: 'Identifiant Cloudinary incompatible avec la photo sélectionnée.' }
    }
    if (isCloudinaryConfigured()) {
      if (!isOwnedCloudinaryPublicId(rawPublicId)) {
        return { error: 'Identifiant Cloudinary invalide.' }
      }
    } else if (
      rawPublicId.length > 220 ||
      !/^[a-z0-9_-]+(?:\/[a-z0-9_-]+)+$/i.test(rawPublicId)
    ) {
      return { error: 'Identifiant Cloudinary invalide.' }
    }
  }

  const hideAvatar = Boolean(obj.hideAvatar)
  const featured = memberType === 'responsable' ? Boolean(obj.featured) : false
  const isActive = obj.isActive === undefined ? true : Boolean(obj.isActive)

  let sortOrder = 0
  if (obj.sortOrder !== undefined && obj.sortOrder !== null && obj.sortOrder !== '') {
    const parsed = Number(obj.sortOrder)
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 9999) {
      return { error: 'L’ordre d’affichage doit être un entier entre 0 et 9999.' }
    }
    sortOrder = parsed
  }

  const slug = typeof obj.slug === 'string' ? slugifyTeamName(obj.slug) : undefined

  return {
    data: {
      name,
      slug: slug || undefined,
      memberType,
      pole,
      tone,
      icon,
      rolesFr,
      rolesAr,
      rolesWo,
      photoUrl: hideAvatar ? null : rawPhotoUrl,
      photoPublicId: hideAvatar || !rawPhotoUrl ? null : rawPublicId,
      hideAvatar,
      featured,
      sortOrder,
      isActive,
    },
  }
}

async function ensureUniqueSlug(baseSlug: string, excludeId?: number): Promise<string> {
  const pool = getDbPool()
  const cleanBase = baseSlug || `membre-${Date.now()}`
  let candidate = cleanBase
  for (let suffix = 2; suffix <= 40; suffix++) {
    const res = excludeId
      ? await pool.query<{ id: string }>(
          'SELECT id FROM team_members WHERE slug = $1 AND id <> $2 LIMIT 1',
          [candidate, excludeId],
        )
      : await pool.query<{ id: string }>(
          'SELECT id FROM team_members WHERE slug = $1 LIMIT 1',
          [candidate],
        )
    if (res.rowCount === 0) return candidate
    candidate = `${cleanBase}-${suffix}`
  }
  return `${cleanBase}-${Date.now()}`
}

export async function listAdminTeamMembers(): Promise<TeamMemberRecord[]> {
  const pool = getDbPool()
  const { rows } = await pool.query<TeamRow>(
    `SELECT ${TEAM_COLUMNS}
     FROM team_members
     ORDER BY
       CASE WHEN member_type = 'responsable' THEN 0 ELSE 1 END,
       sort_order ASC,
       id ASC`,
  )
  return rows.map(mapRow)
}

export async function getAdminTeamMemberById(id: number): Promise<TeamMemberRecord | null> {
  const pool = getDbPool()
  const { rows } = await pool.query<TeamRow>(
    `SELECT ${TEAM_COLUMNS} FROM team_members WHERE id = $1 LIMIT 1`,
    [id],
  )
  return rows[0] ? mapRow(rows[0]) : null
}

export async function createTeamMember(input: TeamWriteInput): Promise<TeamMemberRecord> {
  const pool = getDbPool()
  const slug = await ensureUniqueSlug(slugifyTeamName(input.slug || input.name))

  const { rows } = await pool.query<TeamRow>(
    `INSERT INTO team_members (
      slug, name, member_type, pole, tone, icon,
      roles_fr, roles_ar, roles_wo,
      photo_url, photo_public_id,
      hide_avatar, featured, sort_order, is_active
    ) VALUES (
      $1, $2, $3, $4, $5, $6,
      $7::text[], $8::text[], $9::text[],
      $10, $11,
      $12, $13, $14, $15
    )
    RETURNING ${TEAM_COLUMNS}`,
    [
      slug,
      input.name,
      input.memberType,
      input.pole,
      input.tone,
      input.icon,
      input.rolesFr,
      input.rolesAr,
      input.rolesWo,
      input.photoUrl,
      input.photoPublicId,
      input.hideAvatar,
      input.featured,
      input.sortOrder,
      input.isActive,
    ],
  )
  return mapRow(rows[0])
}

export async function updateTeamMember(
  id: number,
  input: TeamWriteInput,
): Promise<TeamMemberRecord | null> {
  const pool = getDbPool()
  const existing = await getAdminTeamMemberById(id)
  if (!existing) return null

  const desiredSlug = input.slug ? slugifyTeamName(input.slug) : existing.slug
  const slug =
    desiredSlug && desiredSlug !== existing.slug
      ? await ensureUniqueSlug(desiredSlug, id)
      : existing.slug

  const { rows } = await pool.query<TeamRow>(
    `UPDATE team_members
     SET slug = $1,
         name = $2,
         member_type = $3,
         pole = $4,
         tone = $5,
         icon = $6,
         roles_fr = $7::text[],
         roles_ar = $8::text[],
         roles_wo = $9::text[],
         photo_url = $10,
         photo_public_id = $11,
         hide_avatar = $12,
         featured = $13,
         sort_order = $14,
         is_active = $15,
         updated_at = NOW()
     WHERE id = $16
     RETURNING ${TEAM_COLUMNS}`,
    [
      slug,
      input.name,
      input.memberType,
      input.pole,
      input.tone,
      input.icon,
      input.rolesFr,
      input.rolesAr,
      input.rolesWo,
      input.photoUrl,
      input.photoPublicId,
      input.hideAvatar,
      input.featured,
      input.sortOrder,
      input.isActive,
      id,
    ],
  )
  return rows[0] ? mapRow(rows[0]) : null
}

export async function deleteTeamMember(
  id: number,
): Promise<{ slug: string; photoPublicId: string | null } | null> {
  const pool = getDbPool()
  const { rows } = await pool.query<{ slug: string; photo_public_id: string | null }>(
    'DELETE FROM team_members WHERE id = $1 RETURNING slug, photo_public_id',
    [id],
  )
  if (!rows[0]) return null
  return {
    slug: rows[0].slug,
    photoPublicId: rows[0].photo_public_id,
  }
}

/**
 * Fetches active public team members for / and /a-propos.
 * Falls back gracefully to static data if the DB is unconfigured or migration 006 hasn't run yet.
 */
export async function listPublicTeam(): Promise<PublicTeamData> {
  if (!isDatabaseConfigured()) {
    return getFallbackPublicTeam()
  }

  try {
    const pool = getDbPool()
    const { rows } = await pool.query<TeamRow>(
      `SELECT ${TEAM_COLUMNS}
       FROM team_members
       WHERE is_active = TRUE
       ORDER BY
         CASE WHEN member_type = 'responsable' THEN 0 ELSE 1 END,
         sort_order ASC,
         id ASC`,
    )

    if (rows.length === 0) {
      return { responsables: [], collaborateurs: [] }
    }

    const responsables: TeamMember[] = []
    const collaborateurs: TeamCollaborator[] = []

    for (const row of rows) {
      const rec = mapRow(row)
      if (rec.memberType === 'responsable') {
        const frRoles = rec.rolesFr.length > 0 ? rec.rolesFr : ['Membre']
        responsables.push({
          id: rec.slug,
          name: rec.name,
          pole: rec.pole,
          tone: rec.tone,
          icon: rec.icon ?? undefined,
          photo: rec.photoUrl ?? undefined,
          hideAvatar: rec.hideAvatar,
          featured: rec.featured,
          roles: {
            FR: frRoles,
            AR: rec.rolesAr.length > 0 ? rec.rolesAr : frRoles,
            WO: rec.rolesWo.length > 0 ? rec.rolesWo : frRoles,
          },
        })
      } else {
        collaborateurs.push({
          id: rec.slug,
          name: rec.name,
          tone: rec.tone,
          photo: rec.photoUrl ?? undefined,
        })
      }
    }

    return { responsables, collaborateurs }
  } catch (err) {
    const code = (err as { code?: string })?.code
    if (code === '42P01') {
      return getFallbackPublicTeam()
    }
    console.error('[team-db:listPublicTeam] fallback to static:', err)
    return getFallbackPublicTeam()
  }
}
