import { NextResponse } from 'next/server'
import { listPublishedArticles } from '@/lib/articles'
import { ARTICLE_CATEGORIES, type ArticleCategory } from '@/lib/articles-types'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const categoryParam = searchParams.get('category')
    const rawLimit = searchParams.get('limit') || '30'
    const rawOffset = searchParams.get('offset') || '0'

    const limitNum = /^\d{1,3}$/.test(rawLimit) ? Number.parseInt(rawLimit, 10) : 30
    const offsetNum = /^\d{1,4}$/.test(rawOffset) ? Number.parseInt(rawOffset, 10) : 0

    const category =
      categoryParam && ARTICLE_CATEGORIES.includes(categoryParam as ArticleCategory)
        ? (categoryParam as ArticleCategory)
        : undefined

    const articles = await listPublishedArticles({
      category,
      limit: Math.min(Math.max(limitNum, 1), 60),
      offset: Math.min(Math.max(offsetNum, 0), 5000),
    })

    return NextResponse.json(
      { articles, count: articles.length },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      },
    )
  } catch (err) {
    console.error('[GET /api/articles]', err)
    return NextResponse.json(
      { error: 'Impossible de charger les articles pour le moment.' },
      { status: 500 },
    )
  }
}
