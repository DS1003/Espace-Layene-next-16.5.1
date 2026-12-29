import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ActualiteArticlePage, ActualiteRubricPage } from '@/components/actualite-page'
import { getActualiteRubricBySlug } from '@/lib/actualite-rubrics'
import {
  getPublishedArticleBySlug,
  listPublishedArticles,
  listRelatedPublishedArticles,
} from '@/lib/articles'

export const dynamic = 'force-dynamic'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params

  const rubric = getActualiteRubricBySlug(slug)
  if (rubric) {
    const title = `${rubric.label.FR} — Actualité · Espace Layène`
    return {
      title,
      description: rubric.seoDescription.FR,
      openGraph: {
        title,
        description: rubric.seoDescription.FR,
        images: [rubric.heroImage],
      },
    }
  }

  try {
    const article = await getPublishedArticleBySlug(slug)
    if (!article) return {}
    return {
      title: `${article.titleFr} — Actualité · Espace Layène`,
      description: article.excerptFr,
      openGraph: {
        title: `${article.titleFr} — Espace Layène`,
        description: article.excerptFr,
        type: 'article',
        publishedTime: article.publishedAt ?? undefined,
        authors: [article.author],
        images: [article.coverImage || '/images/bg-event-appel.jpg'],
      },
    }
  } catch {
    return {}
  }
}

export default async function ActualiteDetailRoute({ params }: PageProps) {
  const { slug } = await params

  // 1. Official Actualité sub-rubrics: /actualite/appel, /gamou, /niane, /federation
  const rubric = getActualiteRubricBySlug(slug)
  if (rubric) {
    let articles: Awaited<ReturnType<typeof listPublishedArticles>> = []
    try {
      articles = await listPublishedArticles({ category: rubric.category, limit: 50 })
    } catch (err) {
      console.error(`[ActualiteRubricRoute:${slug}] Failed to load articles:`, err)
    }
    return <ActualiteRubricPage rubric={rubric} articles={articles} />
  }

  // 2. Individual published article: /actualite/<article-slug>
  const article = await getPublishedArticleBySlug(slug)
  if (!article) notFound()

  const related = await listRelatedPublishedArticles(slug, 3)
  return <ActualiteArticlePage article={article} related={related} />
}
