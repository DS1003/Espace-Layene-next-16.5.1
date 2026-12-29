import crypto from 'node:crypto'
import { cookies } from 'next/headers'
import { getDbPool, isDatabaseConfigured } from '@/lib/db'

export const ADMIN_COOKIE_NAME = 'el_admin_session'
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12 // 12 hours (hardened admin session TTL)

const isProduction = () => process.env.NODE_ENV === 'production'

function getAdminPassword(): string | null {
  const value = process.env.ADMIN_PASSWORD?.trim()
  const minLen = isProduction() ? 12 : 8
  return value && value.length >= minLen ? value : null
}

function getSessionSecret(): string | null {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim()
  if (explicit && explicit.length >= 32) return explicit

  // In production, refuse weak or implicit fallback secrets
  if (isProduction()) return null

  const devSeed = process.env.ADMIN_PASSWORD || process.env.DATABASE_URL
  if (!devSeed) return null
  return crypto.createHash('sha256').update(`el-dev-session:${devSeed}`).digest('hex')
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest()
}

export function hashSessionToken(token: string): string {
  return crypto.createHash('sha256').update(token, 'utf8').digest('hex')
}

function signTokenPayload(payload: string): string | null {
  const secret = getSessionSecret()
  if (!secret) return null
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url')
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(getAdminPassword() && getSessionSecret())
}

// Preserved alias for backwards compatibility
export function isAdminPasswordConfigured(): boolean {
  return isAdminAuthConfigured()
}

/**
 * Constant-time password verification on fixed-length SHA-256 digests
 * so neither content nor length can leak via timing side channels.
 */
export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword()
  if (!expected || !candidate) return false
  const candidateDigest = sha256Buffer(candidate)
  const expectedDigest = sha256Buffer(expected)
  return crypto.timingSafeEqual(candidateDigest, expectedDigest)
}

export function createAdminSessionToken(): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS
  const nonce = crypto.randomBytes(24).toString('base64url')
  const payload = `${exp}.${nonce}`
  const sig = signTokenPayload(payload)
  if (!sig) {
    throw new Error('ADMIN_SESSION_SECRET is missing or too short.')
  }
  return `${payload}.${sig}`
}

/**
 * Cryptographic verification of token format, expiration, and HMAC signature.
 */
export function verifyAdminSessionTokenFormat(token: string | undefined | null): {
  valid: boolean
  expiresAt?: Date
} {
  if (!token || token.length > 256) return { valid: false }
  const parts = token.split('.')
  if (parts.length !== 3) return { valid: false }
  const [expStr, nonce, sig] = parts
  if (!/^\d{10,12}$/.test(expStr) || nonce.length < 16 || sig.length < 32) {
    return { valid: false }
  }

  const exp = Number.parseInt(expStr, 10)
  const nowSec = Math.floor(Date.now() / 1000)
  if (!Number.isFinite(exp) || exp <= nowSec) return { valid: false }

  const expectedSig = signTokenPayload(`${expStr}.${nonce}`)
  if (!expectedSig) return { valid: false }

  const a = sha256Buffer(sig)
  const b = sha256Buffer(expectedSig)
  if (!crypto.timingSafeEqual(a, b)) return { valid: false }

  return { valid: true, expiresAt: new Date(exp * 1000) }
}

/**
 * Issues a cryptographically signed token and persists its SHA-256 hash in
 * Neon Postgres (`admin_sessions`) so sessions can be immediately revoked.
 */
export async function issueRevocableAdminSession(meta?: {
  ipHash?: string
  userAgent?: string
}): Promise<string> {
  const token = createAdminSessionToken()
  const { expiresAt } = verifyAdminSessionTokenFormat(token)
  const tokenHash = hashSessionToken(token)

  if (isDatabaseConfigured() && expiresAt) {
    const pool = getDbPool()
    await pool.query(
      `INSERT INTO admin_sessions (token_hash, role, expires_at, ip_hash, user_agent)
       VALUES ($1, 'super_admin', $2, $3, $4)`,
      [tokenHash, expiresAt.toISOString(), meta?.ipHash ?? null, meta?.userAgent ?? null],
    )
    // Opportunistic cleanup of expired sessions (non-blocking)
    void pool
      .query(`DELETE FROM admin_sessions WHERE expires_at < NOW() - INTERVAL '1 day'`)
      .catch(() => {})
  }

  return token
}

/**
 * Immediately revokes an admin session token server-side so any stolen or
 * replayed copy is rejected on the very next request.
 */
export async function revokeAdminSessionToken(token: string | undefined | null): Promise<void> {
  if (!token || !isDatabaseConfigured()) return
  try {
    const pool = getDbPool()
    await pool.query(
      `UPDATE admin_sessions
       SET revoked_at = NOW()
       WHERE token_hash = $1 AND revoked_at IS NULL`,
      [hashSessionToken(token)],
    )
  } catch (err) {
    console.error('[admin-auth] Failed to revoke session:', err)
  }
}

/**
 * Full server-side verification: cryptographic HMAC + TTL + database non-revocation check.
 */
export async function verifyAdminSessionToken(token: string | undefined | null): Promise<boolean> {
  const check = verifyAdminSessionTokenFormat(token)
  if (!check.valid || !token) return false

  if (!isDatabaseConfigured()) {
    // Only allow stateless verification if DB is explicitly unconfigured
    return !isProduction()
  }

  try {
    const pool = getDbPool()
    const { rows } = await pool.query<{ revoked_at: Date | string | null; expires_at: Date | string }>(
      `SELECT revoked_at, expires_at
       FROM admin_sessions
       WHERE token_hash = $1
       LIMIT 1`,
      [hashSessionToken(token)],
    )
    const session = rows[0]
    if (!session) return false
    if (session.revoked_at !== null) return false
    if (new Date(session.expires_at).getTime() <= Date.now()) return false
    return true
  } catch (err) {
    console.error('[admin-auth] Session verification failed:', err)
    return false
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminAuthConfigured()) return false
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value
  return verifyAdminSessionToken(token)
}

export function buildAdminCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: 'strict' as const,
    secure: isProduction(),
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  }
}

export function buildClearAdminCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'strict' as const,
    secure: isProduction(),
    path: '/',
    maxAge: 0,
  }
}
