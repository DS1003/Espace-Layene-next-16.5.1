import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import { getDbPool, isDatabaseConfigured } from '@/lib/db'

export const NO_STORE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
}

export function jsonNoStore(data: unknown, init?: ResponseInit): NextResponse {
  const headers = new Headers(init?.headers)
  for (const [key, value] of Object.entries(NO_STORE_HEADERS)) {
    headers.set(key, value)
  }
  return NextResponse.json(data, { ...init, headers })
}

function getHashSalt(): string {
  const secret =
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    'local-dev-salt'
  return crypto.createHash('sha256').update(`el-sec-salt:${secret}`).digest('hex')
}

export function hashSensitiveKey(value: string): string {
  return crypto.createHmac('sha256', getHashSalt()).update(value).digest('hex').slice(0, 40)
}

/**
 * Extracts client IP defensively (preferring platform-injected headers) and
 * returns a keyed HMAC hash so raw IPs are never stored in the database.
 */
export function getClientIpHash(request: Request): string {
  const vercelIp = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()
  const cfIp = request.headers.get('cf-connecting-ip')?.trim()
  const realIp = request.headers.get('x-real-ip')?.trim()
  const forwarded = request.headers.get('x-forwarded-for')
  const firstForwarded = forwarded?.split(',')[0]?.trim()
  const rawIp = vercelIp || cfIp || realIp || firstForwarded || 'direct-client'
  return hashSensitiveKey(rawIp)
}

export function getSafeUserAgent(request: Request): string {
  return (request.headers.get('user-agent') || 'unknown').replace(/[\r\n\0]/g, '').slice(0, 220)
}

/**
 * Defense-in-depth CSRF check for mutating requests:
 * Ensures Origin (or Referer when Origin is omitted) matches the request host
 * or configured NEXT_PUBLIC_SITE_URL.
 */
export function verifySameOrigin(request: Request): boolean {
  const method = request.method.toUpperCase()
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return true

  const origin = request.headers.get('origin')
  const referer = request.headers.get('referer')
  const candidate = origin || referer

  // Non-browser / same-origin server calls without Origin/Referer are checked via cookie/auth.
  // If Origin or Referer IS supplied, it MUST strictly match an allowed origin.
  if (!candidate) return true

  let candidateOrigin: string
  try {
    candidateOrigin = new URL(candidate).origin
  } catch {
    return false
  }

  const allowedOrigins = new Set<string>()
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host')
  if (host) {
    const proto = request.headers.get('x-forwarded-proto') || 'http'
    allowedOrigins.add(`${proto}://${host}`)
    allowedOrigins.add(`https://${host}`)
    allowedOrigins.add(`http://${host}`)
  }

  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (configuredUrl) {
    try {
      allowedOrigins.add(new URL(configuredUrl).origin)
    } catch {
      // ignore invalid env URL
    }
  }

  try {
    allowedOrigins.add(new URL(request.url).origin)
  } catch {
    // ignore
  }

  return allowedOrigins.has(candidateOrigin)
}

export type JsonReadResult<T = Record<string, unknown>> =
  | { ok: true; data: T }
  | { ok: false; status: 400 | 413 | 415; error: string }

/**
 * Reads and parses JSON body while enforcing Content-Type and maximum byte size
 * to mitigate oversized payload DoS attacks.
 */
export async function readJsonBodyWithLimit<T = Record<string, unknown>>(
  request: Request,
  maxBytes: number,
): Promise<JsonReadResult<T>> {
  const contentType = request.headers.get('content-type')?.toLowerCase() ?? ''
  if (!contentType.includes('application/json')) {
    return {
      ok: false,
      status: 415,
      error: 'Type de contenu invalide (application/json requis).',
    }
  }

  const declaredLen = Number(request.headers.get('content-length') ?? '0')
  if (Number.isFinite(declaredLen) && declaredLen > maxBytes) {
    return {
      ok: false,
      status: 413,
      error: 'Corps de requête trop volumineux.',
    }
  }

  try {
    let text = ''
    if (request.body) {
      const reader = request.body.getReader()
      const decoder = new TextDecoder('utf-8', { fatal: false })
      let received = 0
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        received += value.byteLength
        if (received > maxBytes) {
          void reader.cancel().catch(() => {})
          return {
            ok: false,
            status: 413,
            error: 'Corps de requête trop volumineux.',
          }
        }
        text += decoder.decode(value, { stream: true })
      }
      text += decoder.decode()
    } else {
      text = await request.text()
      if (Buffer.byteLength(text, 'utf8') > maxBytes) {
        return {
          ok: false,
          status: 413,
          error: 'Corps de requête trop volumineux.',
        }
      }
    }
    if (!text.trim()) {
      return { ok: false, status: 400, error: 'Corps de requête vide.' }
    }
    const parsed = JSON.parse(text) as T
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, status: 400, error: 'Objet JSON attendu.' }
    }
    return { ok: true, data: parsed }
  } catch {
    return { ok: false, status: 400, error: 'Corps JSON malformé.' }
  }
}

export function parsePositiveIntId(raw: string): number | null {
  if (!/^[1-9]\d{0,14}$/.test(raw)) return null
  const num = Number.parseInt(raw, 10)
  return Number.isSafeInteger(num) && num > 0 ? num : null
}

export function parseSafeSlug(raw: string): string | null {
  const clean = raw.trim().toLowerCase()
  return /^[a-z0-9](?:[a-z0-9-]{0,118}[a-z0-9])?$/.test(clean) ? clean : null
}

/**
 * Escapes PostgreSQL LIKE/ILIKE wildcards (%, _, \) so user search queries
 * cannot trigger unintended wildcard scans. Use with `ESCAPE '\'`.
 */
export function escapeLikePattern(raw: string, maxLength = 120): string {
  return raw
    .trim()
    .slice(0, maxLength)
    .replace(/[\\%_]/g, (ch) => `\\${ch}`)
}

export function hasControlOrNewline(value: string): boolean {
  return /[\r\n\0]/.test(value)
}

export function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim()
}

// ==========================================================================
// PERSISTENT POSTGRES RATE LIMITER (with bounded in-memory fallback)
// ==========================================================================
type MemoryBucket = {
  hits: number
  windowStart: number
  blockedUntil: number
}

const memoryBuckets = new Map<string, MemoryBucket>()

export type RateLimitDecision = {
  allowed: boolean
  retryAfterSeconds: number
  remaining: number
}

function checkMemoryRateLimit(
  scope: string,
  keyHash: string,
  maxHits: number,
  windowSeconds: number,
  blockSeconds: number,
): RateLimitDecision {
  const now = Date.now()
  const key = `${scope}:${keyHash}`
  const existing = memoryBuckets.get(key)

  if (existing && existing.blockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.blockedUntil - now) / 1000)),
      remaining: 0,
    }
  }

  const windowMs = windowSeconds * 1000
  if (!existing || now - existing.windowStart >= windowMs) {
    memoryBuckets.set(key, { hits: 1, windowStart: now, blockedUntil: 0 })
    if (memoryBuckets.size > 1000) {
      for (const [k, b] of memoryBuckets) {
        if (now - b.windowStart >= windowMs && b.blockedUntil <= now) {
          memoryBuckets.delete(k)
        }
      }
    }
    return { allowed: true, retryAfterSeconds: 0, remaining: Math.max(0, maxHits - 1) }
  }

  const nextHits = existing.hits + 1
  if (nextHits > maxHits) {
    existing.hits = nextHits
    existing.blockedUntil = now + blockSeconds * 1000
    return { allowed: false, retryAfterSeconds: blockSeconds, remaining: 0 }
  }

  existing.hits = nextHits
  return { allowed: true, retryAfterSeconds: 0, remaining: Math.max(0, maxHits - nextHits) }
}

/**
 * Checks whether a key is currently blocked/exceeding limits WITHOUT incrementing,
 * or increments atomically when `increment = true` (default).
 */
export async function checkRateLimit(options: {
  scope: string
  keyHash: string
  maxHits: number
  windowSeconds: number
  blockSeconds?: number
  increment?: boolean
}): Promise<RateLimitDecision> {
  const {
    scope,
    keyHash,
    maxHits,
    windowSeconds,
    blockSeconds = windowSeconds,
    increment = true,
  } = options

  if (!isDatabaseConfigured()) {
    return checkMemoryRateLimit(scope, keyHash, maxHits, windowSeconds, blockSeconds)
  }

  try {
    const pool = getDbPool()

    if (!increment) {
      const { rows } = await pool.query<{
        hits: number
        window_start: Date | string
        blocked_until: Date | string | null
      }>(
        `SELECT hits, window_start, blocked_until
         FROM security_rate_limits
         WHERE scope = $1 AND key_hash = $2
         LIMIT 1`,
        [scope, keyHash],
      )
      const row = rows[0]
      if (!row) return { allowed: true, retryAfterSeconds: 0, remaining: maxHits }

      const now = Date.now()
      const blockedMs = row.blocked_until ? new Date(row.blocked_until).getTime() : 0
      if (blockedMs > now) {
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, Math.ceil((blockedMs - now) / 1000)),
          remaining: 0,
        }
      }

      const windowMs = new Date(row.window_start).getTime()
      if (now - windowMs >= windowSeconds * 1000) {
        return { allowed: true, retryAfterSeconds: 0, remaining: maxHits }
      }
      if (row.hits >= maxHits) {
        const retry = Math.max(1, Math.ceil((windowMs + windowSeconds * 1000 - now) / 1000))
        return { allowed: false, retryAfterSeconds: retry, remaining: 0 }
      }
      return {
        allowed: true,
        retryAfterSeconds: 0,
        remaining: Math.max(0, maxHits - row.hits),
      }
    }

    const { rows } = await pool.query<{
      hits: number
      blocked_until: Date | string | null
    }>(
      `INSERT INTO security_rate_limits (scope, key_hash, hits, window_start, blocked_until)
       VALUES ($1, $2, 1, NOW(), NULL)
       ON CONFLICT (scope, key_hash) DO UPDATE
       SET
         hits = CASE
           WHEN security_rate_limits.blocked_until IS NOT NULL AND security_rate_limits.blocked_until > NOW()
             THEN security_rate_limits.hits
           WHEN security_rate_limits.window_start + ($3 * INTERVAL '1 second') <= NOW()
             THEN 1
           ELSE security_rate_limits.hits + 1
         END,
         window_start = CASE
           WHEN security_rate_limits.blocked_until IS NOT NULL AND security_rate_limits.blocked_until > NOW()
             THEN security_rate_limits.window_start
           WHEN security_rate_limits.window_start + ($3 * INTERVAL '1 second') <= NOW()
             THEN NOW()
           ELSE security_rate_limits.window_start
         END,
         blocked_until = CASE
           WHEN security_rate_limits.blocked_until IS NOT NULL AND security_rate_limits.blocked_until > NOW()
             THEN security_rate_limits.blocked_until
           WHEN security_rate_limits.window_start + ($3 * INTERVAL '1 second') <= NOW()
             THEN NULL
           WHEN security_rate_limits.hits + 1 > $4
             THEN NOW() + ($5 * INTERVAL '1 second')
           ELSE NULL
         END
       RETURNING hits, blocked_until`,
      [scope, keyHash, windowSeconds, maxHits, blockSeconds],
    )

    const row = rows[0]
    const blockedMs = row?.blocked_until ? new Date(row.blocked_until).getTime() : 0
    if (blockedMs > Date.now()) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((blockedMs - Date.now()) / 1000)),
        remaining: 0,
      }
    }

    const hits = Number(row?.hits ?? 1)
    if (hits > maxHits) {
      return { allowed: false, retryAfterSeconds: blockSeconds, remaining: 0 }
    }
    return { allowed: true, retryAfterSeconds: 0, remaining: Math.max(0, maxHits - hits) }
  } catch (err) {
    console.error('[security:rate-limit] DB fallback to memory:', err)
    return checkMemoryRateLimit(scope, keyHash, maxHits, windowSeconds, blockSeconds)
  }
}

export async function resetRateLimit(scope: string, keyHash: string): Promise<void> {
  memoryBuckets.delete(`${scope}:${keyHash}`)
  if (!isDatabaseConfigured()) return
  try {
    const pool = getDbPool()
    await pool.query(
      'DELETE FROM security_rate_limits WHERE scope = $1 AND key_hash = $2',
      [scope, keyHash],
    )
  } catch {
    // non-fatal cleanup
  }
}

/**
 * Records a tamper-evident administrative audit event in Neon Postgres.
 * Never throws or blocks user flows if logging fails.
 */
export async function logAdminAudit(entry: {
  action: string
  resourceType?: string | null
  resourceId?: string | number | null
  ipHash?: string | null
  meta?: Record<string, unknown>
}): Promise<void> {
  if (!isDatabaseConfigured()) return
  try {
    const pool = getDbPool()
    await pool.query(
      `INSERT INTO admin_audit_logs (action, resource_type, resource_id, ip_hash, meta)
       VALUES ($1, $2, $3, $4, $5::jsonb)`,
      [
        entry.action.slice(0, 80),
        entry.resourceType ? entry.resourceType.slice(0, 60) : null,
        entry.resourceId != null ? String(entry.resourceId).slice(0, 60) : null,
        entry.ipHash ?? null,
        JSON.stringify(entry.meta ?? {}),
      ],
    )
  } catch (err) {
    console.error('[admin_audit_logs] write failed:', err)
  }
}
