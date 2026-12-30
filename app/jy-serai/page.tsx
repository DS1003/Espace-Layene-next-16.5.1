import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { PosterGenerator } from '@/components/poster-generator'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import {
  buildAppel2027EventJsonLd,
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo/structured-data'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/jy-serai' })
}

export default async function JySeraiPage() {
  const settings = await getSeoSettings()

  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            settings,
            path: '/jy-serai',
            name: 'Affiche « J’y serai ! » Appel 2027 — Espace Layène',
            description:
              'Créez gratuitement votre affiche officielle du 148ᵉ anniversaire de l’Appel (09–10 janvier 2027 à Cambérène, Ngor et Yoff).',
          }),
          buildAppel2027EventJsonLd({ settings, path: '/jy-serai' }),
          buildBreadcrumbJsonLd(settings.siteUrl, [
            { name: 'Accueil', path: '/' },
            { name: 'Affiche Appel 2027', path: '/jy-serai' },
          ]),
        ]}
      />
      <PosterGenerator />
    </>
  )
}
