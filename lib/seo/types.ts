export type SeoSettings = {
  siteName: string
  siteTagline: string
  defaultDescription: string
  siteUrl: string
  defaultOgImage: string
  defaultOgImageAlt: string
  twitterHandle: string | null
  robotsIndexEnabled: boolean
  googleSiteVerification: string | null
  bingSiteVerification: string | null
  ga4MeasurementId: string | null
  updatedAt: string | null
}

export type SeoPageOverride = {
  id?: number
  path: string
  seoTitle: string | null
  seoDescription: string | null
  focusKeyword: string | null
  ogImage: string | null
  imageAlt: string | null
  canonicalUrl: string | null
  robotsIndex: boolean
  updatedAt: string | null
}

export type SeoRouteGroup =
  | 'principal'
  | 'actualite'
  | 'le-mahdi'
  | 'bibliotheque'
  | 'poesies'
  | 'lieux-personnages'

export type SeoRouteCatalogEntry = {
  path: string
  group: SeoRouteGroup
  label: string
  defaultTitle: string
  defaultDescription: string
  defaultImage: string
  defaultImageAlt: string
  changeFrequency: 'daily' | 'weekly' | 'monthly'
  priority: number
}

export type SeoIssueCode =
  | 'missing_title'
  | 'missing_description'
  | 'title_too_short'
  | 'title_too_long'
  | 'description_too_short'
  | 'description_too_long'
  | 'missing_image_alt'
  | 'invalid_url'
  | 'duplicate_title'
  | 'duplicate_description'
  | 'noindex'

export type SeoIssue = {
  code: SeoIssueCode
  severity: 'error' | 'warning' | 'info'
  label: string
}

export const DEFAULT_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://espacelayene.com')
  .trim()
  .replace(/\/+$/, '')

export const DEFAULT_SEO_SETTINGS: SeoSettings = {
  siteName: 'Espace Layène',
  siteTagline: 'Une vitrine du Mahdi et du Messie (PSE)',
  defaultDescription:
    'Espace Layène : mémoire, histoire, enseignements de Seydina Limamou Lahi (PSL) et Seydina Issa Rohou Lahi (PSL), bibliothèque, poésies et actualités layènes.',
  siteUrl: DEFAULT_SITE_URL,
  defaultOgImage: '/images/og-espace-layene.jpg',
  defaultOgImageAlt: 'Espace Layène — La transmission, au cœur de notre histoire.',
  twitterHandle: null,
  robotsIndexEnabled: true,
  googleSiteVerification: null,
  bingSiteVerification: null,
  ga4MeasurementId: null,
  updatedAt: null,
}

export const SEO_ROUTE_GROUP_LABELS: Record<SeoRouteGroup, string> = {
  principal: 'Pages principales',
  actualite: 'Actualité & rubriques',
  'le-mahdi': 'Le Mahdi (PSL)',
  bibliotheque: 'Bibliothèque',
  poesies: 'Poésies & diwanes',
  'lieux-personnages': 'Lieux & Personnages',
}

export function normalizeSeoPath(raw: string): string {
  const cleaned = raw.trim().replace(/\?.*$/, '').replace(/#.*$/, '')
  if (!cleaned || cleaned === '/') return '/'
  const withLead = cleaned.startsWith('/') ? cleaned : `/${cleaned}`
  return withLead.replace(/\/+$/, '').toLowerCase()
}

export function isValidSeoPath(path: string): boolean {
  return /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path)
}

export function isValidAbsoluteHttpsUrl(raw: string | null | undefined): boolean {
  if (!raw) return false
  try {
    const parsed = new URL(raw.trim())
    if (parsed.protocol !== 'https:') return false
    if (parsed.username || parsed.password) return false
    if (!parsed.hostname || parsed.hostname === 'localhost') return false
    return true
  } catch {
    return false
  }
}

export function isValidGa4MeasurementId(raw: string | null | undefined): boolean {
  if (!raw) return true
  return /^G-[A-Z0-9]{6,12}$/.test(raw.trim())
}

export function isValidTwitterHandle(raw: string | null | undefined): boolean {
  if (!raw) return true
  return /^@?[A-Za-z0-9_]{1,15}$/.test(raw.trim())
}

export function isValidVerificationToken(raw: string | null | undefined): boolean {
  if (!raw) return true
  const trimmed = raw.trim()
  return trimmed.length <= 128 && /^[A-Za-z0-9._-]+$/.test(trimmed)
}

export function isValidSeoImageUrl(raw: string | null | undefined): boolean {
  if (!raw) return true
  const trimmed = raw.trim()
  if (!trimmed) return true
  if (trimmed.length > 512 || /[\r\n\0\\]/.test(trimmed)) return false
  if (trimmed.startsWith('/')) {
    if (trimmed.includes('..') || trimmed.includes('//')) return false
    return /^\/images\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|avif)$/i.test(trimmed)
  }
  return isValidAbsoluteHttpsUrl(trimmed)
}

export function evaluateSeoItemIssues(input: {
  title: string | null | undefined
  description: string | null | undefined
  imageUrl?: string | null
  imageAlt?: string | null
  canonicalUrl?: string | null
  robotsIndex?: boolean
  duplicateTitle?: boolean
  duplicateDescription?: boolean
}): SeoIssue[] {
  const issues: SeoIssue[] = []
  const title = (input.title ?? '').trim()
  const desc = (input.description ?? '').trim()

  if (!title) {
    issues.push({ code: 'missing_title', severity: 'error', label: 'Titre manquant' })
  } else if (title.length < 25) {
    issues.push({ code: 'title_too_short', severity: 'warning', label: `Titre court (${title.length} car.)` })
  } else if (title.length > 68) {
    issues.push({ code: 'title_too_long', severity: 'warning', label: `Titre long (${title.length} car.)` })
  }

  if (!desc) {
    issues.push({ code: 'missing_description', severity: 'error', label: 'Description manquante' })
  } else if (desc.length < 70) {
    issues.push({ code: 'description_too_short', severity: 'warning', label: `Description courte (${desc.length} car.)` })
  } else if (desc.length > 165) {
    issues.push({ code: 'description_too_long', severity: 'warning', label: `Description longue (${desc.length} car.)` })
  }

  if (input.imageUrl && !(input.imageAlt ?? '').trim()) {
    issues.push({ code: 'missing_image_alt', severity: 'warning', label: 'Image sans texte ALT' })
  }

  if (input.canonicalUrl && !isValidAbsoluteHttpsUrl(input.canonicalUrl)) {
    issues.push({ code: 'invalid_url', severity: 'error', label: 'URL canonique invalide' })
  }

  if (input.duplicateTitle) {
    issues.push({ code: 'duplicate_title', severity: 'error', label: 'Titre dupliqué' })
  }

  if (input.duplicateDescription) {
    issues.push({ code: 'duplicate_description', severity: 'warning', label: 'Description dupliquée' })
  }

  if (input.robotsIndex === false) {
    issues.push({ code: 'noindex', severity: 'info', label: 'Exclu de l’indexation (noindex)' })
  }

  return issues
}

export function buildDuplicateSets(items: Array<{ title: string; description: string }>): {
  duplicateTitles: Set<string>
  duplicateDescriptions: Set<string>
} {
  const titleCounts = new Map<string, number>()
  const descCounts = new Map<string, number>()

  for (const item of items) {
    const t = item.title.trim().toLowerCase()
    const d = item.description.trim().toLowerCase()
    if (t) titleCounts.set(t, (titleCounts.get(t) ?? 0) + 1)
    if (d) descCounts.set(d, (descCounts.get(d) ?? 0) + 1)
  }

  const duplicateTitles = new Set<string>()
  const duplicateDescriptions = new Set<string>()
  for (const [k, v] of titleCounts) {
    if (v > 1) duplicateTitles.add(k)
  }
  for (const [k, v] of descCounts) {
    if (v > 1) duplicateDescriptions.add(k)
  }
  return { duplicateTitles, duplicateDescriptions }
}
