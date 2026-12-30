import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import {
  ALLOWED_IMAGE_MIME_TYPES,
  deleteTeamPhotoFromCloudinary,
  detectImageMimeFromBytes,
  isCloudinaryConfigured,
  isOwnedCloudinaryPublicId,
  MAX_TEAM_PHOTO_BYTES,
  uploadTeamPhotoToCloudinary,
} from '@/lib/cloudinary'
import {
  checkRateLimit,
  jsonNoStore,
  logAdminAudit,
  readJsonBodyWithLimit,
} from '@/lib/security'

export const dynamic = 'force-dynamic'

const MAX_MULTIPART_BYTES = MAX_TEAM_PHOTO_BYTES + 256 * 1024

export async function POST(request: Request) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  if (!isCloudinaryConfigured()) {
    return jsonNoStore(
      {
        error:
          'Cloudinary n’est pas encore configuré (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).',
      },
      { status: 503 },
    )
  }

  const rate = await checkRateLimit({
    scope: 'admin_team_upload',
    keyHash: guard.ipHash,
    maxHits: 20,
    windowSeconds: 900,
    blockSeconds: 900,
  })
  if (!rate.allowed) {
    return jsonNoStore(
      { error: 'Trop de téléversements. Veuillez réessayer dans quelques minutes.' },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      },
    )
  }

  const contentType = request.headers.get('content-type')?.toLowerCase() ?? ''
  if (!contentType.includes('multipart/form-data')) {
    return jsonNoStore(
      { error: 'Format invalide (multipart/form-data requis).' },
      { status: 415 },
    )
  }

  const declaredLen = Number(request.headers.get('content-length') ?? '0')
  if (Number.isFinite(declaredLen) && declaredLen > MAX_MULTIPART_BYTES) {
    return jsonNoStore(
      { error: 'Fichier trop volumineux (maximum 5 Mo).' },
      { status: 413 },
    )
  }

  try {
    const formData = await request.formData()
    const entry = formData.get('file')
    if (!(entry instanceof File)) {
      return jsonNoStore({ error: 'Aucun fichier image reçu.' }, { status: 400 })
    }

    if (entry.size <= 0) {
      return jsonNoStore({ error: 'Le fichier sélectionné est vide.' }, { status: 400 })
    }

    if (entry.size > MAX_TEAM_PHOTO_BYTES) {
      return jsonNoStore(
        { error: 'La photo ne doit pas dépasser 5 Mo.' },
        { status: 413 },
      )
    }

    if (
      entry.type &&
      !(ALLOWED_IMAGE_MIME_TYPES as readonly string[]).includes(entry.type)
    ) {
      return jsonNoStore(
        { error: 'Format non autorisé. Utilisez JPG, PNG, WebP ou AVIF.' },
        { status: 415 },
      )
    }

    const arrayBuffer = await entry.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const detectedMime = detectImageMimeFromBytes(buffer)

    if (!detectedMime) {
      return jsonNoStore(
        {
          error:
            'Fichier image invalide ou non reconnu. Seuls les vrais fichiers JPG, PNG, WebP et AVIF sont acceptés (SVG interdit).',
        },
        { status: 415 },
      )
    }

    const uploaded = await uploadTeamPhotoToCloudinary(buffer, detectedMime)

    await logAdminAudit({
      action: 'team.photo_upload',
      resourceType: 'cloudinary_image',
      resourceId: uploaded.publicId,
      ipHash: guard.ipHash,
      meta: {
        format: uploaded.format,
        bytes: uploaded.bytes,
        width: uploaded.width,
        height: uploaded.height,
      },
    })

    return jsonNoStore(uploaded, { status: 201 })
  } catch (err) {
    const msg = err instanceof Error ? err.message : ''
    if (msg === 'CLOUDINARY_NOT_CONFIGURED') {
      return jsonNoStore(
        { error: 'Cloudinary n’est pas configuré côté serveur.' },
        { status: 503 },
      )
    }
    if (msg === 'CLOUDINARY_UNTRUSTED_URL') {
      return jsonNoStore(
        { error: 'Réponse Cloudinary invalide.' },
        { status: 502 },
      )
    }
    console.error('[POST /api/admin/team/upload]', err)
    return jsonNoStore(
      { error: 'Échec de l’envoi vers Cloudinary. Vérifiez la configuration et réessayez.' },
      { status: 502 },
    )
  }
}

export async function DELETE(request: Request) {
  const guard = await requireAdminApiAccess(request, 'content:manage')
  if (!guard.ok) return guard.response

  const parsed = await readJsonBodyWithLimit(request, 2048)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  const publicId =
    typeof parsed.data.publicId === 'string' ? parsed.data.publicId.trim() : ''

  if (!isOwnedCloudinaryPublicId(publicId)) {
    return jsonNoStore(
      { error: 'Identifiant Cloudinary non autorisé.' },
      { status: 400 },
    )
  }

  const deleted = await deleteTeamPhotoFromCloudinary(publicId)
  await logAdminAudit({
    action: 'team.photo_cleanup',
    resourceType: 'cloudinary_image',
    resourceId: publicId,
    ipHash: guard.ipHash,
    meta: { deleted },
  })
  return jsonNoStore({ deleted })
}
