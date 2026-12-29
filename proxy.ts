import { NextResponse, type NextRequest } from 'next/server'

const ADMIN_COOKIE_NAME = 'el_admin_session'

/**
 * Next.js 16 Edge Proxy — Layer 1 Defense-in-Depth for /admin and /api/admin.
 * - Enforces non-cacheable & non-indexable headers on all admin pages & APIs.
 * - Fast-rejects unauthenticated requests to protected /api/admin/* endpoints
 *   before reaching Route Handlers (which perform full cryptographic + DB revocation checks).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/api/admin/') && pathname !== '/api/admin/auth') {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value
    if (!token || token.split('.').length !== 3) {
      return NextResponse.json(
        { error: 'Authentification requise.' },
        {
          status: 401,
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate, private',
            Pragma: 'no-cache',
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
          },
        },
      )
    }
  }

  const response = NextResponse.next()
  response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private')
  response.headers.set('Pragma', 'no-cache')
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
  return response
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}
