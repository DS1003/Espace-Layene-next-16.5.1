import { revalidatePath } from 'next/cache'
import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import { deleteTeamPhotoFromCloudinary } from '@/lib/cloudinary'
import {
  jsonNoStore,
  logAdminAudit,
  parsePositiveIntId,
  readJsonBodyWithLimit,
} from '@/lib/security'
import {
  deleteTeamMember,
  getAdminTeamMemberById,
  updateTeamMember,
  validateTeamMemberInput,
} from '@/lib/team-db'

export const dynamic = 'force-dynamic'

const MAX_TEAM_BODY_BYTES = 32 * 1024 // 32 KB max JSON payload

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await context.params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  try {
    const member = await getAdminTeamMemberById(id)
    if (!member) {
      return jsonNoStore({ error: 'Membre introuvable.' }, { status: 404 })
    }
    return jsonNoStore({ member })
  } catch (err) {
    console.error('[GET /api/admin/team/[id]]', err)
    return jsonNoStore({ error: 'Erreur serveur.' }, { status: 500 })
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await context.params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  const parsed = await readJsonBodyWithLimit(request, MAX_TEAM_BODY_BYTES)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  try {
    const existing = await getAdminTeamMemberById(id)
    if (!existing) {
      return jsonNoStore({ error: 'Membre introuvable.' }, { status: 404 })
    }

    const { data, error } = validateTeamMemberInput(parsed.data)
    if (error || !data) {
      return jsonNoStore({ error: error || 'Données invalides.' }, { status: 400 })
    }

    const updated = await updateTeamMember(id, data)
    if (!updated) {
      return jsonNoStore({ error: 'Membre introuvable.' }, { status: 404 })
    }

    // Best-effort cleanup of replaced or cleared Cloudinary photo
    if (
      existing.photoPublicId &&
      existing.photoPublicId !== updated.photoPublicId
    ) {
      await deleteTeamPhotoFromCloudinary(existing.photoPublicId)
    }

    revalidatePath('/')
    revalidatePath('/a-propos')

    await logAdminAudit({
      action: 'team.update',
      resourceType: 'team_member',
      resourceId: updated.id,
      ipHash: guard.ipHash,
      meta: {
        slug: updated.slug,
        type: updated.memberType,
        isActive: updated.isActive,
        hasPhoto: Boolean(updated.photoUrl),
      },
    })

    return jsonNoStore({ member: updated })
  } catch (err) {
    console.error('[PATCH /api/admin/team/[id]]', err)
    return jsonNoStore(
      { error: 'Impossible de mettre à jour ce membre.' },
      { status: 500 },
    )
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await context.params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  try {
    const deleted = await deleteTeamMember(id)
    if (!deleted) {
      return jsonNoStore({ error: 'Membre introuvable.' }, { status: 404 })
    }

    if (deleted.photoPublicId) {
      await deleteTeamPhotoFromCloudinary(deleted.photoPublicId)
    }

    revalidatePath('/')
    revalidatePath('/a-propos')

    await logAdminAudit({
      action: 'team.delete',
      resourceType: 'team_member',
      resourceId: id,
      ipHash: guard.ipHash,
      meta: { slug: deleted.slug },
    })

    return jsonNoStore({ deleted: true, slug: deleted.slug })
  } catch (err) {
    console.error('[DELETE /api/admin/team/[id]]', err)
    return jsonNoStore(
      { error: 'Impossible de supprimer ce membre.' },
      { status: 500 },
    )
  }
}
