import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-navy-dark border-t border-white/10">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="text-white font-black text-xl tracking-tighter block">
                TRADE JUMPSTART
              </span>
              <span className="text-white/40 text-xs font-medium tracking-wide uppercase mt-1 block">
                Powered by Checkatrade
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              The missing link between UK trade apprenticeships and the businesses that need them.
            </p>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h3 className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-4">
                Programme
              </h3>
              <ul className="space-y-3">
                <FooterLink href="/for-ctecs">For CTECs</FooterLink>
                <FooterLink href="/for-apprentices">For Apprentices</FooterLink>
                <FooterLink href="/#employers">For Employers</FooterLink>
                <FooterLink href="/#games">Checkatrade Games</FooterLink>
                <FooterLink href="/#rollout">Rollout</FooterLink>
              </ul>
            </div>
            <div>
              <h3 className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-4">
                Get involved
              </h3>
              <ul className="space-y-3">
                <FooterLink href="/for-ctecs#partner">Partner with us</FooterLink>
                <FooterLink href="/for-apprentices#signup">Get free profile</FooterLink>
                <FooterLink href="/#employers">Register as employer</FooterLink>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-white/30 text-sm">
            &copy; {currentYear} Checkatrade. Trade Jumpstart is a Checkatrade programme.
          </p>
          <div className="flex gap-6">
            <a
              href="https://www.checkatrade.com/privacy"
              className="text-white/30 hover:text-white/60 text-sm transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy
            </a>
            <a
              href="https://www.checkatrade.com/terms"
              className="text-white/30 hover:text-white/60 text-sm transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-white/60 hover:text-white text-sm transition-colors"
      >
        {children}
      </Link>
    </li>
  )
}
