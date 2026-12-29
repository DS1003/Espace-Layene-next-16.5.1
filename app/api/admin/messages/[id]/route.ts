import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import { deleteContactMessage, updateContactMessage } from '@/lib/contact-messages'
import { CONTACT_STATUSES, type ContactMessageStatus } from '@/lib/contact-types'
import {
  jsonNoStore,
  logAdminAudit,
  parsePositiveIntId,
  readJsonBodyWithLimit,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

type RouteContext = { params: Promise<{ id: string }> }

const MAX_MESSAGE_PATCH_BYTES = 16 * 1024 // 16 KB

export async function PATCH(request: Request, { params }: RouteContext) {
  const guard = await requireAdminApiAccess(request, 'messages:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  const parsed = await readJsonBodyWithLimit<Record<string, unknown>>(
    request,
    MAX_MESSAGE_PATCH_BYTES,
  )
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  try {
    const body = parsed.data
    const patch: { status?: ContactMessageStatus; adminNote?: string | null } = {}

    if (body.status !== undefined) {
      if (
        typeof body.status !== 'string' ||
        !(CONTACT_STATUSES as readonly string[]).includes(body.status)
      ) {
        return jsonNoStore({ error: 'Statut invalide.' }, { status: 400 })
      }
      patch.status = body.status as ContactMessageStatus
    }

    if (body.adminNote !== undefined) {
      if (body.adminNote !== null && typeof body.adminNote !== 'string') {
        return jsonNoStore({ error: 'Format de note interne invalide.' }, { status: 400 })
      }
      if (typeof body.adminNote === 'string' && body.adminNote.length > 2000) {
        return jsonNoStore(
          { error: 'La note interne ne peut pas dépasser 2 000 caractères.' },
          { status: 400 },
        )
      }
      patch.adminNote = typeof body.adminNote === 'string' ? body.adminNote : null
    }

    if (patch.status === undefined && patch.adminNote === undefined) {
      return jsonNoStore({ error: 'Aucune modification fournie.' }, { status: 400 })
    }

    const updated = await updateContactMessage(id, patch)
    if (!updated) {
      return jsonNoStore({ error: 'Message introuvable.' }, { status: 404 })
    }

    await logAdminAudit({
      action: 'message.update',
      resourceType: 'contact_message',
      resourceId: id,
      ipHash: guard.ipHash,
      meta: { status: updated.status, noteUpdated: patch.adminNote !== undefined },
    })

    return jsonNoStore({ message: updated })
  } catch (err) {
    console.error('[PATCH /api/admin/messages/[id]]', err)
    return jsonNoStore(
      { error: 'Impossible de mettre à jour ce message.' },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const guard = await requireAdminApiAccess(request, 'messages:manage')
  if (!guard.ok) return guard.response

  const { id: rawId } = await params
  const id = parsePositiveIntId(rawId)
  if (!id) {
    return jsonNoStore({ error: 'Identifiant invalide.' }, { status: 400 })
  }

  try {
    const deleted = await deleteContactMessage(id)
    if (!deleted) {
      return jsonNoStore({ error: 'Message introuvable.' }, { status: 404 })
    }

    await logAdminAudit({
      action: 'message.delete',
      resourceType: 'contact_message',
      resourceId: id,
      ipHash: guard.ipHash,
    })

    return jsonNoStore({ ok: true })
  } catch (err) {
    console.error('[DELETE /api/admin/messages/[id]]', err)
    return jsonNoStore(
      { error: 'Impossible de supprimer ce message.' },
      { status: 500 },
    )
  }
}
