import type { SiteLocale } from '@/components/site-architecture'
import {
  CONTACT_STATUSES,
  CONTACT_TOPICS,
  type ContactMessageCounts,
  type ContactMessageRecord,
  type ContactMessageStatus,
  type ContactTopic,
} from '@/lib/contact-types'
import { getDbPool, isDatabaseConfigured } from '@/lib/db'
import { escapeLikePattern, hasControlOrNewline } from '@/lib/security'

type ContactRow = {
  id: string | number
  full_name: string
  email: string | null
  phone: string | null
  topic: string
  subject: string
  message: string
  locale: string
  status: string
  admin_note: string | null
  created_at: Date | string
  read_at: Date | string | null
  updated_at: Date | string
}

const CONTACT_SELECT_COLUMNS = `
  id,
  full_name,
  email,
  phone,
  topic,
  subject,
  message,
  locale,
  status,
  admin_note,
  created_at,
  read_at,
  updated_at
`

function toIso(value: Date | string | null): string | null {
  if (!value) return null
  if (value instanceof Date) return value.toISOString()
  return String(value)
}

function mapRow(row: ContactRow): ContactMessageRecord {
  const topic = (CONTACT_TOPICS as readonly string[]).includes(row.topic)
    ? (row.topic as ContactTopic)
    : 'general'
  const status = (CONTACT_STATUSES as readonly string[]).includes(row.status)
    ? (row.status as ContactMessageStatus)
    : 'unread'
  const locale: SiteLocale =
    row.locale === 'AR' || row.locale === 'WO' ? row.locale : 'FR'

  return {
    id: Number(row.id),
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    topic,
    subject: row.subject,
    message: row.message,
    locale,
    status,
    adminNote: row.admin_note,
    createdAt: toIso(row.created_at) ?? new Date().toISOString(),
    readAt: toIso(row.read_at),
    updatedAt: toIso(row.updated_at) ?? new Date().toISOString(),
  }
}

export type CreateContactInput = {
  fullName: string
  email: string | null
  phone: string | null
  topic: ContactTopic
  subject: string
  message: string
  locale: SiteLocale
}

const EMAIL_RE = /^[^\s@<>()[\]\\,;:\s"]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/
const PHONE_RE = /^[+\d\s().-]{6,36}$/

export function validateContactInput(raw: unknown): {
  data?: CreateContactInput
  honeypot?: boolean
  error?: string
} {
  if (!raw || typeof raw !== 'object') {
    return { error: 'Requête invalide.' }
  }
  const obj = raw as Record<string, unknown>

  // Silent anti-spam honeypot
  const website = typeof obj.website === 'string' ? obj.website.trim() : ''
  if (website.length > 0) {
    return { honeypot: true }
  }

  const fullName = typeof obj.fullName === 'string' ? obj.fullName.trim() : ''
  const emailRaw = typeof obj.email === 'string' ? obj.email.trim() : ''
  const phoneRaw = typeof obj.phone === 'string' ? obj.phone.trim() : ''
  const subject = typeof obj.subject === 'string' ? obj.subject.trim() : ''
  const message = typeof obj.message === 'string' ? obj.message.trim() : ''
  const topicRaw = typeof obj.topic === 'string' ? obj.topic.trim() : 'general'
  const localeRaw = typeof obj.locale === 'string' ? obj.locale.trim().toUpperCase() : 'FR'

  if (fullName.length < 2 || fullName.length > 120 || hasControlOrNewline(fullName)) {
    return { error: 'Veuillez indiquer votre nom complet (2 à 120 caractères).' }
  }
  if (!emailRaw && !phoneRaw) {
    return { error: 'Veuillez renseigner au moins une adresse e-mail ou un numéro de téléphone.' }
  }
  if (
    emailRaw &&
    (emailRaw.length > 180 || hasControlOrNewline(emailRaw) || !EMAIL_RE.test(emailRaw))
  ) {
    return { error: 'L’adresse e-mail indiquée semble invalide.' }
  }
  if (phoneRaw && (hasControlOrNewline(phoneRaw) || !PHONE_RE.test(phoneRaw))) {
    return { error: 'Le numéro de téléphone indiqué semble invalide.' }
  }
  if (subject.length < 3 || subject.length > 180 || hasControlOrNewline(subject)) {
    return { error: 'Veuillez préciser l’objet de votre message (3 à 180 caractères).' }
  }
  if (message.length < 10 || message.length > 4000 || message.includes('\0')) {
    return { error: 'Votre message doit contenir entre 10 et 4 000 caractères.' }
  }

  const topic: ContactTopic = (CONTACT_TOPICS as readonly string[]).includes(topicRaw)
    ? (topicRaw as ContactTopic)
    : 'general'
  const locale: SiteLocale =
    localeRaw === 'AR' || localeRaw === 'WO' ? localeRaw : 'FR'

  return {
    data: {
      fullName,
      email: emailRaw || null,
      phone: phoneRaw || null,
      topic,
      subject,
      message,
      locale,
    },
  }
}

export async function createContactMessage(
  input: CreateContactInput,
): Promise<ContactMessageRecord> {
  const pool = getDbPool()
  const { rows } = await pool.query<ContactRow>(
    `INSERT INTO contact_messages (
      full_name,
      email,
      phone,
      topic,
      subject,
      message,
      locale,
      status
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, 'unread')
    RETURNING ${CONTACT_SELECT_COLUMNS}`,
    [
      input.fullName,
      input.email,
      input.phone,
      input.topic,
      input.subject,
      input.message,
      input.locale,
    ],
  )
  return mapRow(rows[0])
}

export async function getContactMessageCounts(): Promise<ContactMessageCounts> {
  if (!isDatabaseConfigured()) {
    return { total: 0, unread: 0, read: 0, replied: 0, archived: 0 }
  }
  const pool = getDbPool()
  const { rows } = await pool.query<{
    total: string
    unread: string
    read: string
    replied: string
    archived: string
  }>(
    `SELECT
      COUNT(*)::text AS total,
      COUNT(*) FILTER (WHERE status = 'unread')::text AS unread,
      COUNT(*) FILTER (WHERE status = 'read')::text AS read,
      COUNT(*) FILTER (WHERE status = 'replied')::text AS replied,
      COUNT(*) FILTER (WHERE status = 'archived')::text AS archived
    FROM contact_messages`,
  )
  const r = rows[0]
  return {
    total: Number(r?.total ?? 0),
    unread: Number(r?.unread ?? 0),
    read: Number(r?.read ?? 0),
    replied: Number(r?.replied ?? 0),
    archived: Number(r?.archived ?? 0),
  }
}

export async function listContactMessages({
  status,
  search,
  limit = 100,
}: {
  status?: ContactMessageStatus
  search?: string
  limit?: number
} = {}): Promise<{ messages: ContactMessageRecord[]; counts: ContactMessageCounts }> {
  if (!isDatabaseConfigured()) {
    return {
      messages: [],
      counts: { total: 0, unread: 0, read: 0, replied: 0, archived: 0 },
    }
  }

  const pool = getDbPool()
  const conditions: string[] = []
  const params: unknown[] = []

  if (status) {
    params.push(status)
    conditions.push(`status = $${params.length}`)
  }

  const trimmed = search?.trim()
  if (trimmed) {
    params.push(`%${escapeLikePattern(trimmed)}%`)
    const idx = params.length
    conditions.push(
      `(full_name ILIKE $${idx} ESCAPE '\\' OR COALESCE(email, '') ILIKE $${idx} ESCAPE '\\' OR COALESCE(phone, '') ILIKE $${idx} ESCAPE '\\' OR subject ILIKE $${idx} ESCAPE '\\' OR message ILIKE $${idx} ESCAPE '\\')`,
    )
  }

  params.push(Math.max(1, Math.min(200, limit)))
  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''

  const [listRes, counts] = await Promise.all([
    pool.query<ContactRow>(
      `SELECT ${CONTACT_SELECT_COLUMNS}
       FROM contact_messages
       ${whereClause}
       ORDER BY
         CASE WHEN status = 'unread' THEN 0 ELSE 1 END,
         created_at DESC
       LIMIT $${params.length}`,
      params,
    ),
    getContactMessageCounts(),
  ])

  return {
    messages: listRes.rows.map(mapRow),
    counts,
  }
}

export async function updateContactMessage(
  id: number,
  patch: { status?: ContactMessageStatus; adminNote?: string | null },
): Promise<ContactMessageRecord | null> {
  const pool = getDbPool()
  const sets: string[] = ['updated_at = NOW()']
  const params: unknown[] = []

  if (patch.status !== undefined) {
    params.push(patch.status)
    sets.push(`status = $${params.length}`)
    if (patch.status === 'unread') {
      sets.push('read_at = NULL')
    } else {
      sets.push('read_at = COALESCE(read_at, NOW())')
    }
  }

  if (patch.adminNote !== undefined) {
    const cleanNote = patch.adminNote ? patch.adminNote.trim().slice(0, 2000) : null
    params.push(cleanNote)
    sets.push(`admin_note = $${params.length}`)
  }

  params.push(id)
  const { rows } = await pool.query<ContactRow>(
    `UPDATE contact_messages
     SET ${sets.join(', ')}
     WHERE id = $${params.length}
     RETURNING ${CONTACT_SELECT_COLUMNS}`,
    params,
  )
  return rows[0] ? mapRow(rows[0]) : null
}

export async function deleteContactMessage(id: number): Promise<boolean> {
  const pool = getDbPool()
  const res = await pool.query('DELETE FROM contact_messages WHERE id = $1', [id])
  return (res.rowCount ?? 0) > 0
}
