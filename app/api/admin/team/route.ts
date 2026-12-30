import { revalidatePath } from 'next/cache'
import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import { isCloudinaryConfigured } from '@/lib/cloudinary'
import { jsonNoStore, logAdminAudit, readJsonBodyWithLimit } from '@/lib/security'
import {
  createTeamMember,
  listAdminTeamMembers,
  validateTeamMemberInput,
} from '@/lib/team-db'

export const dynamic = 'force-dynamic'

const MAX_TEAM_BODY_BYTES = 32 * 1024 // 32 KB max JSON payload

export async function GET(request: Request) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  try {
    const members = await listAdminTeamMembers()
    return jsonNoStore({
      members,
      count: members.length,
      cloudinaryConfigured: isCloudinaryConfigured(),
    })
  } catch (err) {
    console.error('[GET /api/admin/team]', err)
    return jsonNoStore(
      { error: 'Impossible de charger les membres de l’équipe.' },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  const parsed = await readJsonBodyWithLimit(request, MAX_TEAM_BODY_BYTES)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  try {
    const { data, error } = validateTeamMemberInput(parsed.data)
    if (error || !data) {
      return jsonNoStore({ error: error || 'Données invalides.' }, { status: 400 })
    }

    const member = await createTeamMember(data)
    revalidatePath('/')
    revalidatePath('/a-propos')

    await logAdminAudit({
      action: 'team.create',
      resourceType: 'team_member',
      resourceId: member.id,
      ipHash: guard.ipHash,
      meta: { slug: member.slug, type: member.memberType, hasPhoto: Boolean(member.photoUrl) },
    })

    return jsonNoStore({ member }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/admin/team]', err)
    return jsonNoStore(
      { error: 'Impossible d’ajouter ce membre.' },
      { status: 500 },
    )
  }
}
