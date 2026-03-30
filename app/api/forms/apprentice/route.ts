import { NextRequest, NextResponse } from 'next/server'
import type { ApprenticeFormData, FormResponse } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: ApprenticeFormData = await request.json()

    const required: (keyof ApprenticeFormData)[] = ['name', 'email', 'college', 'trade']
    for (const field of required) {
      if (!body[field] || String(body[field]).trim() === '') {
        return NextResponse.json<FormResponse>(
          { success: false, message: `${field} is required` },
          { status: 400 }
        )
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json<FormResponse>(
        { success: false, message: 'Invalid email address' },
        { status: 400 }
      )
    }

    // TODO: Phase 2 — add to waitlist, trigger profile creation flow
    console.log('[Form:Apprentice]', {
      timestamp: new Date().toISOString(),
      ...body,
    })

    return NextResponse.json<FormResponse>({
      success: true,
      message: 'Signed up successfully',
    })
  } catch {
    return NextResponse.json<FormResponse>(
      { success: false, message: 'Invalid request' },
      { status: 400 }
    )
  }
}
