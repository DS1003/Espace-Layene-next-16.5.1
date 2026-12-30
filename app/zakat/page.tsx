import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { ZakatCalculator } from '@/components/zakat-calculator'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from '@/lib/seo/structured-data'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/zakat' })
}

export default async function ZakatPage() {
  const settings = await getSeoSettings()

  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            settings,
            path: '/zakat',
            name: 'Calcul de la Zakat (Asaka) — Espace Layène',
            description:
              'Calculez votre Zakat selon le rite malékite et les repères de la communauté layène : Zakat al-Mal (2,5 %) et Mouroum Koor (Zakat al-Fitr).',
          }),
          buildBreadcrumbJsonLd(settings.siteUrl, [
            { name: 'Accueil', path: '/' },
            { name: 'Calcul de la Zakat', path: '/zakat' },
          ]),
        ]}
      />
      <ZakatCalculator />
    </>
  )
}
