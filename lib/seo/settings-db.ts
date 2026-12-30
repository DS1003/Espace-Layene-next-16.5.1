import { cache } from 'react'
import { getDbPool, isDatabaseConfigured } from '@/lib/db'
import { hasControlOrNewline } from '@/lib/security'
import {
  DEFAULT_SEO_SETTINGS,
  DEFAULT_SITE_URL,
  isValidAbsoluteHttpsUrl,
  isValidGa4MeasurementId,
  isValidSeoImageUrl,
  isValidSeoPath,
  isValidTwitterHandle,
  isValidVerificationToken,
  normalizeSeoPath,
  type SeoPageOverride,
  type SeoSettings,
} from '@/lib/seo/types'

type SeoSettingsRow = {
  site_name: string
  site_tagline: string
  default_description: string
  site_url: string
  default_og_image: string
  default_og_image_alt: string
  twitter_handle: string | null
  robots_index_enabled: boolean
  google_site_verification: string | null
  bing_site_verification: string | null
  ga4_measurement_id: string | null
  updated_at: Date | string
}

type SeoOverrideRow = {
  id: number
  path: string
  seo_title: string | null
  seo_description: string | null
  focus_keyword: string | null
  og_image: string | null
  image_alt: string | null
  canonical_url: string | null
  robots_index: boolean
  updated_at: Date | string
}

const SETTINGS_COLUMNS = `
  site_name, site_tagline, default_description, site_url,
  default_og_image, default_og_image_alt, twitter_handle,
  robots_index_enabled, google_site_verification, bing_site_verification,
  ga4_measurement_id, updated_at
`

const OVERRIDE_COLUMNS = `
  id, path, seo_title, seo_description, focus_keyword,
  og_image, image_alt, canonical_url, robots_index, updated_at
`

function toIso(val: Date | string | null): string | null {
  if (!val) return null
  return val instanceof Date ? val.toISOString() : new Date(val).toISOString()
}

function mapSettings(row: SeoSettingsRow): SeoSettings {
  return {
    siteName: row.site_name,
    siteTagline: row.site_tagline,
    defaultDescription: row.default_description,
    siteUrl: row.site_url.replace(/\/+$/, ''),
    defaultOgImage: row.default_og_image,
    defaultOgImageAlt: row.default_og_image_alt,
    twitterHandle: row.twitter_handle,
    robotsIndexEnabled: Boolean(row.robots_index_enabled),
    googleSiteVerification: row.google_site_verification,
    bingSiteVerification: row.bing_site_verification,
    ga4MeasurementId: row.ga4_measurement_id,
    updatedAt: toIso(row.updated_at),
  }
}

function mapOverride(row: SeoOverrideRow): SeoPageOverride {
  return {
    id: Number(row.id),
    path: row.path,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    focusKeyword: row.focus_keyword,
    ogImage: row.og_image,
    imageAlt: row.image_alt,
    canonicalUrl: row.canonical_url,
    robotsIndex: Boolean(row.robots_index),
    updatedAt: toIso(row.updated_at),
  }
}

function cleanOpt(val: unknown, maxLen: number): string | null {
  if (typeof val !== 'string') return null
  const trimmed = val.replace(/[\r\n\0]+/g, ' ').trim()
  if (!trimmed) return null
  return trimmed.slice(0, maxLen)
}

export function validateSeoSettingsInput(raw: unknown): {
  data?: Omit<SeoSettings, 'updatedAt'>
  error?: string
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: 'Corps de requête invalide.' }
  }
  const obj = raw as Record<string, unknown>

  const siteName = typeof obj.siteName === 'string' ? obj.siteName.trim() : ''
  if (siteName.length < 2 || siteName.length > 80 || hasControlOrNewline(siteName)) {
    return { error: 'Le nom du site doit contenir entre 2 et 80 caractères.' }
  }

  const siteTagline = typeof obj.siteTagline === 'string' ? obj.siteTagline.trim() : ''
  if (siteTagline.length < 2 || siteTagline.length > 160 || hasControlOrNewline(siteTagline)) {
    return { error: 'Le slogan doit contenir entre 2 et 160 caractères.' }
  }

  const defaultDescription =
    typeof obj.defaultDescription === 'string' ? obj.defaultDescription.trim() : ''
  if (defaultDescription.length < 20 || defaultDescription.length > 320) {
    return { error: 'La description par défaut doit contenir entre 20 et 320 caractères.' }
  }

  const siteUrlRaw =
    typeof obj.siteUrl === 'string' ? obj.siteUrl.trim().replace(/\/+$/, '') : DEFAULT_SITE_URL
  if (!isValidAbsoluteHttpsUrl(siteUrlRaw)) {
    return { error: 'L’URL principale doit commencer par https:// et être valide.' }
  }

  const defaultOgImage =
    typeof obj.defaultOgImage === 'string' && obj.defaultOgImage.trim()
      ? obj.defaultOgImage.trim()
      : '/images/og-espace-layene.jpg'
  if (!isValidSeoImageUrl(defaultOgImage)) {
    return { error: 'L’image Open Graph doit être un fichier /images/... ou une URL https://.' }
  }

  const defaultOgImageAlt =
    typeof obj.defaultOgImageAlt === 'string' ? obj.defaultOgImageAlt.trim() : ''
  if (defaultOgImageAlt.length < 2 || defaultOgImageAlt.length > 220) {
    return { error: 'Le texte ALT de l’image de partage est requis (2 à 220 caractères).' }
  }

  const twitterHandle = cleanOpt(obj.twitterHandle, 16)
  if (twitterHandle && !isValidTwitterHandle(twitterHandle)) {
    return { error: 'Le compte Twitter/X doit être de la forme @compte (max 15 caractères).' }
  }

  const googleSiteVerification = cleanOpt(obj.googleSiteVerification, 128)
  if (googleSiteVerification && !isValidVerificationToken(googleSiteVerification)) {
    return { error: 'Le jeton Google Search Console contient des caractères non autorisés.' }
  }

  const bingSiteVerification = cleanOpt(obj.bingSiteVerification, 128)
  if (bingSiteVerification && !isValidVerificationToken(bingSiteVerification)) {
    return { error: 'Le jeton Bing Webmaster Tools contient des caractères non autorisés.' }
  }

  const ga4MeasurementId = cleanOpt(obj.ga4MeasurementId, 20)
  if (ga4MeasurementId && !isValidGa4MeasurementId(ga4MeasurementId)) {
    return { error: 'L’identifiant GA4 doit être de la forme G-XXXXXXXXXX.' }
  }

  return {
    data: {
      siteName,
      siteTagline,
      defaultDescription,
      siteUrl: siteUrlRaw,
      defaultOgImage,
      defaultOgImageAlt,
      twitterHandle: twitterHandle
        ? twitterHandle.startsWith('@')
          ? twitterHandle
          : `@${twitterHandle}`
        : null,
      robotsIndexEnabled: obj.robotsIndexEnabled === undefined ? true : Boolean(obj.robotsIndexEnabled),
      googleSiteVerification,
      bingSiteVerification,
      ga4MeasurementId: ga4MeasurementId ? ga4MeasurementId.toUpperCase() : null,
    },
  }
}

export function validateSeoOverrideInput(raw: unknown): {
  data?: Omit<SeoPageOverride, 'id' | 'updatedAt'>
  error?: string
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: 'Corps de requête invalide.' }
  }
  const obj = raw as Record<string, unknown>

  const path = typeof obj.path === 'string' ? normalizeSeoPath(obj.path) : ''
  if (!path || !isValidSeoPath(path)) {
    return { error: 'Chemin de page invalide (ex. /a-propos).' }
  }

  const seoTitle = cleanOpt(obj.seoTitle, 180)
  const seoDescription = cleanOpt(obj.seoDescription, 320)
  const focusKeyword = cleanOpt(obj.focusKeyword, 120)
  const ogImage = cleanOpt(obj.ogImage, 512)
  const imageAlt = cleanOpt(obj.imageAlt, 220)
  const canonicalUrl = cleanOpt(obj.canonicalUrl, 512)

  if (ogImage && !isValidSeoImageUrl(ogImage)) {
    return { error: 'L’image Open Graph doit être un fichier /images/... ou une URL https://.' }
  }
  if (canonicalUrl && !isValidAbsoluteHttpsUrl(canonicalUrl)) {
    return { error: 'L’URL canonique doit être une URL absolue https://.' }
  }

  return {
    data: {
      path,
      seoTitle,
      seoDescription,
      focusKeyword,
      ogImage,
      imageAlt,
      canonicalUrl,
      robotsIndex: obj.robotsIndex === undefined ? true : Boolean(obj.robotsIndex),
    },
  }
}

export const getSeoSettings = cache(async (): Promise<SeoSettings> => {
  const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '')
  const fallback: SeoSettings = {
    ...DEFAULT_SEO_SETTINGS,
    siteUrl: envSiteUrl && isValidAbsoluteHttpsUrl(envSiteUrl) ? envSiteUrl : DEFAULT_SEO_SETTINGS.siteUrl,
  }

  if (!isDatabaseConfigured()) return fallback

  try {
    const pool = getDbPool()
    const { rows } = await pool.query<SeoSettingsRow>(
      `SELECT ${SETTINGS_COLUMNS} FROM seo_settings WHERE id = 1 LIMIT 1`,
    )
    if (!rows[0]) return fallback
    const mapped = mapSettings(rows[0])
    return {
      ...mapped,
      siteUrl: mapped.siteUrl || fallback.siteUrl,
    }
  } catch (err) {
    const code = (err as { code?: string })?.code
    if (code === '42P01') return fallback
    console.error('[seo:getSeoSettings] fallback to defaults:', err)
    return fallback
  }
})

export const listSeoPageOverrides = cache(async (): Promise<SeoPageOverride[]> => {
  if (!isDatabaseConfigured()) return []
  try {
    const pool = getDbPool()
    const { rows } = await pool.query<SeoOverrideRow>(
      `SELECT ${OVERRIDE_COLUMNS} FROM seo_page_overrides ORDER BY path ASC`,
    )
    return rows.map(mapOverride)
  } catch (err) {
    const code = (err as { code?: string })?.code
    if (code === '42P01') return []
    console.error('[seo:listSeoPageOverrides] fallback to empty:', err)
    return []
  }
})

export const getSeoPageOverrideMap = cache(async (): Promise<Map<string, SeoPageOverride>> => {
  const list = await listSeoPageOverrides()
  return new Map(list.map((o) => [o.path, o]))
})

export async function getSeoPageOverrideByPath(path: string): Promise<SeoPageOverride | null> {
  const map = await getSeoPageOverrideMap()
  return map.get(normalizeSeoPath(path)) ?? null
}

export async function updateSeoSettings(
  input: Omit<SeoSettings, 'updatedAt'>,
): Promise<SeoSettings> {
  const pool = getDbPool()
  const { rows } = await pool.query<SeoSettingsRow>(
    `INSERT INTO seo_settings (
      id, site_name, site_tagline, default_description, site_url,
      default_og_image, default_og_image_alt, twitter_handle,
      robots_index_enabled, google_site_verification, bing_site_verification,
      ga4_measurement_id, updated_at
    ) VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW())
    ON CONFLICT (id) DO UPDATE SET
      site_name = EXCLUDED.site_name,
      site_tagline = EXCLUDED.site_tagline,
      default_description = EXCLUDED.default_description,
      site_url = EXCLUDED.site_url,
      default_og_image = EXCLUDED.default_og_image,
      default_og_image_alt = EXCLUDED.default_og_image_alt,
      twitter_handle = EXCLUDED.twitter_handle,
      robots_index_enabled = EXCLUDED.robots_index_enabled,
      google_site_verification = EXCLUDED.google_site_verification,
      bing_site_verification = EXCLUDED.bing_site_verification,
      ga4_measurement_id = EXCLUDED.ga4_measurement_id,
      updated_at = NOW()
    RETURNING ${SETTINGS_COLUMNS}`,
    [
      input.siteName,
      input.siteTagline,
      input.defaultDescription,
      input.siteUrl,
      input.defaultOgImage,
      input.defaultOgImageAlt,
      input.twitterHandle,
      input.robotsIndexEnabled,
      input.googleSiteVerification,
      input.bingSiteVerification,
      input.ga4MeasurementId,
    ],
  )
  return mapSettings(rows[0])
}

export async function upsertSeoPageOverride(
  input: Omit<SeoPageOverride, 'id' | 'updatedAt'>,
): Promise<SeoPageOverride> {
  const pool = getDbPool()
  const { rows } = await pool.query<SeoOverrideRow>(
    `INSERT INTO seo_page_overrides (
      path, seo_title, seo_description, focus_keyword,
      og_image, image_alt, canonical_url, robots_index, updated_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
    ON CONFLICT (path) DO UPDATE SET
      seo_title = EXCLUDED.seo_title,
      seo_description = EXCLUDED.seo_description,
      focus_keyword = EXCLUDED.focus_keyword,
      og_image = EXCLUDED.og_image,
      image_alt = EXCLUDED.image_alt,
      canonical_url = EXCLUDED.canonical_url,
      robots_index = EXCLUDED.robots_index,
      updated_at = NOW()
    RETURNING ${OVERRIDE_COLUMNS}`,
    [
      input.path,
      input.seoTitle,
      input.seoDescription,
      input.focusKeyword,
      input.ogImage,
      input.imageAlt,
      input.canonicalUrl,
      input.robotsIndex,
    ],
  )
  return mapOverride(rows[0])
}

export async function deleteSeoPageOverride(path: string): Promise<boolean> {
  const pool = getDbPool()
  const res = await pool.query('DELETE FROM seo_page_overrides WHERE path = $1', [
    normalizeSeoPath(path),
  ])
  return (res.rowCount ?? 0) > 0
}
