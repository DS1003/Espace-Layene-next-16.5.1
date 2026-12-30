import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { PrayerTimesView } from '@/components/prayer-times-view'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from '@/lib/seo/structured-data'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/horaires-priere' })
}

export default async function PrayerTimesPage() {
  const settings = await getSeoSettings()

  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            settings,
            path: '/horaires-priere',
            name: 'Horaires de prière à Yoff et Dakar — Espace Layène',
            description:
              'Horaires quotidiens officiels (Suba, Tisbar, Takussan, Timis, Guéé) pour la Grande Mosquée Layène de Yoff, Cambérène, Ngor et le Sénégal.',
          }),
          buildBreadcrumbJsonLd(settings.siteUrl, [
            { name: 'Accueil', path: '/' },
            { name: 'Horaires de prière', path: '/horaires-priere' },
          ]),
        ]}
      />
      <PrayerTimesView />
    </>
  )
}
