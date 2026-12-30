import type { Metadata } from 'next'
import { ActualiteListPage } from '@/components/actualite-page'
import { JsonLd } from '@/components/json-ld'
import { listPublishedArticles } from '@/lib/articles'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from '@/lib/seo/structured-data'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/actualite' })
}

export default async function ActualiteRoute() {
  const [articles, settings] = await Promise.all([
    listPublishedArticles({ limit: 50 }).catch((err) => {
      console.error('[ActualiteRoute] Failed to load published articles:', err)
      return []
    }),
    getSeoSettings(),
  ])

  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            settings,
            path: '/actualite',
            name: 'Actualités de la communauté layène — Espace Layène',
            description:
              'Actualités, communiqués officiels, préparatifs de l’Appel, Gamou, Niane et activités de la Fédération publiés par Espace Layène.',
            pageType: 'CollectionPage',
          }),
          buildBreadcrumbJsonLd(settings.siteUrl, [
            { name: 'Accueil', path: '/' },
            { name: 'Actualité', path: '/actualite' },
          ]),
        ]}
      />
      <ActualiteListPage initialArticles={articles} />
    </>
  )
}
