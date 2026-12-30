import { revalidatePath } from 'next/cache'
import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import { createArticle, listAdminArticles, validateArticleInput } from '@/lib/articles'
import type { ArticleStatus } from '@/lib/articles-types'
import { jsonNoStore, logAdminAudit, readJsonBodyWithLimit } from '@/lib/security'

export const dynamic = 'force-dynamic'

const MAX_ARTICLE_BODY_BYTES = 256 * 1024 // 256 KB max JSON payload

export async function GET(request: Request) {
  const guard = await requireAdminApiAccess(request, 'articles:manage')
  if (!guard.ok) return guard.response

  try {
    const { searchParams } = new URL(request.url)
    const statusRaw = searchParams.get('status')
    const search = searchParams.get('search')?.slice(0, 120) || undefined
    const status: ArticleStatus | undefined =
      statusRaw === 'draft' || statusRaw === 'published' ? statusRaw : undefined

    const articles = await listAdminArticles({ status, search })
    return jsonNoStore({ articles, count: articles.length })
  } catch (err) {
    console.error('[GET /api/admin/articles]', err)
    return jsonNoStore(
      { error: 'Impossible de charger les articles.' },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminApiAccess(request, 'articles:manage')
  if (!guard.ok) return guard.response

  const parsed = await readJsonBodyWithLimit(request, MAX_ARTICLE_BODY_BYTES)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  try {
    const { data, error } = validateArticleInput(parsed.data)
    if (error || !data) {
      return jsonNoStore({ error: error || 'Données invalides.' }, { status: 400 })
    }

    const article = await createArticle(data)
    revalidatePath('/')
    revalidatePath('/actualite')
    revalidatePath(`/actualite/${article.slug}`)
    revalidatePath('/sitemap.xml')

    await logAdminAudit({
      action: 'article.create',
      resourceType: 'article',
      resourceId: article.id,
      ipHash: guard.ipHash,
      meta: { slug: article.slug, status: article.status },
    })

    return jsonNoStore({ article }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/admin/articles]', err)
    return jsonNoStore(
      { error: 'Impossible de créer l’article.' },
      { status: 500 },
    )
  }
}
