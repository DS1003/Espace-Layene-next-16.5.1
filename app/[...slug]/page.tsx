import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BibliothequePage } from '@/components/bibliotheque-page'
import { LieuxPage } from '@/components/lieux-page'
import { MahdiPage } from '@/components/mahdi-page'
import { PoesiesPage } from '@/components/poesies-page'
import { getSitePage, getStaticSiteParams } from '@/components/site-architecture'
import { StructuredPage } from '@/components/structured-page'
import {
  BIBLIO_UI_COPY,
  getBiblioSectionBySlug,
  type BiblioSlug,
} from '@/lib/bibliotheque-content'
import {
  getEnseignements,
  getSermonsMahdi,
  getSermonsMessie,
} from '@/lib/bibliotheque-loader'
import {
  getLieuxSectionBySlug,
  LIEUX_UI_COPY,
  type LieuxSlug,
} from '@/lib/lieux-content'
import { getCompagnons, getKhalifs, getLieuxSaints } from '@/lib/lieux-loader'
import { getMahdiPage, type MahdiSlug } from '@/lib/mahdi-content'
import { getPoetBySlug, POESIES_UI_COPY, type PoesieSlug } from '@/lib/poesies-content'
import { getPoetPoems } from '@/lib/poesies-loader'

type PageProps = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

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

  const mahdiSlug = resolveMahdiSlug(slug)
  if (mahdiSlug !== null) {
    const page = getMahdiPage(mahdiSlug)
    if (page) {
      const fr = page.content.FR
      const title =
        mahdiSlug === ''
          ? `${fr.title} — Dossier doctrinal · Espace Layène`
          : `${fr.title} — Le Mahdi (PSL) · Espace Layène`
      return {
        title,
        description: fr.seoDescription,
        openGraph: {
          title,
          description: fr.seoDescription,
          images: [page.heroImage],
        },
      }
    }
  }

  const biblioSlug = resolveBiblioSlug(slug)
  if (biblioSlug !== null) {
    const frUi = BIBLIO_UI_COPY.FR
    if (biblioSlug === '') {
      return {
        title: `${frUi.overviewTitle} — Espace Layène`,
        description: frUi.overviewLead,
        openGraph: {
          title: `${frUi.overviewTitle} — Espace Layène`,
          description: frUi.overviewLead,
          images: ['/images/bibliotheque-espace-layene.jpg'],
        },
      }
    }
    const section = getBiblioSectionBySlug(biblioSlug)
    if (section) {
      const title = `${section.title.FR} — Bibliothèque · Espace Layène`
      return {
        title,
        description: section.lead.FR,
        openGraph: {
          title,
          description: section.lead.FR,
          images: [section.heroImage],
        },
      }
    }
  }

  const poesieSlug = resolvePoesieSlug(slug)
  if (poesieSlug !== null) {
    const frUi = POESIES_UI_COPY.FR
    if (poesieSlug === '') {
      return {
        title: `${frUi.overviewTitle} — Espace Layène`,
        description: frUi.overviewLead,
        openGraph: {
          title: `${frUi.overviewTitle} — Espace Layène`,
          description: frUi.overviewLead,
          images: ['/images/bg-event-appel.jpg'],
        },
      }
    }
    if (poesieSlug === 'diwanes-poetes') {
      return {
        title: `${frUi.diwanesTitle} — Espace Layène`,
        description: frUi.diwanesLead,
        openGraph: {
          title: `${frUi.diwanesTitle} — Espace Layène`,
          description: frUi.diwanesLead,
          images: ['/images/bg-event-appel.jpg'],
        },
      }
    }
    const poet = getPoetBySlug(poesieSlug)
    if (poet) {
      const title = `${poet.displayName} — Poésies & Diwanes · Espace Layène`
      return {
        title,
        description: poet.shortSummary.FR,
        openGraph: {
          title,
          description: poet.shortSummary.FR,
          images: [poet.heroImage],
        },
      }
    }
  }

  const lieuxSlug = resolveLieuxSlug(slug)
  if (lieuxSlug !== null) {
    const frUi = LIEUX_UI_COPY.FR
    if (lieuxSlug === '') {
      return {
        title: `${frUi.overviewTitle} — Espace Layène`,
        description: frUi.overviewLead,
        openGraph: {
          title: `${frUi.overviewTitle} — Espace Layène`,
          description: frUi.overviewLead,
          images: ['/images/lieux/lieu-diamalaye-yoff.jpg'],
        },
      }
    }
    const section = getLieuxSectionBySlug(lieuxSlug)
    if (section) {
      const title = `${section.title.FR} — Lieux & Personnages · Espace Layène`
      return {
        title,
        description: section.lead.FR,
        openGraph: {
          title,
          description: section.lead.FR,
          images: [section.heroImage],
        },
      }
    }
  }

  return {
    title: `${route.node.label.FR} — Espace Layène`,
    description: `Rubrique ${route.node.label.FR} du site Espace Layène.`,
    // Re-enable indexing once each rubrique has published editorial content.
    robots: { index: false, follow: true },
  }
}

export default async function StructuredRoute({ params }: PageProps) {
  const { slug } = await params
  const route = getSitePage(slug)
  if (!route) notFound()

  const mahdiSlug = resolveMahdiSlug(slug)
  if (mahdiSlug !== null) {
    return <MahdiPage slug={mahdiSlug} />
  }

  const biblioSlug = resolveBiblioSlug(slug)
  if (biblioSlug !== null) {
    if (biblioSlug === 'sermon-du-mahdi') {
      return <BibliothequePage slug={biblioSlug} sermons={getSermonsMahdi()} />
    }
    if (biblioSlug === 'sermon-du-messie') {
      return <BibliothequePage slug={biblioSlug} sermons={getSermonsMessie()} />
    }
    if (biblioSlug === 'enseignements') {
      return <BibliothequePage slug={biblioSlug} enseignements={getEnseignements()} />
    }
    if (biblioSlug === 'livres') {
      return <BibliothequePage slug={biblioSlug} />
    }
    return <BibliothequePage slug={biblioSlug} />
  }

  const poesieSlug = resolvePoesieSlug(slug)
  if (poesieSlug !== null) {
    const poems =
      poesieSlug !== '' && poesieSlug !== 'diwanes-poetes'
        ? getPoetPoems(poesieSlug)
        : []
    return <PoesiesPage slug={poesieSlug} poems={poems} />
  }

  const lieuxSlug = resolveLieuxSlug(slug)
  if (lieuxSlug !== null) {
    if (lieuxSlug === 'lieux-saints') {
      return <LieuxPage slug={lieuxSlug} lieuxSaints={getLieuxSaints()} />
    }
    if (lieuxSlug === 'khalifs') {
      return <LieuxPage slug={lieuxSlug} khalifs={getKhalifs()} />
    }
    if (lieuxSlug === 'compagnons') {
      return <LieuxPage slug={lieuxSlug} compagnons={getCompagnons()} />
    }
    return <LieuxPage slug={lieuxSlug} />
  }

  return <StructuredPage route={route} />
}
