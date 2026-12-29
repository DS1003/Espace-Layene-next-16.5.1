import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import { listContactMessages } from '@/lib/contact-messages'
import { CONTACT_STATUSES, type ContactMessageStatus } from '@/lib/contact-types'
import { jsonNoStore } from '@/lib/security'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const guard = await requireAdminApiAccess(request, 'messages:manage')
  if (!guard.ok) return guard.response

  try {
    const { searchParams } = new URL(request.url)
    const statusRaw = searchParams.get('status')
    const search = searchParams.get('search')?.slice(0, 120) || undefined
    const status: ContactMessageStatus | undefined =
      statusRaw && (CONTACT_STATUSES as readonly string[]).includes(statusRaw)
        ? (statusRaw as ContactMessageStatus)
        : undefined

    const { messages, counts } = await listContactMessages({ status, search })
    return jsonNoStore({ messages, counts })
  } catch (err) {
    console.error('[GET /api/admin/messages]', err)
    return jsonNoStore(
      { error: 'Impossible de charger les messages.' },
      { status: 500 },
    )
  }
}
