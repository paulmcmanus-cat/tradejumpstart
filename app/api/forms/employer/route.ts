import { NextRequest, NextResponse } from 'next/server'
import type { EmployerFormData, FormResponse } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: EmployerFormData = await request.json()

    const required: (keyof EmployerFormData)[] = ['name', 'businessName', 'businessType', 'region', 'trade', 'email']
    for (const field of required) {
      if (body[field] === undefined || body[field] === null || String(body[field]).trim() === '') {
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

    // TODO: Phase 2 — match against CTEC density map, trigger employer onboarding sequence
    console.log('[Form:Employer]', {
      timestamp: new Date().toISOString(),
      ...body,
    })

    return NextResponse.json<FormResponse>({
      success: true,
      message: 'Interest registered',
    })
  } catch {
    return NextResponse.json<FormResponse>(
      { success: false, message: 'Invalid request' },
      { status: 400 }
    )
  }
}
