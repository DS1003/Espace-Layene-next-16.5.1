import { createContactMessage, validateContactInput } from '@/lib/contact-messages'
import {
  checkRateLimit,
  getClientIpHash,
  jsonNoStore,
  readJsonBodyWithLimit,
  verifySameOrigin,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

const CONTACT_WINDOW_SECONDS = 10 * 60 // 10 minutes
const CONTACT_MAX_SUBMISSIONS = 5
const MAX_CONTACT_BODY_BYTES = 16 * 1024 // 16 KB

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return jsonNoStore({ error: 'Origine de requête non autorisée.' }, { status: 403 })
  }

  const ipHash = getClientIpHash(request)
  const rateDecision = await checkRateLimit({
    scope: 'contact_submit',
    keyHash: ipHash,
    maxHits: CONTACT_MAX_SUBMISSIONS,
    windowSeconds: CONTACT_WINDOW_SECONDS,
    blockSeconds: CONTACT_WINDOW_SECONDS,
    increment: true,
  })

  if (!rateDecision.allowed) {
    return jsonNoStore(
      {
        error:
          'Trop de messages envoyés récemment. Veuillez réessayer dans quelques minutes.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rateDecision.retryAfterSeconds) },
      },
    )
  }

  const parsed = await readJsonBodyWithLimit(request, MAX_CONTACT_BODY_BYTES)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  try {
    const { data, honeypot, error } = validateContactInput(parsed.data)

    // Silently accept honeypot bot submissions without writing to DB
    if (honeypot) {
      return jsonNoStore({ ok: true }, { status: 201 })
    }

    if (error || !data) {
      return jsonNoStore({ error: error || 'Données invalides.' }, { status: 400 })
    }

    const created = await createContactMessage(data)
    return jsonNoStore(
      { ok: true, id: created.id, createdAt: created.createdAt },
      { status: 201 },
    )
  } catch (err) {
    console.error('[POST /api/contact]', err)
    return jsonNoStore(
      {
        error:
          'Impossible d’enregistrer votre message pour le moment. Veuillez réessayer.',
      },
      { status: 500 },
    )
  }
}
