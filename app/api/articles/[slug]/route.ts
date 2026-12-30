import { NextResponse } from 'next/server'
import { getPublishedArticleBySlug } from '@/lib/articles'
import { parseSafeSlug } from '@/lib/security'

export const dynamic = 'force-dynamic'

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug: rawSlug } = await context.params
    const slug = parseSafeSlug(rawSlug)
    if (!slug) {
      return NextResponse.json({ error: 'Identifiant d’article invalide.' }, { status: 400 })
    }

    const article = await getPublishedArticleBySlug(slug)
    if (!article) {
      return NextResponse.json(
        { error: 'Article introuvable.' },
        {
          status: 404,
          headers: {
            'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
          },
        },
      )
    }
    return NextResponse.json(
      { article },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      },
    )
  } catch (err) {
    console.error('[GET /api/articles/[slug]]', err)
    return NextResponse.json(
      { error: 'Impossible de charger cet article.' },
      { status: 500 },
    )
  }
}
