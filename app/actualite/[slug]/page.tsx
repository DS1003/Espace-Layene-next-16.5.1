import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ActualiteArticlePage, ActualiteRubricPage } from '@/components/actualite-page'
import { JsonLd } from '@/components/json-ld'
import { getActualiteRubricBySlug } from '@/lib/actualite-rubrics'
import {
  getPublishedArticleBySlug,
  listPublishedArticles,
  listRelatedPublishedArticles,
} from '@/lib/articles'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { getSeoSettings } from '@/lib/seo/settings-db'
import {
  buildAppel2027EventJsonLd,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo/structured-data'

export const dynamic = 'force-dynamic'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params

  const rubric = getActualiteRubricBySlug(slug)
  if (rubric) {
    return buildPageMetadata({ path: rubric.href })
  }

  try {
    const article = await getPublishedArticleBySlug(slug)
    if (!article) {
      return {
        title: 'Article introuvable',
        robots: { index: false, follow: false },
      }
    }

    const alternateLocales: string[] = []
    if (article.titleAr?.trim() && article.contentAr?.trim()) {
      alternateLocales.push('ar_SN')
    }
    if (article.titleWo?.trim() && article.contentWo?.trim()) {
      alternateLocales.push('wo_SN')
    }

    return buildPageMetadata({
      path: `/actualite/${article.slug}`,
      title: article.seoTitle?.trim() || `${article.titleFr} — Espace Layène`,
      description: article.seoDescription?.trim() || article.excerptFr,
      image: article.seoOgImage?.trim() || article.coverImage || '/images/bg-event-appel.jpg',
      imageAlt: article.seoImageAlt?.trim() || article.titleFr,
      canonicalUrl: article.seoCanonicalUrl,
      type: 'article',
      publishedTime: article.publishedAt ?? article.createdAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      alternateLocales,
    })
  } catch {
    return {}
  }
}

export default async function ActualiteDetailRoute({ params }: PageProps) {
  const { slug } = await params
  const settings = await getSeoSettings()

  // 1. Official Actualité sub-rubrics: /actualite/appel, /gamou, /niane, /federation
  const rubric = getActualiteRubricBySlug(slug)
  if (rubric) {
    const articles = await listPublishedArticles({ category: rubric.category, limit: 50 }).catch(
      (err) => {
        console.error(`[ActualiteRubricRoute:${slug}] Failed to load articles:`, err)
        return []
      },
    )

    const jsonLd: Array<Record<string, unknown>> = [
      buildWebPageJsonLd({
        settings,
        path: rubric.href,
        name: rubric.title.FR,
        description: rubric.seoDescription.FR,
        pageType: 'CollectionPage',
      }),
      buildBreadcrumbJsonLd(settings.siteUrl, [
        { name: 'Accueil', path: '/' },
        { name: 'Actualité', path: '/actualite' },
        { name: rubric.label.FR, path: rubric.href },
      ]),
    ]
    if (rubric.slug === 'appel') {
      jsonLd.push(buildAppel2027EventJsonLd({ settings, path: rubric.href }))
    }

    return (
      <>
        <JsonLd data={jsonLd} />
        <ActualiteRubricPage rubric={rubric} articles={articles} />
      </>
    )
  }

  // 2. Individual published article: /actualite/<article-slug>
  const article = await getPublishedArticleBySlug(slug)
  if (!article) notFound()

  const related = await listRelatedPublishedArticles(slug, 3)
  const rubricForBreadcrumb = getActualiteRubricBySlug(article.category)
  const breadcrumbs = [
    { name: 'Accueil', path: '/' },
    { name: 'Actualité', path: '/actualite' },
    ...(rubricForBreadcrumb
      ? [{ name: rubricForBreadcrumb.label.FR, path: rubricForBreadcrumb.href }]
      : []),
    { name: article.titleFr, path: `/actualite/${article.slug}` },
  ]

  return (
    <>
      <JsonLd
        data={[
          buildArticleJsonLd({ settings, article }),
          buildBreadcrumbJsonLd(settings.siteUrl, breadcrumbs),
        ]}
      />
      <ActualiteArticlePage article={article} related={related} />
    </>
  )
}
