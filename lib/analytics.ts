// Analytics utility — all tracking flows through here.
// In development: logs to console so you can verify calls without a GA account.
// In production: fires window.gtag if available.
// To connect GA4: add NEXT_PUBLIC_GA_MEASUREMENT_ID to your env and add the
// <Script> tag in app/layout.tsx pointing to googletagmanager.com.

type EventName =
  | 'cta_click'
  | 'form_submit'
  | 'form_error'
  | 'section_view'

interface EventParams {
  label?: string
  section?: string
  form_type?: string
  page?: string
  [key: string]: string | number | boolean | undefined
}

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      target: string,
      params?: Record<string, unknown>
    ) => void
  }
}

export function trackEvent(event: EventName, params: EventParams = {}): void {
  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics]', event, params)
  }

  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', event, params as Record<string, unknown>)
  }
}

export function trackCTAClick(label: string, section: string): void {
  trackEvent('cta_click', { label, section })
}

export function trackFormSubmit(formType: string, page?: string): void {
  trackEvent('form_submit', { form_type: formType, page })
}

export function trackFormError(formType: string, error: string): void {
  trackEvent('form_error', { form_type: formType, label: error })
}

export function trackSectionView(section: string): void {
  trackEvent('section_view', { section })
}
