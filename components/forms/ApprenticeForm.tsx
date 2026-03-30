'use client'

import { useState } from 'react'
import { TRADE_OPTIONS } from '@/lib/constants'
import { trackFormSubmit, trackFormError } from '@/lib/analytics'
import type { ApprenticeFormData } from '@/lib/types'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

const initialData: ApprenticeFormData = {
  name: '',
  email: '',
  college: '',
  trade: 'plumbing',
}

export default function ApprenticeForm() {
  const [formData, setFormData] = useState<ApprenticeFormData>(initialData)
  const [state, setState] = useState<FormState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('submitting')
    setErrorMessage('')

    try {
      const res = await fetch('/api/forms/apprentice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message ?? 'Submission failed')
      }

      trackFormSubmit('apprentice-signup', 'for-apprentices')
      setState('success')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      trackFormError('apprentice-signup', message)
      setErrorMessage(message)
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="bg-brand-navy rounded-lg p-10 text-center">
        <div className="w-14 h-14 bg-brand-coral rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-white font-bold text-2xl mb-3">You&apos;re on the list.</h3>
        <p className="text-white/70 text-base leading-relaxed max-w-sm mx-auto">
          We&apos;ll send you everything you need to claim your free Checkatrade profile as soon as
          Trade Jumpstart launches at your college.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Field label="Your name" required>
        <Input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Jordan Clarke"
          required
        />
      </Field>

      <Field label="Email address" required>
        <Input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="jordan@email.com"
          required
        />
      </Field>

      <Field label="College" required hint="Type your college name, or select 'Not enrolled yet'">
        <Input
          name="college"
          value={formData.college}
          onChange={handleChange}
          placeholder="Leeds College of Building (or 'Not enrolled yet')"
          required
        />
      </Field>

      <Field label="Your trade" required>
        <Select name="trade" value={formData.trade} onChange={handleChange} required>
          {TRADE_OPTIONS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
      </Field>

      {state === 'error' && (
        <p className="text-red-400 text-sm bg-red-400/10 rounded px-4 py-3">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="w-full bg-brand-coral hover:bg-brand-coral-dark disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded text-base transition-colors focus:outline-none focus:ring-2 focus:ring-brand-coral focus:ring-offset-2 focus:ring-offset-white mt-2"
      >
        {state === 'submitting' ? 'Signing up...' : 'Get my free profile'}
      </button>

      <p className="text-brand-navy/40 text-xs text-center pt-1">
        Free. No credit card. No commitment.
      </p>
    </form>
  )
}

const inputClasses =
  'w-full bg-white border border-brand-grey-mid text-brand-navy placeholder-brand-navy/30 rounded px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-colors'

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputClasses} />
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className="w-full bg-white border border-brand-grey-mid text-brand-navy rounded px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-colors appearance-none"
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
      <label className="block text-brand-navy text-sm font-medium mb-1.5">
        {label}
        {required && <span className="text-brand-coral ml-1" aria-hidden>*</span>}
      </label>
      {hint && <p className="text-brand-navy/50 text-xs mb-2">{hint}</p>}
      {children}
    </div>
  )
}
