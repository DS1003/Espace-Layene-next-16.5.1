import type { ArticleFull } from '@/lib/articles-types'
import { CONTACT_PHONE_TEL } from '@/lib/contact-types'
import { resolveAbsoluteAssetUrl, resolveCanonicalUrl } from '@/lib/seo/metadata'
import type { SeoSettings } from '@/lib/seo/types'
import { SOCIAL_SAME_AS } from '@/lib/social-links'

export type BreadcrumbItem = {
  name: string
  path: string
}

export function buildOrganizationJsonLd(settings: SeoSettings) {
  const baseUrl = settings.siteUrl.replace(/\/+$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: settings.siteName,
    alternateName: ['Espace Layene', 'espacelayene.com', 'فضاء لايين'],
    url: `${baseUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: resolveAbsoluteAssetUrl(baseUrl, '/images/logo-espace-layene-header.png'),
      width: 512,
      height: 512,
    },
    image: resolveAbsoluteAssetUrl(baseUrl, '/images/og-espace-layene.jpg'),
    description: settings.defaultDescription,
    telephone: CONTACT_PHONE_TEL.replace(/^tel:/, ''),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_PHONE_TEL.replace(/^tel:/, ''),
      contactType: 'editorial',
      availableLanguage: ['French', 'Arabic', 'Wolof'],
      areaServed: ['SN', 'Worldwide'],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Yoff, Dakar',
      addressCountry: 'SN',
    },
    areaServed: ['SN', 'Worldwide'],
    knowsLanguage: ['fr', 'ar', 'wo'],
    sameAs: SOCIAL_SAME_AS,
  }
}

export function buildWebSiteJsonLd(settings: SeoSettings) {
  const baseUrl = settings.siteUrl.replace(/\/+$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: settings.siteName,
    alternateName: ['Espace Layene', 'espacelayene.com', 'فضاء لايين'],
    description: settings.defaultDescription,
    url: `${baseUrl}/`,
    inLanguage: 'fr',
    publisher: { '@id': `${baseUrl}/#organization` },
  }
}

export function buildSiteNavigationJsonLd(settings: SeoSettings) {
  const baseUrl = settings.siteUrl.replace(/\/+$/, '')
  const items = [
    {
      name: 'À-propos',
      description: 'Mission, charte éditoriale et équipe d’Espace Layène.',
      path: '/a-propos',
    },
    {
      name: 'Le Mahdi (PSL)',
      description: 'Dossier doctrinal sur Seydina Limamou Lahi (PSL) et Issa (PSL).',
      path: '/le-mahdi',
    },
    {
      name: 'Bibliothèque',
      description: 'Sermons, enseignements pratiques, livres et PDF de référence.',
      path: '/bibliotheque',
    },
    {
      name: 'Poésies',
      description: 'Poésies, khassaïdes et diwanes des poètes layènes.',
      path: '/poesies',
    },
    {
      name: 'Actualité',
      description: 'Actualités de la communauté, Appel, Gamou, Niane et Fédération.',
      path: '/actualite',
    },
    {
      name: 'Lieux & Personnages',
      description: 'Lieux saints, Khalifs généraux et compagnons historiques.',
      path: '/lieux-personnages',
    },
    {
      name: 'Horaires de prière',
      description: 'Horaires quotidiens officiels pour Yoff, Cambérène, Ngor et Dakar.',
      path: '/horaires-priere',
    },
    {
      name: 'Calcul de la Zakat',
      description: 'Outil de calcul de la Zakat al-Mal et de la Zakat al-Fitr.',
      path: '/zakat',
    },
    {
      name: 'Contact',
      description: 'Contacter la rédaction d’Espace Layène.',
      path: '/contact',
    },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${baseUrl}/#navigation`,
    name: 'Navigation principale — Espace Layène',
    itemListElement: items.map((item, idx) => ({
      '@type': 'SiteNavigationElement',
      position: idx + 1,
      name: item.name,
      description: item.description,
      url: resolveCanonicalUrl(baseUrl, item.path),
    })),
  }
}

export function buildWebPageJsonLd(input: {
  settings: SeoSettings
  path: string
  name: string
  description: string
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'
}) {
  const baseUrl = input.settings.siteUrl.replace(/\/+$/, '')
  const url = resolveCanonicalUrl(baseUrl, input.path)
  return {
    '@context': 'https://schema.org',
    '@type': input.pageType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: 'fr',
    isPartOf: { '@id': `${baseUrl}/#website` },
    about: { '@id': `${baseUrl}/#organization` },
  }
}

export function buildBreadcrumbJsonLd(siteUrl: string, items: BreadcrumbItem[]) {
  const baseUrl = siteUrl.replace(/\/+$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: resolveCanonicalUrl(baseUrl, item.path),
    })),
  }
}

export function buildArticleJsonLd(input: {
  settings: SeoSettings
  article: ArticleFull
}) {
  const { settings, article } = input
  const baseUrl = settings.siteUrl.replace(/\/+$/, '')
  const url = resolveCanonicalUrl(baseUrl, `/actualite/${article.slug}`, article.seoCanonicalUrl)
  const image = article.seoOgImage || article.coverImage || settings.defaultOgImage

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.seoTitle || article.titleFr,
    description: article.seoDescription || article.excerptFr,
    image: resolveAbsoluteAssetUrl(baseUrl, image),
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    inLanguage: 'fr',
    datePublished: article.publishedAt ?? article.createdAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.author || settings.siteName,
    },
    publisher: { '@id': `${baseUrl}/#organization` },
  }
}

export function buildAppel2027EventJsonLd(input: {
  settings: SeoSettings
  path: string
}) {
  const baseUrl = input.settings.siteUrl.replace(/\/+$/, '')
  const url = resolveCanonicalUrl(baseUrl, input.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: '147ᵉ anniversaire de l’Appel de Seydina Limamou Lahi (PSL)',
    description:
      'Commémoration annuelle de l’Appel de Seydina Limamou Lahi (PSL), les 09 et 10 janvier 2027 à Cambérène, Ngor et Yoff.',
    startDate: '2027-01-09',
    endDate: '2027-01-10',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Cambérène, Ngor et Yoff (Diamalaye)',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dakar',
        addressCountry: 'SN',
      },
    },
    image: [resolveAbsoluteAssetUrl(baseUrl, '/images/affiche-appel-2027.jpg')],
    organizer: { '@id': `${baseUrl}/#organization` },
    url,
  }
}

export function buildBookCollectionJsonLd(input: {
  settings: SeoSettings
  books: Array<{
    title: string
    author: string
    description: string
    pdfHref?: string
    coverImage?: string
  }>
}) {
  const baseUrl = input.settings.siteUrl.replace(/\/+$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Livres et ouvrages de référence layènes',
    url: resolveCanonicalUrl(baseUrl, '/bibliotheque/livres'),
    isPartOf: { '@id': `${baseUrl}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: input.books.map((book, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Book',
          name: book.title,
          author: {
            '@type': 'Person',
            name: book.author,
          },
          description: book.description,
          ...(book.coverImage
            ? { image: resolveAbsoluteAssetUrl(baseUrl, book.coverImage) }
            : {}),
          ...(book.pdfHref
            ? {
                url: resolveAbsoluteAssetUrl(baseUrl, book.pdfHref),
                encodingFormat: 'application/pdf',
              }
            : {}),
        },
      })),
    },
  }
}

export function buildPersonJsonLd(input: {
  settings: SeoSettings
  path: string
  name: string
  description: string
  image?: string
  jobTitle?: string
}) {
  const baseUrl = input.settings.siteUrl.replace(/\/+$/, '')
  const url = resolveCanonicalUrl(baseUrl, input.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: input.name,
    description: input.description,
    url,
    ...(input.jobTitle ? { jobTitle: input.jobTitle } : {}),
    ...(input.image ? { image: resolveAbsoluteAssetUrl(baseUrl, input.image) } : {}),
  }
}

export function buildItemListPlacesJsonLd(input: {
  settings: SeoSettings
  path: string
  name: string
  places: Array<{ name: string; description: string; image?: string }>
}) {
  const baseUrl = input.settings.siteUrl.replace(/\/+$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.name,
    url: resolveCanonicalUrl(baseUrl, input.path),
    isPartOf: { '@id': `${baseUrl}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: input.places.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Place',
          name: p.name,
          description: p.description,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Dakar',
            addressCountry: 'SN',
          },
          ...(p.image ? { image: resolveAbsoluteAssetUrl(baseUrl, p.image) } : {}),
        },
      })),
    },
  }
}

export function buildItemListPersonsJsonLd(input: {
  settings: SeoSettings
  path: string
  name: string
  persons: Array<{ name: string; description: string; image?: string; jobTitle?: string }>
}) {
  const baseUrl = input.settings.siteUrl.replace(/\/+$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.name,
    url: resolveCanonicalUrl(baseUrl, input.path),
    isPartOf: { '@id': `${baseUrl}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: input.persons.map((person, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Person',
          name: person.name,
          description: person.description,
          ...(person.jobTitle ? { jobTitle: person.jobTitle } : {}),
          ...(person.image ? { image: resolveAbsoluteAssetUrl(baseUrl, person.image) } : {}),
        },
      })),
    },
  }
}
