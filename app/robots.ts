import type { MetadataRoute } from 'next'
import { getSeoSettings } from '@/lib/seo/settings-db'

export const revalidate = 300

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSeoSettings()
  const siteUrl = settings.siteUrl.replace(/\/+$/, '')

  if (!settings.robotsIndexEnabled) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    }
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/admin/', '/api/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
