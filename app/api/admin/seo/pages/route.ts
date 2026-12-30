import { revalidatePath } from 'next/cache'
import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import {
  deleteSeoPageOverride,
  upsertSeoPageOverride,
  validateSeoOverrideInput,
} from '@/lib/seo/settings-db'
import { isValidSeoPath, normalizeSeoPath } from '@/lib/seo/types'
import { jsonNoStore, logAdminAudit, readJsonBodyWithLimit } from '@/lib/security'

export const dynamic = 'force-dynamic'

export async function PUT(request: Request) {
  const guard = await requireAdminApiAccess(request, 'admin:settings')
  if (!guard.ok) return guard.response

  const parsed = await readJsonBodyWithLimit(request, 16 * 1024)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  const { data, error } = validateSeoOverrideInput(parsed.data)
  if (error || !data) {
    return jsonNoStore({ error: error || 'Données SEO de page invalides.' }, { status: 400 })
  }

  try {
    const saved = await upsertSeoPageOverride(data)
    revalidatePath(saved.path)
    revalidatePath('/sitemap.xml')

    await logAdminAudit({
      action: 'seo.page_override.upsert',
      resourceType: 'seo_page_override',
      resourceId: saved.path,
      ipHash: guard.ipHash,
      meta: { robotsIndex: saved.robotsIndex },
    })

    return jsonNoStore({ override: saved })
  } catch (err) {
    console.error('[PUT /api/admin/seo/pages]', err)
    return jsonNoStore(
      { error: 'Impossible d’enregistrer le SEO de cette page.' },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request) {
  const guard = await requireAdminApiAccess(request, 'admin:settings')
  if (!guard.ok) return guard.response

  const parsed = await readJsonBodyWithLimit(request, 2048)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  const path = typeof parsed.data.path === 'string' ? normalizeSeoPath(parsed.data.path) : ''
  if (!path || !isValidSeoPath(path)) {
    return jsonNoStore({ error: 'Chemin de page invalide.' }, { status: 400 })
  }

  try {
    const deleted = await deleteSeoPageOverride(path)
    revalidatePath(path)
    revalidatePath('/sitemap.xml')

    await logAdminAudit({
      action: 'seo.page_override.delete',
      resourceType: 'seo_page_override',
      resourceId: path,
      ipHash: guard.ipHash,
      meta: { deleted },
    })

    return jsonNoStore({ deleted, path })
  } catch (err) {
    console.error('[DELETE /api/admin/seo/pages]', err)
    return jsonNoStore(
      { error: 'Impossible de réinitialiser le SEO de cette page.' },
      { status: 500 },
    )
  }
}
