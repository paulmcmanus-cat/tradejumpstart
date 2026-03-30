'use client'

import Link from 'next/link'
import { trackCTAClick } from '@/lib/analytics'

// TrackedCTA renders a styled link/button and fires analytics on click.
// Use this for all primary/secondary CTAs — not for nav links or footer links.

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-dark'
type Size = 'sm' | 'md' | 'lg'

interface TrackedCTAProps {
  href: string
  label: string     // used for analytics AND as accessible text
  section: string   // the page section this CTA belongs to — used for analytics
  variant?: Variant
  size?: Size
  className?: string
  external?: boolean
  children?: React.ReactNode
}

const variantClasses: Record<Variant, string> = {
  // Coral fill — use on dark/navy backgrounds
  primary:
    'bg-brand-coral hover:bg-brand-coral-dark text-white border-2 border-brand-coral hover:border-brand-coral-dark',
  // White fill — use on coral backgrounds
  secondary:
    'bg-white hover:bg-brand-grey text-brand-navy border-2 border-white',
  // White outline — use on dark/navy backgrounds
  outline:
    'bg-transparent hover:bg-white/10 text-white border-2 border-white/70 hover:border-white',
  // Navy outline — use on white/light backgrounds
  'outline-dark':
    'bg-transparent hover:bg-brand-navy text-brand-navy hover:text-white border-2 border-brand-navy',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function TrackedCTA({
  href,
  label,
  section,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  children,
}: TrackedCTAProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-semibold rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-coral focus:ring-offset-2 focus:ring-offset-transparent'

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(' ')

  const handleClick = () => trackCTAClick(label, section)

  if (external) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children ?? label}
      </a>
    )
  }

  return (
    <Link href={href} onClick={handleClick} className={classes}>
      {children ?? label}
    </Link>
  )
}
