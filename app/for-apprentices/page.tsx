import type { Metadata } from 'next'
import TrackedCTA from '@/components/ui/TrackedCTA'
import ApprenticeForm from '@/components/forms/ApprenticeForm'

export const metadata: Metadata = {
  title: 'For Apprentices — Start Earning Before You Finish Training',
  description:
    'Get your free Checkatrade profile from day one. Earn money while you train with Express. Get your Launch Kit at graduation. Trade Jumpstart — built for UK trade apprentices.',
  alternates: {
    canonical: '/for-apprentices',
  },
  openGraph: {
    title: 'For Apprentices — Start Earning Before You Finish Training',
    description:
      'Free profile. Real income from Month 1. Business tools. Launch Kit. No catch.',
  },
}

export default function ForApprenticesPage() {
  return (
    <>
      <ApprenticeHero />
      <JourneySection />
      <BenefitsSection />
      <GamesTeaser />
      <FAQSection />
      <SignupSection />
    </>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function ApprenticeHero() {
  return (
    <section className="bg-brand-navy min-h-[80vh] flex flex-col justify-center pt-16">
      <div className="container-content py-24 lg:py-32">
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-coral" />
          <span className="text-white/60 text-sm font-medium uppercase tracking-widest">
            For trade apprentices
          </span>
        </div>

        <h1 className="text-display-xl font-black text-white mb-8 max-w-3xl leading-tight">
          Start earning
          <br />
          before you
          <br />
          <span className="text-brand-coral">finish training.</span>
        </h1>

        <p className="text-white/65 text-xl leading-relaxed max-w-xl mb-12">
          Trade Jumpstart gives you a professional Checkatrade profile from day one of your
          apprenticeship — and the tools to start building your business before you qualify.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <TrackedCTA
            href="#signup"
            label="Get my free profile"
            section="apprentice-hero"
            variant="primary"
            size="lg"
          >
            Get my free profile →
          </TrackedCTA>
          <TrackedCTA
            href="#journey"
            label="See what I get"
            section="apprentice-hero"
            variant="outline"
            size="lg"
          >
            See what I get
          </TrackedCTA>
        </div>

        {/* Social proof bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-10">
          {[
            { number: 'Day 1', label: 'Free profile claimed' },
            { number: 'Month 1', label: 'Start earning with Express' },
            { number: 'Year 1', label: 'Business training complete' },
            { number: 'Graduation', label: 'Launch Kit in your hands' },
          ].map((item) => (
            <div key={item.label}>
              <span className="text-brand-coral font-black text-2xl block leading-none mb-1.5">
                {item.number}
              </span>
              <span className="text-white/40 text-xs uppercase tracking-wide leading-snug block">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Journey ─────────────────────────────────────────────────────────────────

// Each journey step is a standalone full-bleed section so alternating backgrounds
// stretch edge-to-edge. The section intro is its own section above the steps.

const journeySteps = [
  {
    milestone: 'Day 1',
    title: 'Free Checkatrade profile',
    detail: [
      'Claim your profile at enrolment — it takes 5 minutes.',
      'A professional online presence from your first day of training.',
      'Your profile grows with you — Express jobs, reviews, qualifications all get added over time.',
      "No cost, ever. This is not a trial. It's yours for as long as you want it.",
    ],
    cta: null as null | { href: string; label: string; section: string },
    bg: 'bg-brand-grey',
    dark: false,
  },
  {
    milestone: 'Month 1',
    title: 'Express: earn while you train',
    detail: [
      'Express lets you take on small, supervised jobs from Month 1 of your apprenticeship.',
      'Real income. Real experience. Real reviews on your profile — before you even qualify.',
      'Every job is supervised by a qualified tradesperson. You learn. You earn. You build a portfolio.',
      "Employers see your Express track record before they hire you. It's your competitive advantage.",
    ],
    cta: null as null | { href: string; label: string; section: string },
    bg: 'bg-white',
    dark: false,
  },
  {
    milestone: 'Throughout',
    title: 'TradeMore: run your business from day one',
    detail: [
      'TradeMore is a free job management platform built for tradespeople.',
      'Send quotes, raise invoices, track jobs, manage customer communications — all in one place.',
      "You're not just training to be a tradesperson. You're training to run a trade business.",
      "By the time you qualify, you'll have been running your business on professional software for two years.",
    ],
    cta: null as null | { href: string; label: string; section: string },
    bg: 'bg-brand-grey',
    dark: false,
  },
  {
    milestone: 'Graduation',
    title: 'Launch Kit',
    detail: [
      'A physical Launch Kit at graduation — tools, workwear, and business essentials.',
      'The transition from apprentice to professional, made tangible.',
      "Checkatrade-branded and quality-specified. Not a goodie bag — a real starter kit.",
      'Paid for by Trade Jumpstart. Not by you.',
    ],
    cta: null as null | { href: string; label: string; section: string },
    bg: 'bg-brand-navy',
    dark: true,
  },
  {
    milestone: 'After',
    title: 'Full Checkatrade membership',
    detail: [
      'By the time you graduate, you have a track record, reviews, and an established profile.',
      'The move to full membership is a natural next step — not a cold sell.',
      "You're not starting from scratch. You're upgrading what you already have.",
      'Members with strong apprentice track records convert faster and earn more within 12 months.',
    ],
    cta: { href: '#signup', label: 'Start your journey', section: 'journey-end' },
    bg: 'bg-brand-coral',
    dark: true,
  },
]

function JourneySection() {
  return (
    <>
      {/* Section intro */}
      <section className="bg-white section-py" id="journey">
        <div className="container-content">
          <div className="mb-0">
            <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
              Your journey
            </p>
            <h2 className="text-display-lg font-black text-brand-navy max-w-2xl">
              From enrolment to running your own business.
            </h2>
          </div>
        </div>
      </section>

      {/* Journey steps — each is a full-bleed section for proper alternating backgrounds */}
      {journeySteps.map((step) => (
        <section key={step.milestone} className={`section-py ${step.bg}`}>
          <div className="container-content">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
              <div>
                <span className={`text-xs font-bold uppercase tracking-widest block mb-3 ${
                  step.dark ? 'text-white/50' : 'text-brand-coral'
                }`}>
                  {step.milestone}
                </span>
                <h3 className={`text-display-md font-black mb-0 ${
                  step.dark ? 'text-white' : 'text-brand-navy'
                }`}>
                  {step.title}
                </h3>
              </div>
              <div>
                <ul className="space-y-4">
                  {step.detail.map((point) => (
                    <li key={point} className="flex gap-3 items-start">
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2.5 ${
                        step.dark ? 'bg-white/40' : 'bg-brand-coral'
                      }`} />
                      <p className={`text-base leading-relaxed ${
                        step.bg === 'bg-brand-coral'
                          ? 'text-white/80'
                          : step.dark
                          ? 'text-white/65'
                          : 'text-brand-navy/65'
                      }`}>
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
                {step.cta && (
                  <div className="mt-8">
                    <TrackedCTA
                      href={step.cta.href}
                      label={step.cta.label}
                      section={step.cta.section}
                      variant="secondary"
                      size="lg"
                    >
                      {step.cta.label} →
                    </TrackedCTA>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

// ─── Benefits summary ─────────────────────────────────────────────────────────

function BenefitsSection() {
  return (
    <section className="bg-brand-grey section-py" id="benefits">
      <div className="container-content">
        <div className="mb-14">
          <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
            What you get
          </p>
          <h2 className="text-display-lg font-black text-brand-navy max-w-2xl">
            Everything you need to start a trade business. Free.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { title: 'Checkatrade profile', sub: 'Verified and professional' },
            { title: 'TradeMore', sub: 'Job management platform' },
            { title: 'Express access', sub: 'Earn from Month 1' },
            { title: 'Real reviews', sub: 'Built during training' },
            { title: 'Launch Kit', sub: 'Tools + workwear at graduation' },
            { title: 'Business training', sub: 'Run a trade business properly' },
            { title: 'Community', sub: 'Cohort network + local chapter' },
            { title: 'Full membership', sub: 'The natural next step' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-lg p-5">
              <div className="w-2 h-2 rounded-full bg-brand-coral mb-4" />
              <p className="text-brand-navy font-bold text-sm mb-1">{item.title}</p>
              <p className="text-brand-navy/45 text-xs">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Games teaser ─────────────────────────────────────────────────────────────

function GamesTeaser() {
  return (
    <section className="bg-brand-navy section-py">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
              Checkatrade Games
            </p>
            <h2 className="text-display-md font-black text-white mb-6">
              Compete. Win. Get noticed.
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-6">
              A skills competition at your college. Trade challenges against your peers.
              Employers in the room watching. Your profile activated before the first event starts.
            </p>
            <p className="text-white/65 text-base leading-relaxed mb-10">
              This is where apprentices get seen. Where employers find the people they want to hire.
              Where your profile turns into a job offer.
            </p>
            <TrackedCTA
              href="#signup"
              label="Sign up for Games"
              section="games-teaser"
              variant="primary"
              size="lg"
            >
              Sign up for Games →
            </TrackedCTA>
          </div>

          <div className="bg-brand-navy-light rounded-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-bold text-xl">First event</h3>
              <span className="bg-brand-coral text-white text-xs font-bold px-3 py-1.5 rounded uppercase">
                Open
              </span>
            </div>
            <div className="space-y-4 mb-8">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wide mb-1">Where</p>
                <p className="text-white font-semibold">Leeds College of Building</p>
              </div>
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wide mb-1">When</p>
                <p className="text-white font-semibold">w/c 29 June 2026</p>
              </div>
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wide mb-1">Entry requirement</p>
                <p className="text-white font-semibold">Free Checkatrade profile</p>
              </div>
            </div>
            <p className="text-white/40 text-sm">
              All 10 CTECs will host Checkatrade Games by December 2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

function FAQSection() {
  const faqs = [
    {
      q: 'Is this actually free?',
      a: 'Yes. Your Checkatrade profile, TradeMore access, and Express onboarding are all free for apprentices enrolled at a Trade Jumpstart CTEC. The Launch Kit at graduation is also covered. No hidden costs, no trial period.',
    },
    {
      q: 'Do I need to be at a specific college?',
      a: 'For the 2026 cohort, Trade Jumpstart is live at Leeds College of Building, with four more CTECs joining in Q3 and the full network of 10 by December 2026. Sign up now and we\'ll notify you when we reach your college.',
    },
    {
      q: 'What if I\'m not enrolled yet?',
      a: 'Sign up anyway. We\'ll match your details to your college when you enrol. If you\'re considering an apprenticeship, signing up puts you first in line for a profile when you start.',
    },
    {
      q: 'What is Express?',
      a: 'Express is Checkatrade\'s platform for small, supervised jobs. As an apprentice, you can take on jobs that match your current skill level — under the supervision of a qualified tradesperson. You get paid, you get reviews, and you build a portfolio before you qualify.',
    },
    {
      q: 'Do I need to become a full Checkatrade member?',
      a: 'No. The free profile and Express access are yours regardless. Full membership is the natural next step for most apprentices after qualifying — but it\'s a choice, not a requirement.',
    },
    {
      q: 'Can I join even if I\'m already mid-apprenticeship?',
      a: 'Yes. Trade Jumpstart is open to all CTEC apprentices regardless of what year they\'re in. If your college is in the network, you can claim your profile now.',
    },
    {
      q: 'What is the Launch Kit?',
      a: 'A physical kit that Trade Jumpstart provides at graduation — quality tools, workwear, and business essentials. Exactly what you need to go from training to trading. Fully funded by the programme.',
    },
  ]

  return (
    <section className="bg-white section-py" id="faq">
      <div className="container-content">
        <div className="mb-14">
          <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
            Questions
          </p>
          <h2 className="text-display-lg font-black text-brand-navy">
            Straight answers.
          </h2>
        </div>

        <div className="max-w-3xl space-y-0 divide-y divide-brand-grey">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group py-6">
      <summary className="flex items-center justify-between cursor-pointer list-none">
        <span className="text-brand-navy font-semibold text-base pr-8">{question}</span>
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-grey flex items-center justify-center group-open:bg-brand-coral transition-colors">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className="group-open:rotate-180 transition-transform"
            aria-hidden
          >
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-open:stroke-white" />
          </svg>
        </span>
      </summary>
      <p className="mt-4 text-brand-navy/60 text-base leading-relaxed pr-8">{answer}</p>
    </details>
  )
}

// ─── Signup form ──────────────────────────────────────────────────────────────

function SignupSection() {
  return (
    <section className="bg-brand-grey section-py" id="signup">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Copy */}
          <div>
            <h2 className="text-display-md font-black text-brand-navy mb-6">
              Claim your free profile.
            </h2>
            <p className="text-brand-navy/60 text-lg leading-relaxed mb-8">
              Sign up in under a minute. When Trade Jumpstart launches at your college,
              you&apos;ll get everything you need to activate your profile and start the journey.
            </p>
            <div className="space-y-4">
              {[
                'Free Checkatrade profile — yours from day one',
                'Express access — earning from Month 1',
                'TradeMore platform — run your business properly',
                'Launch Kit at graduation',
                'Priority Checkatrade Games entry',
              ].map((point) => (
                <div key={point} className="flex gap-3 items-center">
                  <div className="w-5 h-5 rounded-full bg-brand-coral flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                      <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-brand-navy font-medium text-sm">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <ApprenticeForm />
          </div>
        </div>
      </div>
    </section>
  )
}
