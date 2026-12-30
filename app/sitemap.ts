import type { MetadataRoute } from 'next'
import { listSitemapArticles } from '@/lib/articles'
import { getPublicSeoCatalog } from '@/lib/seo/catalog'
import { getSeoPageOverrideMap, getSeoSettings } from '@/lib/seo/settings-db'

export const revalidate = 60

/**
 * Dynamic sitemap.xml:
 * - Includes all public catalog routes unless explicitly marked noindex in /admin/seo.
 * - Includes all published articles from Neon Postgres with their real updated_at / published_at.
 * - Never emits fabricated lastModified dates on static routes.
 * - Excludes drafts, deleted articles, admin routes, API routes, and private paths.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, overrideMap, publishedArticles] = await Promise.all([
    getSeoSettings(),
    getSeoPageOverrideMap(),
    listSitemapArticles(),
  ])

  const siteUrl = settings.siteUrl.replace(/\/+$/, '')
  if (!settings.robotsIndexEnabled) {
    return []
  }

  const catalogEntries: MetadataRoute.Sitemap = getPublicSeoCatalog()
    .filter((entry) => {
      const override = overrideMap.get(entry.path)
      return override ? override.robotsIndex : true
    })
    .map((entry) => {
      const override = overrideMap.get(entry.path)
      const url = entry.path === '/' ? siteUrl : `${siteUrl}${entry.path}`
      return {
        url,
        ...(override?.updatedAt ? { lastModified: new Date(override.updatedAt) } : {}),
        changeFrequency: entry.changeFrequency,
        priority: entry.priority,
      }
    })

  const articleEntries: MetadataRoute.Sitemap = publishedArticles.map((article) => ({
    url: `${siteUrl}/actualite/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.78,
  }))

  return [...catalogEntries, ...articleEntries]
}
