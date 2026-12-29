import type { Metadata } from 'next'
import { ActualiteListPage } from '@/components/actualite-page'
import { listPublishedArticles } from '@/lib/articles'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Actualité — Espace Layène',
  description:
    'Suivez les actualités, communiqués, préparatifs de l’Appel et articles éditoriaux de la communauté layène sur Espace Layène.',
  openGraph: {
    title: 'Actualité — Espace Layène',
    description:
      'Actualités, communiqués, rendez-vous de l’Appel et chroniques de la communauté layène.',
    images: ['/images/bg-event-appel.jpg'],
  },
}

export default async function ActualiteRoute() {
  let articles: Awaited<ReturnType<typeof listPublishedArticles>> = []
  try {
    articles = await listPublishedArticles({ limit: 50 })
  } catch (err) {
    console.error('[ActualiteRoute] Failed to load published articles:', err)
  }

  return <ActualiteListPage initialArticles={articles} />
}
