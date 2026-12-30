import type { SiteLocale } from '@/components/site-architecture'

export type ArticleCategory =
  | 'appel'
  | 'gamou'
  | 'niane'
  | 'federation'
  | 'actualite'
  | 'communaute'
  | 'culture'
  | 'communique'
export type ArticleStatus = 'draft' | 'published'

export type ArticleSummary = {
  id: number
  slug: string
  titleFr: string
  titleAr: string | null
  titleWo: string | null
  excerptFr: string
  excerptAr: string | null
  excerptWo: string | null
  category: ArticleCategory
  author: string
  coverImage: string | null
  status: ArticleStatus
  featured: boolean
  readingMinutes: number
  seoTitle?: string | null
  seoDescription?: string | null
  seoKeyword?: string | null
  seoOgImage?: string | null
  seoImageAlt?: string | null
  seoCanonicalUrl?: string | null
  publishedAt: string | null
  createdAt: string
  updatedAt: string
}

export type ArticleFull = ArticleSummary & {
  contentFr: string
  contentAr: string | null
  contentWo: string | null
}

export type ArticleWriteInput = {
  slug?: string
  titleFr: string
  titleAr?: string | null
  titleWo?: string | null
  excerptFr: string
  excerptAr?: string | null
  excerptWo?: string | null
  contentFr: string
  contentAr?: string | null
  contentWo?: string | null
  category: ArticleCategory
  author?: string
  coverImage?: string | null
  status: ArticleStatus
  featured?: boolean
  seoTitle?: string | null
  seoDescription?: string | null
  seoKeyword?: string | null
  seoOgImage?: string | null
  seoImageAlt?: string | null
  seoCanonicalUrl?: string | null
}

export const ARTICLE_CATEGORIES: readonly ArticleCategory[] = [
  'appel',
  'gamou',
  'niane',
  'federation',
  'actualite',
  'communaute',
  'culture',
  'communique',
] as const

export const ARTICLE_CATEGORY_LABELS: Record<ArticleCategory, Record<SiteLocale, string>> = {
  appel: { FR: 'Appel', AR: 'النداء', WO: 'Woote bi' },
  gamou: { FR: 'Gamou', AR: 'المولد النبوي', WO: 'Gàmmu' },
  niane: { FR: 'Niane', AR: 'الدعاء والذكر', WO: 'Ñaan' },
  federation: { FR: 'Fédération', AR: 'الفيدرالية', WO: 'Fédération' },
  actualite: { FR: 'Actualité', AR: 'أخبار', WO: 'Xibaar' },
  communaute: { FR: 'Communauté', AR: 'الجماعة', WO: 'Mbooloo mi' },
  culture: { FR: 'Patrimoine & Culture', AR: 'التراث والثقافة', WO: 'Cosaan ak aada' },
  communique: { FR: 'Communiqué', AR: 'بيان رسمي', WO: 'Xamle gu mag' },
}

export const ARTICLE_COVER_PRESETS: { path: string; label: string }[] = [
  { path: '/images/bg-event-appel.jpg', label: 'L’Appel · Mosquée' },
  { path: '/images/hero-mosquee-cotiere.png', label: 'Mosquée côtière' },
  { path: '/images/bg-piliers-mosquee.jpg', label: 'Piliers & minaret' },
  { path: '/images/hero-unite-blanc.jpg', label: 'Unité en blanc' },
  { path: '/images/hero-jeunesse-pirogues.jpg', label: 'Jeunesse & littoral' },
  { path: '/images/bibliotheque-espace-layene.jpg', label: 'Recueillement' },
]

export function getLocalizedArticleTitle(article: ArticleSummary, locale: SiteLocale): string {
  if (locale === 'AR' && article.titleAr?.trim()) return article.titleAr.trim()
  if (locale === 'WO' && article.titleWo?.trim()) return article.titleWo.trim()
  return article.titleFr
}

export function getLocalizedArticleExcerpt(article: ArticleSummary, locale: SiteLocale): string {
  if (locale === 'AR' && article.excerptAr?.trim()) return article.excerptAr.trim()
  if (locale === 'WO' && article.excerptWo?.trim()) return article.excerptWo.trim()
  return article.excerptFr
}

export function getLocalizedArticleContent(article: ArticleFull, locale: SiteLocale): string {
  if (locale === 'AR' && article.contentAr?.trim()) return article.contentAr.trim()
  if (locale === 'WO' && article.contentWo?.trim()) return article.contentWo.trim()
  return article.contentFr
}

export function formatArticleDate(isoDate: string | null, locale: SiteLocale): string {
  if (!isoDate) return ''
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return ''
  const localeTag = locale === 'AR' ? 'ar-SN' : 'fr-FR'
  return new Intl.DateTimeFormat(localeTag, {
    timeZone: 'Africa/Dakar',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function slugifyArticleTitle(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

export function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 210))
}

const SAFE_LOCAL_COVER_RE = /^\/images\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|avif)$/i

function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (
    lower === 'localhost' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal') ||
    lower === '::1' ||
    lower.startsWith('fe80:') ||
    lower.startsWith('fc') ||
    lower.startsWith('fd')
  ) {
    return true
  }
  const ipv4 = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])]
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true
    }
  }
  return false
}

export function isValidCoverUrl(url: string | null | undefined): boolean {
  if (!url) return true
  const trimmed = url.trim()
  if (!trimmed) return true
  if (trimmed.length > 512 || /[\r\n\0\\]/.test(trimmed)) return false

  if (trimmed.startsWith('/')) {
    if (trimmed.includes('..') || trimmed.includes('//')) return false
    return SAFE_LOCAL_COVER_RE.test(trimmed)
  }

  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'https:') return false
    if (parsed.username || parsed.password) return false
    if (isPrivateOrLocalHostname(parsed.hostname)) return false
    return true
  } catch {
    return false
  }
}
