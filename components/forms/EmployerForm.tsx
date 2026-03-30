'use client'

import { useState } from 'react'
import { TRADE_OPTIONS, REGION_OPTIONS } from '@/lib/constants'
import { trackFormSubmit, trackFormError } from '@/lib/analytics'
import type { EmployerFormData } from '@/lib/types'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

const initialData: EmployerFormData = {
  name: '',
  businessName: '',
  businessType: '',
  region: 'yorkshire',
  trade: 'plumbing',
  email: '',
  isCheckatradeMember: false,
}

export default function EmployerForm() {
  const [formData, setFormData] = useState<EmployerFormData>(initialData)
  const [state, setState] = useState<FormState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('submitting')
    setErrorMessage('')

    try {
      const res = await fetch('/api/forms/employer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message ?? 'Submission failed')
      }

      trackFormSubmit('employer-interest', 'homepage-employers')
      setState('success')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      trackFormError('employer-interest', message)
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
        <h3 className="text-white font-bold text-2xl mb-3">Interest registered.</h3>
        <p className="text-white/70 text-base leading-relaxed max-w-sm mx-auto">
          When Trade Jumpstart reaches your region, you&apos;ll be the first to hear. We&apos;ll match you
          with pre-vetted apprentices and handle the levy paperwork.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Your name" required>
          <Input name="name" value={formData.name} onChange={handleChange} placeholder="Mike Johnson" required />
        </Field>
        <Field label="Business name" required>
          <Input name="businessName" value={formData.businessName} onChange={handleChange} placeholder="MJ Plumbing Ltd" required />
        </Field>
      </div>

      <Field label="Business type" required hint="e.g. Sole trader, Limited company, Partnership">
        <Input name="businessType" value={formData.businessType} onChange={handleChange} placeholder="Sole trader" required />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Your trade" required>
          <Select name="trade" value={formData.trade} onChange={handleChange} required>
            {TRADE_OPTIONS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </Select>
        </Field>
        <Field label="Region" required>
          <Select name="region" value={formData.region} onChange={handleChange} required>
            {REGION_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Email address" required>
        <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="mike@mjplumbing.co.uk" required />
      </Field>

      {/* Checkatrade membership toggle */}
      <div className="flex items-start gap-3 bg-brand-grey rounded p-4">
        <input
          type="checkbox"
          id="isCheckatradeMember"
          name="isCheckatradeMember"
          checked={formData.isCheckatradeMember}
          onChange={handleChange}
          className="mt-0.5 w-5 h-5 rounded border-brand-grey-mid text-brand-coral focus:ring-brand-coral cursor-pointer flex-shrink-0"
        />
        <label htmlFor="isCheckatradeMember" className="text-brand-navy text-sm font-medium cursor-pointer leading-relaxed">
          I&apos;m already a Checkatrade member
        </label>
      </div>

      {state === 'error' && (
        <p className="text-red-600 text-sm bg-red-50 rounded px-4 py-3">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="w-full bg-brand-navy hover:bg-brand-navy-light disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded text-base transition-colors focus:outline-none focus:ring-2 focus:ring-brand-navy focus:ring-offset-2 mt-2"
      >
        {state === 'submitting' ? 'Registering...' : 'Register interest'}
      </button>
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
