import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const password = formData.get('password') as string
  const from = (formData.get('from') as string) || '/'

  const sitePassword = process.env.SITE_PASSWORD

  if (!sitePassword || password !== sitePassword) {
    // Wrong password — redirect back to login with error flag
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', from)
    loginUrl.searchParams.set('error', '1')
    return NextResponse.redirect(loginUrl, { status: 303 })
  }

  // Correct — set auth cookie and redirect to intended destination
  const response = NextResponse.redirect(new URL(from, request.url), { status: 303 })
  response.cookies.set('site-auth', sitePassword, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    // 7-day session — adjust as needed
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  return response
}
