import type { MetadataRoute } from 'next'
import { ACTUALITE_RUBRICS } from '@/lib/actualite-rubrics'
import { BIBLIO_SECTIONS } from '@/lib/bibliotheque-content'
import { LIEUX_SECTIONS } from '@/lib/lieux-content'
import { MAHDI_PAGES } from '@/lib/mahdi-content'
import { LAYENE_POETS } from '@/lib/poesies-content'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://espacelayene.org'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-28')
  const mahdiRoutes: MetadataRoute.Sitemap = MAHDI_PAGES.map((page) => ({
    url: `${siteUrl}${page.href}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: page.slug === '' ? 0.9 : 0.8,
  }))
  const biblioRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/bibliotheque`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...BIBLIO_SECTIONS.map((section) => ({
      url: `${siteUrl}${section.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
  ]
  const poesieRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/poesies`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${siteUrl}/poesies/diwanes-poetes`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    ...LAYENE_POETS.map((poet) => ({
      url: `${siteUrl}${poet.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ]

  const lieuxRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/lieux-personnages`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...LIEUX_SECTIONS.map((section) => ({
      url: `${siteUrl}${section.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
  ]

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/a-propos`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/zakat`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/horaires-priere`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/jy-serai`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/actualite`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...ACTUALITE_RUBRICS.map((rubric) => ({
      url: `${siteUrl}${rubric.href}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    {
      url: `${siteUrl}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    ...mahdiRoutes,
    ...biblioRoutes,
    ...poesieRoutes,
    ...lieuxRoutes,
  ]
}
