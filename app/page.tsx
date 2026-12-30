import type { Metadata } from 'next'
import { HomePage } from '@/components/home-page'
import { JsonLd } from '@/components/json-ld'
import { listPublishedArticles } from '@/lib/articles'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import {
  buildAppel2027EventJsonLd,
  buildSiteNavigationJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo/structured-data'
import { getFallbackPublicTeam } from '@/lib/team-content'
import { listPublicTeam } from '@/lib/team-db'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/' })
}

export default async function Page() {
  const [articlesResult, teamResult, settings] = await Promise.all([
    listPublishedArticles({ limit: 8 }).catch((err) => {
      console.error('[HomePage] Failed to load published articles:', err)
      return []
    }),
    listPublicTeam().catch((err) => {
      console.error('[HomePage] Failed to load team members:', err)
      return getFallbackPublicTeam()
    }),
    getSeoSettings(),
  ])

  const pageJsonLd = [
    buildWebPageJsonLd({
      settings,
      path: '/',
      name: `${settings.siteName} — ${settings.siteTagline}`,
      description: settings.defaultDescription,
    }),
    buildSiteNavigationJsonLd(settings),
    buildAppel2027EventJsonLd({ settings, path: '/actualite/appel' }),
  ]

  return (
    <>
      <JsonLd data={pageJsonLd} />
      <HomePage latestArticles={articlesResult} team={teamResult} />
    </>
  )
}
