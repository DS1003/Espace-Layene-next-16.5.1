import { revalidatePath } from 'next/cache'
import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import {
  deleteArticle,
  getAdminArticleById,
  updateArticle,
  validateArticleInput,
} from '@/lib/articles'
import {
  jsonNoStore,
  logAdminAudit,
  parsePositiveIntId,
  readJsonBodyWithLimit,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

const MAX_ARTICLE_BODY_BYTES = 256 * 1024 // 256 KB max JSON payload

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdminApiAccess(request, 'articles:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await context.params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  try {
    const article = await getAdminArticleById(id)
    if (!article) {
      return jsonNoStore({ error: 'Article introuvable.' }, { status: 404 })
    }
    return jsonNoStore({ article })
  } catch (err) {
    console.error('[GET /api/admin/articles/[id]]', err)
    return jsonNoStore({ error: 'Erreur serveur.' }, { status: 500 })
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdminApiAccess(request, 'articles:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await context.params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  const parsed = await readJsonBodyWithLimit(request, MAX_ARTICLE_BODY_BYTES)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  try {
    const existing = await getAdminArticleById(id)
    if (!existing) {
      return jsonNoStore({ error: 'Article introuvable.' }, { status: 404 })
    }

    const { data, error } = validateArticleInput(parsed.data)
    if (error || !data) {
      return jsonNoStore({ error: error || 'Données invalides.' }, { status: 400 })
    }

    const updated = await updateArticle(id, data)
    if (!updated) {
      return jsonNoStore({ error: 'Article introuvable.' }, { status: 404 })
    }

    revalidatePath('/')
    revalidatePath('/actualite')
    revalidatePath(`/actualite/${existing.slug}`)
    revalidatePath(`/actualite/${updated.slug}`)
    revalidatePath('/sitemap.xml')

    await logAdminAudit({
      action: 'article.update',
      resourceType: 'article',
      resourceId: updated.id,
      ipHash: guard.ipHash,
      meta: { slug: updated.slug, status: updated.status },
    })

    return jsonNoStore({ article: updated })
  } catch (err) {
    console.error('[PATCH /api/admin/articles/[id]]', err)
    return jsonNoStore({ error: 'Impossible de mettre à jour l’article.' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdminApiAccess(request, 'articles:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await context.params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  try {
    const deleted = await deleteArticle(id)
    if (!deleted) {
      return jsonNoStore({ error: 'Article introuvable.' }, { status: 404 })
    }

    revalidatePath('/')
    revalidatePath('/actualite')
    revalidatePath(`/actualite/${deleted.slug}`)
    revalidatePath('/sitemap.xml')

    await logAdminAudit({
      action: 'article.delete',
      resourceType: 'article',
      resourceId: id,
      ipHash: guard.ipHash,
      meta: { slug: deleted.slug },
    })

    return jsonNoStore({ deleted: true, slug: deleted.slug })
  } catch (err) {
    console.error('[DELETE /api/admin/articles/[id]]', err)
    return jsonNoStore({ error: 'Impossible de supprimer l’article.' }, { status: 500 })
  }
}
