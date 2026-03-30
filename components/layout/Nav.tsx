'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { trackCTAClick } from '@/lib/analytics'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-brand-navy shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex flex-col leading-none group"
          onClick={() => setMenuOpen(false)}
        >
          <span className="text-white font-black text-base sm:text-lg tracking-tighter group-hover:text-brand-coral transition-colors">
            TRADE JUMPSTART
          </span>
          <span className="text-white/40 text-[10px] font-medium tracking-wide mt-0.5 uppercase">
            Powered by Checkatrade
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <NavLink href="/for-ctecs">For CTECs</NavLink>
          <NavLink href="/for-apprentices">For Apprentices</NavLink>
          <NavLink href="/#employers">For Employers</NavLink>
          <Link
            href="/for-ctecs#partner"
            onClick={() => trackCTAClick('Partner with us', 'nav')}
            className="bg-brand-coral hover:bg-brand-coral-dark text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-brand-coral focus:ring-offset-2 focus:ring-offset-brand-navy"
          >
            Partner with us
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2 -mr-2 focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
              <path d="M5 5L17 17M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
              <path d="M3 7h16M3 11h16M3 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="md:hidden bg-brand-navy border-t border-white/10">
          <div className="px-4 py-6 flex flex-col gap-1">
            <MobileNavLink href="/for-ctecs" onClick={() => setMenuOpen(false)}>
              For CTECs
            </MobileNavLink>
            <MobileNavLink href="/for-apprentices" onClick={() => setMenuOpen(false)}>
              For Apprentices
            </MobileNavLink>
            <MobileNavLink href="/#employers" onClick={() => setMenuOpen(false)}>
              For Employers
            </MobileNavLink>
            <div className="pt-4 mt-2 border-t border-white/10">
              <Link
                href="/for-ctecs#partner"
                onClick={() => {
                  trackCTAClick('Partner with us', 'nav-mobile')
                  setMenuOpen(false)
                }}
                className="block bg-brand-coral hover:bg-brand-coral-dark text-white text-base font-semibold px-5 py-3.5 rounded text-center transition-colors"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-white/75 hover:text-white text-sm font-medium transition-colors"
    >
      {children}
    </Link>
  )
}

function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="text-white/80 hover:text-white text-lg font-medium py-3 transition-colors block"
    >
      {children}
    </Link>
  )
}
