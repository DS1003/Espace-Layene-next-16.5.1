import type { LocalizedText, SiteLocale } from '@/components/site-architecture'

export const CONTACT_PHONE_DISPLAY = '+221 77 863 32 41'
export const CONTACT_PHONE_TEL = 'tel:+221778633241'
export const CONTACT_WHATSAPP_URL = 'https://wa.me/221778633241'

export const CONTACT_TOPICS = [
  'general',
  'appel',
  'contribution',
  'presse',
  'technique',
  'autre',
] as const

export type ContactTopic = (typeof CONTACT_TOPICS)[number]

export const CONTACT_STATUSES = ['unread', 'read', 'replied', 'archived'] as const
export type ContactMessageStatus = (typeof CONTACT_STATUSES)[number]

export type ContactMessageRecord = {
  id: number
  fullName: string
  email: string | null
  phone: string | null
  topic: ContactTopic
  subject: string
  message: string
  locale: SiteLocale
  status: ContactMessageStatus
  adminNote: string | null
  createdAt: string
  readAt: string | null
  updatedAt: string
}

export type ContactMessageCounts = {
  total: number
  unread: number
  read: number
  replied: number
  archived: number
}

export const CONTACT_TOPIC_LABELS: Record<ContactTopic, LocalizedText> = {
  general: {
    FR: 'Question générale',
    AR: 'استفسار عام',
    WO: 'Laaj bu yaatu',
  },
  appel: {
    FR: 'Appel 2027',
    AR: 'نداء 2027',
    WO: 'Woote 2027',
  },
  contribution: {
    FR: 'Contribution & Archives',
    AR: 'مساهمة وأرشيف',
    WO: 'Ndaw ak taariix',
  },
  presse: {
    FR: 'Presse & Partenariat',
    AR: 'صحافة وشراكة',
    WO: 'Xibaar ak jàppale',
  },
  technique: {
    FR: 'Support technique',
    AR: 'دعم تقني',
    WO: 'Ndimbalu xarala',
  },
  autre: {
    FR: 'Autre sujet',
    AR: 'موضوع آخر',
    WO: 'Yeneen mbir',
  },
}

export const CONTACT_STATUS_LABELS: Record<ContactMessageStatus, string> = {
  unread: 'Non lu',
  read: 'Lu',
  replied: 'Répondu',
  archived: 'Archivé',
}

export function formatContactDateTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function normalizePhoneForWhatsApp(phone: string): string | null {
  const digits = phone.replace(/[^\d+]/g, '').replace(/^\+/, '')
  if (digits.length < 7) return null
  if (digits.length === 9 && /^(70|75|76|77|78|33)/.test(digits)) {
    return `221${digits}`
  }
  return digits
}
