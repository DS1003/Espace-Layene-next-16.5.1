import { NextResponse, type NextRequest } from 'next/server'

const ADMIN_COOKIE_NAME = 'el_admin_session'

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
} as const

// Lightweight per-instance burst limiter for fast Layer-1 shedding before hitting Node/DB.
// Global L3/L4/L7 DDoS protection is handled upstream by Vercel Firewall / WAF / Cloudflare.
type BurstBucket = { count: number; resetAt: number }
const burstStore = new Map<string, BurstBucket>()
const MAX_BURST_KEYS = 5000

function getClientKey(request: NextRequest): string {
  const vercelIp = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()
  const cfIp = request.headers.get('cf-connecting-ip')?.trim()
  const realIp = request.headers.get('x-real-ip')?.trim()
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return vercelIp || cfIp || realIp || forwarded || 'unknown'
}

function checkBurst(
  scope: string,
  ip: string,
  maxHits: number,
  windowMs: number,
): { allowed: boolean; retryAfter: number } {
  const now = Date.now()
  if (burstStore.size > MAX_BURST_KEYS) {
    for (const [k, v] of burstStore) {
      if (v.resetAt <= now) burstStore.delete(k)
    }
    // Hard cap if flooded with random spoofed keys
    if (burstStore.size > MAX_BURST_KEYS) {
      const oldest = burstStore.keys().next().value
      if (oldest) burstStore.delete(oldest)
    }
  }

  const key = `${scope}:${ip}`
  const existing = burstStore.get(key)
  if (!existing || existing.resetAt <= now) {
    burstStore.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, retryAfter: 0 }
  }

  existing.count += 1
  if (existing.count > maxHits) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    }
  }
  return { allowed: true, retryAfter: 0 }
}

function jsonWithHeaders(
  body: Record<string, string>,
  status: number,
  extraHeaders?: Record<string, string>,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...NO_STORE_HEADERS,
      ...extraHeaders,
    },
  })
}

/**
 * Next.js 16 Edge Proxy — Layer 1 Defense-in-Depth for /admin and /api/*.
 * - Fast-sheds oversized payloads, disallowed HTTP methods, and request bursts before DB access.
 * - Fast-rejects unauthenticated requests to protected /api/admin/* endpoints.
 * - Enforces non-cacheable & non-indexable headers on all admin routes.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const method = request.method.toUpperCase()
  const isApi = pathname.startsWith('/api/')

  if (isApi) {
    const ip = getClientKey(request)
    const contentLength = Number(request.headers.get('content-length') ?? '0')

    // Public read-only APIs: block unsupported methods + shed extreme single-IP bursts
    if (pathname.startsWith('/api/articles') || pathname === '/api/prayer-times') {
      if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
        return jsonWithHeaders({ error: 'Méthode non autorisée.' }, 405, {
          Allow: 'GET, HEAD, OPTIONS',
        })
      }
      const limit = checkBurst('public_api', ip, 90, 10_000)
      if (!limit.allowed) {
        return jsonWithHeaders(
          { error: 'Trop de requêtes. Veuillez patienter quelques secondes.' },
          429,
          { 'Retry-After': String(limit.retryAfter) },
        )
      }
      return NextResponse.next()
    }

    // Public contact submission endpoint: payload cap + Edge burst shed
    if (pathname === '/api/contact') {
      if (method !== 'POST' && method !== 'OPTIONS') {
        return jsonWithHeaders({ error: 'Méthode non autorisée.' }, 405, {
          Allow: 'POST, OPTIONS',
        })
      }
      if (Number.isFinite(contentLength) && contentLength > 32 * 1024) {
        return jsonWithHeaders({ error: 'Requête trop volumineuse.' }, 413)
      }
      const limit = checkBurst('contact_api', ip, 12, 60_000)
      if (!limit.allowed) {
        return jsonWithHeaders(
          { error: 'Trop de tentatives. Veuillez réessayer dans un instant.' },
          429,
          { 'Retry-After': String(limit.retryAfter) },
        )
      }
      return NextResponse.next()
    }

    // Admin auth endpoint: strict Edge burst guard against credential stuffing
    if (pathname === '/api/admin/auth') {
      if (Number.isFinite(contentLength) && contentLength > 8 * 1024) {
        return jsonWithHeaders({ error: 'Requête trop volumineuse.' }, 413)
      }
      if (method === 'POST') {
        const limit = checkBurst('admin_auth', ip, 12, 60_000)
        if (!limit.allowed) {
          return jsonWithHeaders(
            { error: 'Trop de tentatives de connexion.' },
            429,
            { 'Retry-After': String(limit.retryAfter) },
          )
        }
      }
    }

    // Protected admin APIs: payload cap + cookie shape fast-reject before Node/DB
    if (pathname.startsWith('/api/admin/') && pathname !== '/api/admin/auth') {
      const maxLen = pathname === '/api/admin/team/upload' ? 6 * 1024 * 1024 : 300 * 1024
      if (Number.isFinite(contentLength) && contentLength > maxLen) {
        return jsonWithHeaders({ error: 'Requête trop volumineuse.' }, 413)
      }
      const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value
      if (!token || token.split('.').length !== 3) {
        return jsonWithHeaders({ error: 'Authentification requise.' }, 401)
      }
    }
  }

  const response = NextResponse.next()
  response.headers.set('Cache-Control', NO_STORE_HEADERS['Cache-Control'])
  response.headers.set('Pragma', NO_STORE_HEADERS.Pragma)
  response.headers.set('X-Robots-Tag', NO_STORE_HEADERS['X-Robots-Tag'])
  return response
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*'],
}
