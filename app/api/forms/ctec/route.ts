import { NextRequest, NextResponse } from 'next/server'
import type { CTECFormData, FormResponse } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: CTECFormData = await request.json()

    // Basic validation
    const required: (keyof CTECFormData)[] = ['name', 'college', 'role', 'region', 'email', 'challenges']
    for (const field of required) {
      if (!body[field] || String(body[field]).trim() === '') {
        return NextResponse.json<FormResponse>(
          { success: false, message: `${field} is required` },
          { status: 400 }
        )
      }
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json<FormResponse>(
        { success: false, message: 'Invalid email address' },
        { status: 400 }
      )
    }

    // TODO: Phase 2 — send to CRM (HubSpot/Salesforce) and trigger notification email
    // For now, log server-side so submissions aren't lost
    console.log('[Form:CTEC]', {
      timestamp: new Date().toISOString(),
      ...body,
    })

    return NextResponse.json<FormResponse>({
      success: true,
      message: 'Expression of interest received',
    })
  } catch {
    return NextResponse.json<FormResponse>(
      { success: false, message: 'Invalid request' },
      { status: 400 }
    )
  }
}
