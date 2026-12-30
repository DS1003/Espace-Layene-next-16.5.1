import crypto from 'node:crypto'

export const MAX_TEAM_PHOTO_BYTES = 5 * 1024 * 1024 // 5 MB

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
] as const

export type AllowedImageMime = (typeof ALLOWED_IMAGE_MIME_TYPES)[number]

type CloudinaryConfig = {
  cloudName: string
  apiKey: string
  apiSecret: string
  folder: string
}

const SAFE_CLOUD_NAME_RE = /^[a-z0-9][a-z0-9_-]{1,62}$/i
const SAFE_FOLDER_RE = /^[a-z0-9_-]+(?:\/[a-z0-9_-]+)*$/i

export function getCloudinaryConfig(): CloudinaryConfig | null {
  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME?.trim() ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() ||
    ''
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() || ''
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() || ''
  const rawFolder = process.env.CLOUDINARY_UPLOAD_FOLDER?.trim() || 'espace-layene/team'
  const cleanFolder = rawFolder.replace(/^\/+|\/+$/g, '')

  if (!cloudName || !apiKey || !apiSecret) return null
  if (!SAFE_CLOUD_NAME_RE.test(cloudName)) return null
  if (!SAFE_FOLDER_RE.test(cleanFolder)) return null

  return { cloudName, apiKey, apiSecret, folder: cleanFolder }
}

export function isCloudinaryConfigured(): boolean {
  return getCloudinaryConfig() !== null
}

/**
 * Verifies real image magic bytes (never trusts client MIME or file extension).
 * Explicitly rejects SVG, HTML, scripts, PDFs, GIFs, or arbitrary binaries.
 */
export function detectImageMimeFromBytes(buffer: Buffer): AllowedImageMime | null {
  if (buffer.byteLength < 12) return null

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg'
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'image/png'
  }

  // WEBP: "RIFF" .... "WEBP"
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp'
  }

  // AVIF: offset 4..8 == "ftyp" and brand in {avif, avis, mif1, msf1}
  if (buffer.subarray(4, 8).toString('ascii') === 'ftyp') {
    const brand = buffer.subarray(8, 12).toString('ascii')
    if (brand === 'avif' || brand === 'avis' || brand === 'mif1' || brand === 'msf1') {
      return 'image/avif'
    }
  }

  return null
}

/**
 * Signs Cloudinary REST API parameters strictly server-side using SHA-1
 * (standard Cloudinary signed upload API). Never exposes CLOUDINARY_API_SECRET.
 */
function signCloudinaryParams(params: Record<string, string>, apiSecret: string): string {
  const payload = Object.keys(params)
    .filter((k) => params[k] !== '')
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&')

  return crypto
    .createHash('sha1')
    .update(`${payload}${apiSecret}`)
    .digest('hex')
}

export function isOwnedCloudinaryPublicId(publicId: string | null | undefined): boolean {
  if (!publicId) return false
  const config = getCloudinaryConfig()
  if (!config) return false
  const prefix = `${config.folder}/`
  if (!publicId.startsWith(prefix)) return false
  const leaf = publicId.slice(prefix.length)
  return /^[a-zA-Z0-9_-]{6,120}$/.test(leaf)
}

export function isTrustedCloudinaryUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return false
    if (parsed.hostname !== 'res.cloudinary.com') return false
    if (parsed.username || parsed.password) return false
    const config = getCloudinaryConfig()
    if (config && !parsed.pathname.startsWith(`/${config.cloudName}/image/upload/`)) {
      return false
    }
    return true
  } catch {
    return false
  }
}

export type CloudinaryUploadResult = {
  url: string
  publicId: string
  width: number
  height: number
  format: string
  bytes: number
}

/**
 * Uploads a validated image Buffer directly to Cloudinary using signed server-side credentials.
 * No Cloudinary widget or unsigned client preset is used.
 */
export async function uploadTeamPhotoToCloudinary(
  buffer: Buffer,
  detectedMime: AllowedImageMime,
): Promise<CloudinaryUploadResult> {
  const config = getCloudinaryConfig()
  if (!config) {
    throw new Error('CLOUDINARY_NOT_CONFIGURED')
  }

  const timestamp = String(Math.floor(Date.now() / 1000))
  const uniqueId = `member-${crypto.randomUUID()}`
  const transformation = 'c_limit,w_1200,h_1500,q_auto,f_auto'
  const allowedFormats = 'jpg,jpeg,png,webp,avif'

  const signableParams: Record<string, string> = {
    allowed_formats: allowedFormats,
    folder: config.folder,
    overwrite: 'false',
    public_id: uniqueId,
    timestamp,
    transformation,
  }
  const signature = signCloudinaryParams(signableParams, config.apiSecret)

  const form = new FormData()
  const ext =
    detectedMime === 'image/png'
      ? 'png'
      : detectedMime === 'image/webp'
        ? 'webp'
        : detectedMime === 'image/avif'
          ? 'avif'
          : 'jpg'
  const blob = new Blob([new Uint8Array(buffer)], { type: detectedMime })
  form.append('file', blob, `${uniqueId}.${ext}`)
  form.append('api_key', config.apiKey)
  form.append('timestamp', timestamp)
  form.append('folder', config.folder)
  form.append('public_id', uniqueId)
  form.append('overwrite', 'false')
  form.append('allowed_formats', allowedFormats)
  form.append('transformation', transformation)
  form.append('signature', signature)

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`
  const response = await fetch(endpoint, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(25_000),
  })

  const rawJson = (await response.json().catch(() => null)) as {
    secure_url?: string
    public_id?: string
    width?: number
    height?: number
    format?: string
    bytes?: number
    error?: { message?: string }
  } | null

  if (!response.ok || !rawJson?.secure_url || !rawJson?.public_id) {
    console.error('[cloudinary:upload] failed:', response.status, rawJson?.error?.message)
    throw new Error('CLOUDINARY_UPLOAD_FAILED')
  }

  if (!isTrustedCloudinaryUrl(rawJson.secure_url)) {
    throw new Error('CLOUDINARY_UNTRUSTED_URL')
  }

  return {
    url: rawJson.secure_url,
    publicId: rawJson.public_id,
    width: Number(rawJson.width) || 0,
    height: Number(rawJson.height) || 0,
    format: String(rawJson.format || ext).slice(0, 12),
    bytes: Number(rawJson.bytes) || buffer.byteLength,
  }
}

/**
 * Deletes an asset inside the configured Cloudinary team folder (best-effort cleanup).
 * Refuses to touch any public_id outside `config.folder`.
 */
export async function deleteTeamPhotoFromCloudinary(publicId: string | null | undefined): Promise<boolean> {
  if (!isOwnedCloudinaryPublicId(publicId) || !publicId) return false
  const config = getCloudinaryConfig()
  if (!config) return false

  try {
    const timestamp = String(Math.floor(Date.now() / 1000))
    const signableParams: Record<string, string> = {
      invalidate: 'true',
      public_id: publicId,
      timestamp,
    }
    const signature = signCloudinaryParams(signableParams, config.apiSecret)

    const form = new FormData()
    form.append('public_id', publicId)
    form.append('api_key', config.apiKey)
    form.append('timestamp', timestamp)
    form.append('invalidate', 'true')
    form.append('signature', signature)

    const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/destroy`
    const response = await fetch(endpoint, {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(12_000),
    })

    if (!response.ok) return false
    const json = (await response.json().catch(() => null)) as { result?: string } | null
    return json?.result === 'ok' || json?.result === 'not found'
  } catch (err) {
    console.error('[cloudinary:destroy] failed:', err)
    return false
  }
}
