import type { Metadata } from 'next'
import { getPublicSeoCatalogEntry } from '@/lib/seo/catalog'
import { getSeoPageOverrideByPath, getSeoSettings } from '@/lib/seo/settings-db'
import {
  isValidAbsoluteHttpsUrl,
  normalizeSeoPath,
  type SeoSettings,
} from '@/lib/seo/types'

export function resolveCanonicalUrl(
  siteUrl: string,
  path: string,
  customCanonical?: string | null,
): string {
  if (customCanonical && isValidAbsoluteHttpsUrl(customCanonical)) {
    return customCanonical.trim()
  }
  const cleanSite = siteUrl.replace(/\/+$/, '')
  const cleanPath = normalizeSeoPath(path)
  return cleanPath === '/' ? cleanSite : `${cleanSite}${cleanPath}`
}

export function resolveAbsoluteAssetUrl(siteUrl: string, assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath
  const cleanSite = siteUrl.replace(/\/+$/, '')
  return `${cleanSite}${assetPath.startsWith('/') ? '' : '/'}${assetPath}`
}

export async function buildPageMetadata(input: {
  path: string
  title?: string
  description?: string
  image?: string | null
  imageAlt?: string | null
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  canonicalUrl?: string | null
  robotsIndex?: boolean
  alternateLocales?: string[]
  settings?: SeoSettings
}): Promise<Metadata> {
  const cleanPath = normalizeSeoPath(input.path)
  const [settings, override] = await Promise.all([
    input.settings ? Promise.resolve(input.settings) : getSeoSettings(),
    getSeoPageOverrideByPath(cleanPath),
  ])
  const catalogEntry = getPublicSeoCatalogEntry(cleanPath)

  const resolvedTitle =
    override?.seoTitle?.trim() ||
    input.title?.trim() ||
    catalogEntry?.defaultTitle ||
    `${settings.siteName} — ${settings.siteTagline}`

  const resolvedDescription =
    override?.seoDescription?.trim() ||
    input.description?.trim() ||
    catalogEntry?.defaultDescription ||
    settings.defaultDescription

  const resolvedImage =
    override?.ogImage?.trim() ||
    input.image?.trim() ||
    catalogEntry?.defaultImage ||
    settings.defaultOgImage

  const resolvedImageAlt =
    override?.imageAlt?.trim() ||
    input.imageAlt?.trim() ||
    catalogEntry?.defaultImageAlt ||
    settings.defaultOgImageAlt

  const canonical = resolveCanonicalUrl(
    settings.siteUrl,
    cleanPath,
    override?.canonicalUrl ?? input.canonicalUrl,
  )

  const allowIndex =
    settings.robotsIndexEnabled &&
    (override ? override.robotsIndex : (input.robotsIndex ?? true))

  const absoluteOgImage = resolveAbsoluteAssetUrl(settings.siteUrl, resolvedImage)
  const ogImageMime = /\.png$/i.test(resolvedImage)
    ? 'image/png'
    : /\.webp$/i.test(resolvedImage)
      ? 'image/webp'
      : /\.jpe?g$/i.test(resolvedImage)
        ? 'image/jpeg'
        : undefined
  const isDefaultCard = resolvedImage === '/images/og-espace-layene.jpg'

  const openGraphBase = {
    title: resolvedTitle,
    description: resolvedDescription,
    url: canonical,
    siteName: settings.siteName,
    locale: 'fr_SN',
    alternateLocale:
      input.alternateLocales && input.alternateLocales.length > 0
        ? input.alternateLocales
        : undefined,
    images: [
      {
        url: absoluteOgImage,
        secureUrl: absoluteOgImage,
        alt: resolvedImageAlt,
        ...(ogImageMime ? { type: ogImageMime } : {}),
        ...(isDefaultCard ? { width: 1200, height: 630 } : {}),
      },
    ],
  }

  return {
    title: { absolute: resolvedTitle },
    description: resolvedDescription,
    alternates: { canonical },
    robots: allowIndex
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        }
      : { index: false, follow: true },
    openGraph:
      input.type === 'article'
        ? {
            ...openGraphBase,
            type: 'article',
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authors,
          }
        : {
            ...openGraphBase,
            type: 'website',
          },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
      images: [absoluteOgImage],
      ...(settings.twitterHandle ? { site: settings.twitterHandle } : {}),
    },
  }
}
