import type { Metadata } from 'next'
import { ContactPage } from '@/components/contact-page'
import { JsonLd } from '@/components/json-ld'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from '@/lib/seo/structured-data'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/contact' })
}

export default async function ContactRoute() {
  const settings = await getSeoSettings()

  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            settings,
            path: '/contact',
            name: 'Contact — Espace Layène',
            description:
              'Contactez la rédaction d’Espace Layène par formulaire direct, téléphone ou WhatsApp (+221 77 863 32 41).',
            pageType: 'ContactPage',
          }),
          buildBreadcrumbJsonLd(settings.siteUrl, [
            { name: 'Accueil', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <ContactPage />
    </>
  )
}
