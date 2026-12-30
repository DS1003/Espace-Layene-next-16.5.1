import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BibliothequePage } from '@/components/bibliotheque-page'
import { JsonLd } from '@/components/json-ld'
import { LieuxPage } from '@/components/lieux-page'
import { MahdiPage } from '@/components/mahdi-page'
import { PoesiesPage } from '@/components/poesies-page'
import { getPageHref, getSitePage, getStaticSiteParams } from '@/components/site-architecture'
import { StructuredPage } from '@/components/structured-page'
import {
  BIBLIO_BOOKS,
  getBiblioSectionBySlug,
  type BiblioSlug,
} from '@/lib/bibliotheque-content'
import {
  getEnseignements,
  getSermonsMahdi,
  getSermonsMessie,
} from '@/lib/bibliotheque-loader'
import { getLieuxSectionBySlug, type LieuxSlug } from '@/lib/lieux-content'
import { getCompagnons, getKhalifs, getLieuxSaints } from '@/lib/lieux-loader'
import { getMahdiPage, type MahdiSlug } from '@/lib/mahdi-content'
import { getPoetBySlug, type PoesieSlug } from '@/lib/poesies-content'
import { getPoetPoems } from '@/lib/poesies-loader'
import { getPublicSeoCatalogEntry } from '@/lib/seo/catalog'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import {
  buildBookCollectionJsonLd,
  buildBreadcrumbJsonLd,
  buildItemListPersonsJsonLd,
  buildItemListPlacesJsonLd,
  buildPersonJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo/structured-data'

type PageProps = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false
export const revalidate = 300

export function generateStaticParams() {
  return getStaticSiteParams()
}

function resolveMahdiSlug(slug: string[]): MahdiSlug | null {
  if (slug[0] !== 'le-mahdi') return null
  if (slug.length === 1) return ''
  if (slug.length === 2) {
    const matched = getMahdiPage(slug[1])
    return matched ? matched.slug : null
  }
  return null
}

function resolveBiblioSlug(slug: string[]): BiblioSlug | null {
  if (slug[0] !== 'bibliotheque') return null
  if (slug.length === 1) return ''
  if (slug.length === 2) {
    const matched = getBiblioSectionBySlug(slug[1])
    return matched ? matched.slug : null
  }
  return null
}

function resolvePoesieSlug(slug: string[]): PoesieSlug | null {
  if (slug[0] !== 'poesies') return null
  if (slug.length === 1) return ''
  if (slug.length === 2) {
    if (slug[1] === 'diwanes-poetes') return 'diwanes-poetes'
    const poet = getPoetBySlug(slug[1])
    return poet ? poet.slug : null
  }
  return null
}

function resolveLieuxSlug(slug: string[]): LieuxSlug | null {
  if (slug[0] !== 'lieux-personnages') return null
  if (slug.length === 1) return ''
  if (slug.length === 2) {
    const matched = getLieuxSectionBySlug(slug[1])
    return matched ? matched.slug : null
  }
  return null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const route = getSitePage(slug)
  if (!route) return {}

  const path = getPageHref(slug)
  const catalogEntry = getPublicSeoCatalogEntry(path)

  if (catalogEntry) {
    return buildPageMetadata({ path })
  }

  return buildPageMetadata({
    path,
    title: `${route.node.label.FR} — Espace Layène`,
    description: `Rubrique ${route.node.label.FR} du site Espace Layène.`,
    robotsIndex: false,
  })
}

export default async function StructuredRoute({ params }: PageProps) {
  const { slug } = await params
  const route = getSitePage(slug)
  if (!route) notFound()

  const path = getPageHref(slug)
  const settings = await getSeoSettings()
  const catalogEntry = getPublicSeoCatalogEntry(path)

  const breadcrumbItems = route.breadcrumbs.map((node, idx) => ({
    name: node.label.FR,
    path: idx === 0 ? '/' : getPageHref(route.path.slice(0, idx)),
  }))

  const baseJsonLd: Array<Record<string, unknown>> = [
    buildBreadcrumbJsonLd(settings.siteUrl, breadcrumbItems),
    buildWebPageJsonLd({
      settings,
      path,
      name: catalogEntry?.defaultTitle ?? route.node.label.FR,
      description: catalogEntry?.defaultDescription ?? `Rubrique ${route.node.label.FR} — Espace Layène`,
      pageType: slug.length === 1 ? 'CollectionPage' : 'WebPage',
    }),
  ]

  const mahdiSlug = resolveMahdiSlug(slug)
  if (mahdiSlug !== null) {
    if (mahdiSlug === 'issa') {
      const page = getMahdiPage('issa')
      if (page) {
        baseJsonLd.push(
          buildPersonJsonLd({
            settings,
            path,
            name: 'Seydina Issa Rohou Lahi (PSL)',
            description: page.content.FR.seoDescription,
            image: page.heroImage,
          }),
        )
      }
    }
    return (
      <>
        <JsonLd data={baseJsonLd} />
        <MahdiPage slug={mahdiSlug} />
      </>
    )
  }

  const biblioSlug = resolveBiblioSlug(slug)
  if (biblioSlug !== null) {
    if (biblioSlug === 'sermon-du-mahdi') {
      return (
        <>
          <JsonLd data={baseJsonLd} />
          <BibliothequePage slug={biblioSlug} sermons={getSermonsMahdi()} />
        </>
      )
    }
    if (biblioSlug === 'sermon-du-messie') {
      return (
        <>
          <JsonLd data={baseJsonLd} />
          <BibliothequePage slug={biblioSlug} sermons={getSermonsMessie()} />
        </>
      )
    }
    if (biblioSlug === 'enseignements') {
      return (
        <>
          <JsonLd data={baseJsonLd} />
          <BibliothequePage slug={biblioSlug} enseignements={getEnseignements()} />
        </>
      )
    }
    if (biblioSlug === 'livres') {
      baseJsonLd.push(
        buildBookCollectionJsonLd({
          settings,
          books: BIBLIO_BOOKS.map((book) => ({
            title: book.title.FR,
            author: book.author.FR,
            description: book.description.FR,
            pdfHref: book.pdfHref,
            coverImage: book.cover,
          })),
        }),
      )
      return (
        <>
          <JsonLd data={baseJsonLd} />
          <BibliothequePage slug={biblioSlug} />
        </>
      )
    }
    return (
      <>
        <JsonLd data={baseJsonLd} />
        <BibliothequePage slug={biblioSlug} />
      </>
    )
  }

  const poesieSlug = resolvePoesieSlug(slug)
  if (poesieSlug !== null) {
    const poems =
      poesieSlug !== '' && poesieSlug !== 'diwanes-poetes'
        ? getPoetPoems(poesieSlug)
        : []
    if (poesieSlug !== '' && poesieSlug !== 'diwanes-poetes') {
      const poet = getPoetBySlug(poesieSlug)
      if (poet) {
        baseJsonLd.push(
          buildPersonJsonLd({
            settings,
            path,
            name: poet.displayName,
            description: poet.shortSummary.FR,
            image: poet.heroImage,
            jobTitle: 'Poète layène',
          }),
        )
      }
    }
    return (
      <>
        <JsonLd data={baseJsonLd} />
        <PoesiesPage slug={poesieSlug} poems={poems} />
      </>
    )
  }

  const lieuxSlug = resolveLieuxSlug(slug)
  if (lieuxSlug !== null) {
    if (lieuxSlug === 'lieux-saints') {
      const lieuxSaints = getLieuxSaints()
      baseJsonLd.push(
        buildItemListPlacesJsonLd({
          settings,
          path,
          name: 'Lieux saints de la communauté layène',
          places: lieuxSaints.map((lieu) => ({
            name: lieu.name,
            description: lieu.summary,
            image: lieu.heroImage,
          })),
        }),
      )
      return (
        <>
          <JsonLd data={baseJsonLd} />
          <LieuxPage slug={lieuxSlug} lieuxSaints={lieuxSaints} />
        </>
      )
    }
    if (lieuxSlug === 'khalifs') {
      const khalifs = getKhalifs()
      baseJsonLd.push(
        buildItemListPersonsJsonLd({
          settings,
          path,
          name: 'Les Khalifs généraux des Layènes',
          persons: khalifs.map((k) => ({
            name: k.name,
            description: k.summary,
            jobTitle: k.rankLabel,
            image: k.portrait,
          })),
        }),
      )
      return (
        <>
          <JsonLd data={baseJsonLd} />
          <LieuxPage slug={lieuxSlug} khalifs={khalifs} />
        </>
      )
    }
    if (lieuxSlug === 'compagnons') {
      const compagnons = getCompagnons()
      return (
        <>
          <JsonLd data={baseJsonLd} />
          <LieuxPage slug={lieuxSlug} compagnons={compagnons} />
        </>
      )
    }
    return (
      <>
        <JsonLd data={baseJsonLd} />
        <LieuxPage slug={lieuxSlug} />
      </>
    )
  }

  return (
    <>
      <JsonLd data={baseJsonLd} />
      <StructuredPage route={route} />
    </>
  )
}
