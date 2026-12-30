import type { Metadata } from 'next'
import { AboutPage } from '@/components/about-page'
import { JsonLd } from '@/components/json-ld'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from '@/lib/seo/structured-data'
import { getFallbackPublicTeam } from '@/lib/team-content'
import { listPublicTeam } from '@/lib/team-db'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/a-propos' })
}

export default async function AboutRoute() {
  const [team, settings] = await Promise.all([
    listPublicTeam().catch((err) => {
      console.error('[AboutRoute] Failed to load team members:', err)
      return getFallbackPublicTeam()
    }),
    getSeoSettings(),
  ])

  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            settings,
            path: '/a-propos',
            name: 'À-propos et équipe — Espace Layène',
            description:
              'Mission, charte éditoriale, formats et équipe d’Espace Layène au service de la mémoire et de la transmission de l’Appel.',
            pageType: 'AboutPage',
          }),
          buildBreadcrumbJsonLd(settings.siteUrl, [
            { name: 'Accueil', path: '/' },
            { name: 'À-propos', path: '/a-propos' },
          ]),
        ]}
      />
      <AboutPage team={team} />
    </>
  )
}
