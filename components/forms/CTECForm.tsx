'use client'

import { useState } from 'react'
import { REGION_OPTIONS } from '@/lib/constants'
import { trackFormSubmit, trackFormError } from '@/lib/analytics'
import type { CTECFormData } from '@/lib/types'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

const initialData: CTECFormData = {
  name: '',
  college: '',
  role: '',
  region: 'yorkshire',
  email: '',
  phone: '',
  challenges: '',
}

export default function CTECForm() {
  const [formData, setFormData] = useState<CTECFormData>(initialData)
  const [state, setState] = useState<FormState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('submitting')
    setErrorMessage('')

    try {
      const res = await fetch('/api/forms/ctec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message ?? 'Submission failed')
      }

      trackFormSubmit('ctec-partnership', 'for-ctecs')
      setState('success')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      trackFormError('ctec-partnership', message)
      setErrorMessage(message)
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="bg-white/10 rounded-lg p-10 text-center">
        <div className="w-14 h-14 bg-brand-coral rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-white font-bold text-2xl mb-3">Expression of interest received.</h3>
        <p className="text-white/70 text-base leading-relaxed max-w-sm mx-auto">
          We&apos;ll be in touch within two working days to schedule a call. In the meantime, you can
          review our pilot results from Leeds College of Building.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Your name" required>
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Jane Smith"
            required
          />
        </Field>
        <Field label="Your role" required>
          <Input
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="Head of Employer Engagement"
            required
          />
        </Field>
      </div>

      <Field label="College name" required>
        <Input
          name="college"
          value={formData.college}
          onChange={handleChange}
          placeholder="Leeds College of Building"
          required
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Region" required>
          <Select name="region" value={formData.region} onChange={handleChange} required>
            {REGION_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Work email" required>
          <Input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="jane@college.ac.uk"
            required
          />
        </Field>
      </div>

      <Field label="Phone (optional)">
        <Input
          name="phone"
          type="tel"
          value={formData.phone ?? ''}
          onChange={handleChange}
          placeholder="07700 900000"
        />
      </Field>

      <Field
        label="Tell us about your current employer engagement challenges"
        hint="What's not working? What would success look like?"
        required
      >
        <textarea
          name="challenges"
          value={formData.challenges}
          onChange={handleChange}
          rows={4}
          placeholder="We struggle to connect apprentices with local businesses and hit our employment outcome KPIs..."
          required
          className={textareaClasses}
        />
      </Field>

      {state === 'error' && (
        <p className="text-red-400 text-sm bg-red-400/10 rounded px-4 py-3">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="w-full bg-brand-coral hover:bg-brand-coral-dark disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded text-base transition-colors focus:outline-none focus:ring-2 focus:ring-brand-coral focus:ring-offset-2 focus:ring-offset-brand-navy"
      >
        {state === 'submitting' ? 'Sending...' : 'Submit expression of interest'}
      </button>

      <p className="text-white/40 text-xs text-center">
        No sales calls. No spam. We&apos;ll schedule a focused conversation.
      </p>
    </form>
  )
}

// Shared input styles — defined here to avoid repetition

const inputClasses =
  'w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-colors'

const textareaClasses =
  'w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-colors resize-none'

function Input(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  return <input {...props} className={inputClasses} />
}

function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement>
) {
  return (
    <select
      {...props}
      className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-colors appearance-none"
    />
  )
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string
  hint?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-white/80 text-sm font-medium mb-2">
        {label}
        {required && <span className="text-brand-coral ml-1" aria-hidden>*</span>}
      </label>
      {hint && <p className="text-white/40 text-xs mb-2">{hint}</p>}
      {children}
    </div>
  )
}
