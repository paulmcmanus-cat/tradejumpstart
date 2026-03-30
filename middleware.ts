import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Password protection middleware — remove this file to disable.
// Set SITE_PASSWORD in your environment variables (Vercel dashboard or .env.local).

const PUBLIC_PATHS = ['/login', '/api/auth/login']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Always allow login page and auth API route
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  // Skip if no password is configured (disables protection in dev if SITE_PASSWORD not set)
  const sitePassword = process.env.SITE_PASSWORD
  if (!sitePassword) return NextResponse.next()

  // Check auth cookie
  const authCookie = request.cookies.get('site-auth')
  if (authCookie?.value === sitePassword) {
    return NextResponse.next()
  }

  // Redirect to login, preserving the intended destination
  const loginUrl = new URL('/login', request.url)
  loginUrl.searchParams.set('from', pathname)
  return NextResponse.redirect(loginUrl)
}

export const config = {
  // Run on all routes except Next.js internals and static files
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
