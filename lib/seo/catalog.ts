import { ACTUALITE_RUBRICS } from '@/lib/actualite-rubrics'
import { BIBLIO_SECTIONS, BIBLIO_UI_COPY } from '@/lib/bibliotheque-content'
import { LIEUX_SECTIONS, LIEUX_UI_COPY } from '@/lib/lieux-content'
import { MAHDI_PAGES } from '@/lib/mahdi-content'
import { LAYENE_POETS, POESIES_UI_COPY } from '@/lib/poesies-content'
import type { SeoRouteCatalogEntry } from '@/lib/seo/types'

function clampText(raw: string, maxLen: number): string {
  const clean = raw.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLen) return clean
  const sliced = clean.slice(0, maxLen - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  return `${(lastSpace > maxLen * 0.65 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\s-]+$/, '')}…`
}

/**
 * Single source of truth for all 38 static/SSG public routes and their clean,
 * non-duplicated, length-calibrated French SEO defaults.
 */
export function getPublicSeoCatalog(): SeoRouteCatalogEntry[] {
  const coreRoutes: SeoRouteCatalogEntry[] = [
    {
      path: '/',
      group: 'principal',
      label: 'Accueil',
      defaultTitle: 'Espace Layène — Vitrine du Mahdi et du Messie (PSE)',
      defaultDescription:
        'Découvrez l’histoire, les enseignements de Seydina Limamou Lahi (PSL), la bibliothèque, les poésies et les actualités de la communauté layène.',
      defaultImage: '/images/og-espace-layene.jpg',
      defaultImageAlt: 'Espace Layène — La transmission, au cœur de notre histoire.',
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      path: '/a-propos',
      group: 'principal',
      label: 'À-propos & Équipe',
      defaultTitle: 'À-propos et équipe — Espace Layène',
      defaultDescription:
        'Mission, charte éditoriale, formats et équipe d’Espace Layène au service de la mémoire et de la transmission de l’Appel au Sénégal et en diaspora.',
      defaultImage: '/images/og-espace-layene.jpg',
      defaultImageAlt: 'Espace Layène — À-propos et équipe',
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      path: '/horaires-priere',
      group: 'principal',
      label: 'Horaires de prière',
      defaultTitle: 'Horaires de prière à Yoff et Dakar — Espace Layène',
      defaultDescription:
        'Horaires quotidiens officiels (Suba, Tisbar, Takussan, Timis, Guéé) pour la Grande Mosquée Layène de Yoff, Cambérène, Ngor et le Sénégal.',
      defaultImage: '/images/bg-horaires-mosquee.jpg',
      defaultImageAlt: 'Grande Mosquée Layène de Yoff — Horaires de prière',
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      path: '/zakat',
      group: 'principal',
      label: 'Calcul de la Zakat',
      defaultTitle: 'Calcul de la Zakat (Asaka) — Espace Layène',
      defaultDescription:
        'Calculez votre Zakat selon le rite malékite et les repères de la communauté layène : Zakat al-Mal (2,5 %) et Mouroum Koor (Zakat al-Fitr).',
      defaultImage: '/images/bg-piliers-mosquee.jpg',
      defaultImageAlt: 'Architecture de mosquée layène — Guide et calcul de la Zakat',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      path: '/jy-serai',
      group: 'principal',
      label: 'Affiche Appel 2027 (« J’y serai ! »)',
      defaultTitle: 'Affiche « J’y serai ! » Appel 2027 — Espace Layène',
      defaultDescription:
        'Créez gratuitement votre affiche officielle du 148ᵉ anniversaire de l’Appel (09–10 janvier 2027 à Cambérène, Ngor et Yoff).',
      defaultImage: '/images/affiche-appel-2027.jpg',
      defaultImageAlt: 'Affiche officielle du 148ᵉ anniversaire de l’Appel — Espace Layène',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      path: '/contact',
      group: 'principal',
      label: 'Contact',
      defaultTitle: 'Contact — Espace Layène',
      defaultDescription:
        'Contactez la rédaction d’Espace Layène par formulaire direct, téléphone ou WhatsApp (+221 77 863 32 41) pour toute question ou contribution.',
      defaultImage: '/images/bg-horaires-mosquee.jpg',
      defaultImageAlt: 'Mosquée layène à Yoff — Contacter Espace Layène',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ]

  const actualiteRoutes: SeoRouteCatalogEntry[] = [
    {
      path: '/actualite',
      group: 'actualite',
      label: 'Actualité (liste)',
      defaultTitle: 'Actualités de la communauté layène — Espace Layène',
      defaultDescription:
        'Actualités, communiqués officiels, préparatifs de l’Appel, Gamou, Niane et activités de la Fédération publiés par Espace Layène.',
      defaultImage: '/images/bg-event-appel.jpg',
      defaultImageAlt: 'Rassemblement communautaire layène — Actualités',
      changeFrequency: 'daily',
      priority: 0.95,
    },
    ...ACTUALITE_RUBRICS.map((rubric) => ({
      path: rubric.href,
      group: 'actualite' as const,
      label: `Actualité · ${rubric.label.FR}`,
      defaultTitle: clampText(`${rubric.label.FR} — Actualité layène | Espace Layène`, 65),
      defaultDescription: clampText(rubric.seoDescription.FR, 160),
      defaultImage: rubric.heroImage,
      defaultImageAlt: `${rubric.title.FR} — Espace Layène`,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ]

  const mahdiRoutes: SeoRouteCatalogEntry[] = MAHDI_PAGES.map((page) => ({
    path: page.href,
    group: 'le-mahdi',
    label: page.slug === '' ? 'Le Mahdi (PSL) · Vue d’ensemble' : `Le Mahdi · ${page.content.FR.title}`,
    defaultTitle: clampText(
      page.slug === ''
        ? 'Le Mahdi (PSL) : dossier doctrinal — Espace Layène'
        : `${page.content.FR.title} — Le Mahdi (PSL) | Espace Layène`,
      65,
    ),
    defaultDescription: clampText(page.content.FR.seoDescription, 160),
    defaultImage: page.heroImage,
    defaultImageAlt: `${page.content.FR.title} — Espace Layène`,
    changeFrequency: 'monthly',
    priority: page.slug === '' ? 0.95 : 0.8,
  }))

  const biblioUi = BIBLIO_UI_COPY.FR
  const biblioRoutes: SeoRouteCatalogEntry[] = [
    {
      path: '/bibliotheque',
      group: 'bibliotheque',
      label: 'Bibliothèque · Vue d’ensemble',
      defaultTitle: 'Bibliothèque numérique layène — Espace Layène',
      defaultDescription: clampText(biblioUi.overviewLead, 160),
      defaultImage: '/images/bibliotheque-espace-layene.jpg',
      defaultImageAlt: 'Fidèle layène en prière — Bibliothèque numérique Espace Layène',
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    ...BIBLIO_SECTIONS.map((section) => {
      const overridesBySlug: Record<string, { title: string; desc: string }> = {
        'sermon-du-mahdi': {
          title: 'Sermons de Seydina Limamou Lahi (PSL) — Bibliothèque',
          desc: clampText(section.lead.FR, 158),
        },
        'sermon-du-messie': {
          title: 'Sermons de Seydina Issa Rohou Lahi (PSL) — Bibliothèque',
          desc: clampText(section.lead.FR, 158),
        },
        enseignements: {
          title: 'Enseignements pratiques : ablutions, prière & wird',
          desc: 'Guide pratique illustré des ablutions, de la prière, des sourates, du Tassab, du Xunuut et du Wird Layène selon la tradition.',
        },
        livres: {
          title: 'Livres et ouvrages de référence layènes — Bibliothèque',
          desc: 'Catalogue des ouvrages de référence sur la communauté layène, dont des éditions PDF consultables et téléchargeables.',
        },
      }
      const custom = overridesBySlug[section.slug]
      return {
        path: section.href,
        group: 'bibliotheque' as const,
        label: `Bibliothèque · ${section.title.FR}`,
        defaultTitle: clampText(custom?.title ?? `${section.title.FR} — Bibliothèque | Espace Layène`, 65),
        defaultDescription: clampText(custom?.desc ?? section.lead.FR, 160),
        defaultImage: section.heroImage,
        defaultImageAlt: `${section.title.FR} — Bibliothèque Espace Layène`,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      }
    }),
  ]

  const poesieUi = POESIES_UI_COPY.FR
  const poesieRoutes: SeoRouteCatalogEntry[] = [
    {
      path: '/poesies',
      group: 'poesies',
      label: 'Poésies · Vue d’ensemble',
      defaultTitle: 'Poésies, khassaïdes et diwanes layènes — Espace Layène',
      defaultDescription: clampText(poesieUi.overviewLead, 160),
      defaultImage: '/images/bg-event-appel.jpg',
      defaultImageAlt: 'Poésies et diwanes de la communauté layène — Espace Layène',
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      path: '/poesies/diwanes-poetes',
      group: 'poesies',
      label: 'Diwanes des poètes layènes',
      defaultTitle: 'Diwanes des poètes layènes — Espace Layène',
      defaultDescription: clampText(poesieUi.diwanesLead, 160),
      defaultImage: '/images/bg-event-appel.jpg',
      defaultImageAlt: 'Anthologie des diwanes des poètes layènes',
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    ...LAYENE_POETS.map((poet) => ({
      path: poet.href,
      group: 'poesies' as const,
      label: `Poète · ${poet.displayName}`,
      defaultTitle: clampText(`${poet.displayName} — Poésies & diwanes | Espace Layène`, 65),
      defaultDescription: clampText(poet.shortSummary.FR, 160),
      defaultImage: poet.heroImage,
      defaultImageAlt: `Portrait de ${poet.displayName} — Poésies layènes`,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ]

  const lieuxUi = LIEUX_UI_COPY.FR
  const lieuxRoutes: SeoRouteCatalogEntry[] = [
    {
      path: '/lieux-personnages',
      group: 'lieux-personnages',
      label: 'Lieux & Personnages · Vue d’ensemble',
      defaultTitle: 'Lieux saints et personnages layènes — Espace Layène',
      defaultDescription: clampText(lieuxUi.overviewLead, 160),
      defaultImage: '/images/lieux/lieu-diamalaye-yoff.jpg',
      defaultImageAlt: 'Mausolée de Diamalaye à Yoff — Lieux & Personnages layènes',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...LIEUX_SECTIONS.map((section) => ({
      path: section.href,
      group: 'lieux-personnages' as const,
      label: `Lieux & Personnages · ${section.title.FR}`,
      defaultTitle: clampText(`${section.title.FR} — Histoire layène | Espace Layène`, 65),
      defaultDescription: clampText(section.lead.FR, 160),
      defaultImage: section.heroImage,
      defaultImageAlt: `${section.title.FR} — Lieux & Personnages layènes`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
  ]

  return [
    ...coreRoutes,
    ...actualiteRoutes,
    ...mahdiRoutes,
    ...biblioRoutes,
    ...poesieRoutes,
    ...lieuxRoutes,
  ]
}

export function getPublicSeoCatalogEntry(path: string): SeoRouteCatalogEntry | undefined {
  return getPublicSeoCatalog().find((entry) => entry.path === path)
}
