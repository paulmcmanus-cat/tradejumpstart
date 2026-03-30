import type { Metadata } from 'next'
import TrackedCTA from '@/components/ui/TrackedCTA'
import ChapterBreak from '@/components/ui/ChapterBreak'
import EmployerForm from '@/components/forms/EmployerForm'
import { CTECS_BY_PHASE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Trade Jumpstart — Powered by Checkatrade',
  description:
    'Trade Jumpstart connects UK trade apprentices with Checkatrade employers across 10 CTECs. Free profiles for apprentices. Vetted talent for businesses. The missing link.',
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <ChapterBreak
        chapter="WHAT"
        title="Two channels. One pipeline."
        description="Apprentices get a platform to build their business from day one. Employers get a year-round supply of pre-vetted, motivated talent. CTECs hit their employment outcome KPIs."
      />
      <WhatWeDoSection />
      <ChapterBreak
        chapter="WHY"
        title="This is a structural growth play."
        description="Not a partnership programme. Not CSR. A systematic approach to lifetime member acquisition — acquiring trade members at 18 instead of 28."
      />
      <StrategicCaseSection />
      <GamesSection />
      <RolloutSection />
      <ForCTECsSection />
      <ForApprenticesSection />
      <ForEmployersSection />
    </>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="bg-brand-navy min-h-screen flex flex-col justify-center relative overflow-hidden pt-16">
      {/* Subtle geometric background decoration */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] opacity-[0.03]">
          <svg viewBox="0 0 600 600" fill="none">
            <circle cx="300" cy="300" r="280" stroke="white" strokeWidth="1" />
            <circle cx="300" cy="300" r="200" stroke="white" strokeWidth="1" />
            <circle cx="300" cy="300" r="120" stroke="white" strokeWidth="1" />
            <line x1="20" y1="300" x2="580" y2="300" stroke="white" strokeWidth="1" />
            <line x1="300" y1="20" x2="300" y2="580" stroke="white" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <div className="container-content relative z-10 py-24 lg:py-32">
        {/* Pre-headline badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-coral flex-shrink-0" />
          <span className="text-white/60 text-sm font-medium uppercase tracking-widest">
            Powered by Checkatrade
          </span>
        </div>

        {/* Primary headline */}
        <h1 className="text-display-2xl font-black text-white mb-8 max-w-4xl leading-none">
          Trade
          <br />
          <span className="text-brand-coral">Jumpstart.</span>
        </h1>

        <p className="text-white/70 text-xl sm:text-2xl font-medium leading-relaxed max-w-2xl mb-12">
          The missing link between UK trade apprenticeships and the businesses that need them.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <TrackedCTA
            href="/for-ctecs#partner"
            label="Partner with us"
            section="hero"
            variant="primary"
            size="lg"
          >
            Partner with us →
          </TrackedCTA>
          <TrackedCTA
            href="/for-apprentices#signup"
            label="Get your free profile"
            section="hero"
            variant="outline"
            size="lg"
          >
            Get your free profile
          </TrackedCTA>
        </div>

        {/* Stat bar — the hook. Draws the eye and earns the scroll. */}
        <div className="border-t border-white/10 pt-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <HeroStat number="29,000" label="Learners across 10 CTECs" />
            <HeroStat number="£100m" label="Government investment in the network" />
            <HeroStat
              number="0"
              label="Employer connections in the current system"
              accent
            />
          </div>
          <p className="text-brand-coral font-bold text-2xl sm:text-3xl mt-8 font-black">
            Until now.
          </p>
        </div>
      </div>
    </section>
  )
}

function HeroStat({
  number,
  label,
  accent = false,
}: {
  number: string
  label: string
  accent?: boolean
}) {
  return (
    <div>
      <span
        className={`block text-5xl sm:text-6xl font-black leading-none mb-2 ${
          accent ? 'text-brand-coral' : 'text-white'
        }`}
      >
        {number}
      </span>
      <span className="text-white/50 text-sm font-medium leading-snug">{label}</span>
    </div>
  )
}

// ─── Problem ─────────────────────────────────────────────────────────────────

function ProblemSection() {
  return (
    <section className="bg-brand-grey section-py" id="problem">
      <div className="container-content">
        <div className="mb-14">
          <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
            The broken link
          </p>
          <h2 className="text-display-lg font-black text-brand-navy max-w-2xl">
            The system produces trained apprentices. It doesn&apos;t connect them.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            number="99.1%"
            label="of construction businesses are SMEs"
            detail="They want apprentices. They don't have an HR department to find them."
          />
          <StatCard
            number="59%"
            label="are sole proprietors"
            detail="Single operators who can't navigate the levy system alone."
          />
          <StatCard
            number="<50%"
            label="of apprentices complete training"
            detail="The completion crisis isn't a training problem. It's a support and belonging problem."
            highlight
          />
          <StatCard
            number="£100m"
            label="in government investment with no employer marketplace"
            detail="The infrastructure exists. The connection layer doesn't. That's what we are."
          />
        </div>
      </div>
    </section>
  )
}

function StatCard({
  number,
  label,
  detail,
  highlight = false,
}: {
  number: string
  label: string
  detail: string
  highlight?: boolean
}) {
  return (
    <div
      className={`rounded-lg p-8 ${
        highlight ? 'bg-brand-navy text-white' : 'bg-white text-brand-navy'
      }`}
    >
      <span
        className={`block text-5xl font-black leading-none mb-3 ${
          highlight ? 'text-brand-coral' : 'text-brand-navy'
        }`}
      >
        {number}
      </span>
      <p
        className={`text-base font-semibold mb-3 leading-snug ${
          highlight ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {label}
      </p>
      <p
        className={`text-sm leading-relaxed ${
          highlight ? 'text-white/60' : 'text-brand-navy/50'
        }`}
      >
        {detail}
      </p>
    </div>
  )
}

// ─── What We Do ──────────────────────────────────────────────────────────────

function WhatWeDoSection() {
  return (
    <section className="bg-white section-py" id="what">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Channel 1: Apprentices */}
          <div className="bg-brand-grey rounded-lg p-8 lg:p-10">
            <div className="inline-block bg-brand-navy text-white text-xs font-bold px-3 py-1.5 rounded mb-6 uppercase tracking-wide">
              Channel 1
            </div>
            <h2 className="text-2xl lg:text-3xl font-black text-brand-navy mb-2">
              For apprentices
            </h2>
            <p className="text-brand-navy/60 text-base mb-8 leading-relaxed">
              From day one of enrolment to graduation — and beyond.
            </p>

            <ol className="space-y-5">
              {[
                {
                  step: '01',
                  title: 'Free Checkatrade profile',
                  body: 'Claimed at enrolment. A professional presence from day one — not something they earn after qualifying.',
                },
                {
                  step: '02',
                  title: 'TradeMore',
                  body: 'Free job management and invoicing platform. Apprentices learn to run a business while they learn their trade.',
                },
                {
                  step: '03',
                  title: 'Express',
                  body: 'Earn money from Month 1 on supervised small jobs. Real income, real experience, real motivation to complete.',
                },
                {
                  step: '04',
                  title: 'Launch Kit',
                  body: 'A physical toolkit at graduation — tools, workwear, business essentials. The transition gift that cements brand loyalty.',
                },
                {
                  step: '05',
                  title: 'Full membership',
                  body: 'The natural next step. Acquired at 18–20, not 28–30. 15–20 additional years of revenue per member.',
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-5">
                  <span className="text-brand-coral font-black text-sm mt-0.5 flex-shrink-0 w-7">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-bold text-brand-navy text-base">{item.title}</p>
                    <p className="text-brand-navy/55 text-sm mt-1 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <TrackedCTA
                href="/for-apprentices"
                label="Learn more — apprentices"
                section="what-we-do"
                variant="outline-dark"
                size="md"
              >
                Full apprentice journey →
              </TrackedCTA>
            </div>
          </div>

          {/* Channel 2: Employers */}
          <div className="bg-brand-navy rounded-lg p-8 lg:p-10">
            <div className="inline-block bg-brand-coral text-white text-xs font-bold px-3 py-1.5 rounded mb-6 uppercase tracking-wide">
              Channel 2
            </div>
            <h2 className="text-2xl lg:text-3xl font-black text-white mb-2">
              For employers
            </h2>
            <p className="text-white/50 text-base mb-8 leading-relaxed">
              Checkatrade&apos;s 50k+ member network, activated as an apprenticeship employer pipeline.
            </p>

            <ol className="space-y-5">
              {[
                {
                  step: '01',
                  title: 'Member density mapping',
                  body: 'We map existing Checkatrade members against each CTEC region to identify the closest employer-apprentice matches.',
                },
                {
                  step: '02',
                  title: 'Apprenticeship education',
                  body: 'We explain the mechanics — levy transfer, off-the-job training, what to expect — in plain English. No jargon.',
                },
                {
                  step: '03',
                  title: 'Apprentice matching',
                  body: 'Year-round introductions to vetted apprentices from local CTECs. Trade-matched, proximity-matched.',
                },
                {
                  step: '04',
                  title: 'Levy transfer facilitation',
                  body: 'Sole traders and micro-businesses can\'t access levy funds alone. We unlock that for them.',
                },
                {
                  step: '05',
                  title: 'Ongoing pipeline',
                  body: 'Not a one-off hire. A relationship with the local CTEC that produces new cohorts each year.',
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-5">
                  <span className="text-brand-coral font-black text-sm mt-0.5 flex-shrink-0 w-7">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-bold text-white text-base">{item.title}</p>
                    <p className="text-white/45 text-sm mt-1 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <TrackedCTA
                href="#employers"
                label="Register interest — employer"
                section="what-we-do"
                variant="outline"
                size="md"
              >
                Register as employer →
              </TrackedCTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Strategic Case ───────────────────────────────────────────────────────────

function StrategicCaseSection() {
  return (
    <section className="bg-brand-navy section-py" id="strategy">
      <div className="container-content">
        <div className="mb-14">
          <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
            The strategic case
          </p>
          <h2 className="text-display-lg font-black text-white max-w-2xl">
            Three reasons this is a moat, not a programme.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StrategicCard
            number="01"
            title="Lifetime member acquisition"
            body="Acquiring a trade member at 18–20 yields 15–20 additional years of membership revenue compared to the current acquisition average. The compound LTV difference is transformational — at scale, this is worth tens of millions in incremental revenue."
            metric="15–20 years"
            metricLabel="additional revenue per member"
          />
          <StrategicCard
            number="02"
            title="Pipeline ownership"
            body="Competitors acquire members one at a time through advertising, referrals, and word of mouth. Trade Jumpstart onboards them by the cohort — 29,000 learners annually, all passing through a single structured enrolment journey that leads directly to a Checkatrade profile."
            metric="29,000"
            metricLabel="potential annual entries"
          />
          <StrategicCard
            number="03"
            title="Brand repositioning"
            body="From marketplace to essential industry infrastructure. When tradespeople associate their career start with Checkatrade — their first profile, their first income, their first business tool — the brand becomes the default. Not a choice, a given."
            metric="10 CTECs"
            metricLabel="network entry points by end of 2026"
          />
        </div>
      </div>
    </section>
  )
}

function StrategicCard({
  number,
  title,
  body,
  metric,
  metricLabel,
}: {
  number: string
  title: string
  body: string
  metric: string
  metricLabel: string
}) {
  return (
    <div className="bg-brand-navy-light rounded-lg p-8 flex flex-col">
      <span className="text-brand-coral font-black text-4xl leading-none mb-6 block">
        {number}
      </span>
      <h3 className="text-white font-bold text-xl mb-4">{title}</h3>
      <p className="text-white/55 text-sm leading-relaxed flex-grow">{body}</p>
      <div className="mt-8 pt-6 border-t border-white/10">
        <span className="text-white font-black text-3xl block leading-none">{metric}</span>
        <span className="text-white/40 text-xs mt-1.5 block uppercase tracking-wide">
          {metricLabel}
        </span>
      </div>
    </div>
  )
}

// ─── Checkatrade Games ────────────────────────────────────────────────────────

function GamesSection() {
  return (
    <section className="bg-brand-coral section-py bg-stripe" id="games">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-white text-sm font-semibold uppercase tracking-wide">
                First event — Leeds, June 2026
              </span>
            </div>
            <h2 className="text-display-xl font-black text-white mb-6">
              Checkatrade
              <br />
              Games.
            </h2>
            <p className="text-white/80 text-xl leading-relaxed mb-8">
              A competitive skills showcase at each CTEC. Part skills competition, part careers fair,
              part brand activation. The go-to-market engine that activates the funnel before it even starts.
            </p>
            <p className="text-white/80 text-base leading-relaxed mb-10">
              Profile creation is the entry requirement. Before the first event bell rings, hundreds of
              apprentices have claimed their Checkatrade profiles. The funnel is activated — not acquired.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <TrackedCTA
                href="/for-ctecs#partner"
                label="Host a Games event"
                section="games"
                variant="secondary"
                size="lg"
              >
                Host a Games event →
              </TrackedCTA>
              <TrackedCTA
                href="/for-apprentices#signup"
                label="Get your Games profile"
                section="games"
                variant="outline"
                size="lg"
              >
                Get your Games profile
              </TrackedCTA>
            </div>
          </div>

          {/* Event card */}
          <div className="bg-white rounded-lg p-8 lg:p-10">
            <div className="flex items-start justify-between mb-8">
              <div>
                <p className="text-brand-coral text-xs font-bold uppercase tracking-widest mb-2">
                  First event
                </p>
                <h3 className="text-brand-navy font-black text-2xl">
                  Leeds College of Building
                </h3>
                <p className="text-brand-navy/50 text-base mt-1">Leeds, Yorkshire</p>
              </div>
              <div className="bg-brand-coral text-white text-xs font-bold px-3 py-1.5 rounded uppercase tracking-wide flex-shrink-0">
                Live
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-brand-navy/40 text-xs uppercase tracking-wide mb-1">Date</p>
                <p className="text-brand-navy font-bold text-base">w/c 29 June 2026</p>
              </div>
              <div>
                <p className="text-brand-navy/40 text-xs uppercase tracking-wide mb-1">Format</p>
                <p className="text-brand-navy font-bold text-base">Skills competition</p>
              </div>
              <div>
                <p className="text-brand-navy/40 text-xs uppercase tracking-wide mb-1">Entry</p>
                <p className="text-brand-navy font-bold text-base">Free profile required</p>
              </div>
              <div>
                <p className="text-brand-navy/40 text-xs uppercase tracking-wide mb-1">Open to</p>
                <p className="text-brand-navy font-bold text-base">All LCB apprentices</p>
              </div>
            </div>

            <div className="border-t border-brand-grey pt-6">
              <p className="text-brand-navy/50 text-sm mb-4">
                10 events across all CTECs by December 2026.
              </p>
              <TrackedCTA
                href="/for-ctecs#partner"
                label="Bring Games to your college"
                section="games-card"
                variant="outline-dark"
                size="md"
                className="w-full justify-center"
              >
                Bring Games to your college →
              </TrackedCTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Rollout ─────────────────────────────────────────────────────────────────

function RolloutSection() {
  const phases = [
    {
      quarter: 'Q2 2026',
      label: 'Pilot',
      description: 'Build the playbook. Prove the model.',
      ctecs: CTECS_BY_PHASE['Q2-2026'],
      active: true,
    },
    {
      quarter: 'Q3 2026',
      label: 'Regional expansion',
      description: 'Land before September enrolment. Four new CTECs.',
      ctecs: CTECS_BY_PHASE['Q3-2026'],
      active: false,
    },
    {
      quarter: 'Q4 2026',
      label: 'Full network',
      description: 'All 10 CTECs. National coverage.',
      ctecs: CTECS_BY_PHASE['Q4-2026'],
      active: false,
    },
  ]

  return (
    <section className="bg-white section-py" id="rollout">
      <div className="container-content">
        <div className="mb-14">
          <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
            Rollout
          </p>
          <h2 className="text-display-lg font-black text-brand-navy max-w-2xl">
            10 CTECs. Three phases. One calendar year.
          </h2>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {phases.map((phase) => (
            <div key={phase.quarter} className="relative">
              {/* Phase header */}
              <div
                className={`rounded-lg p-6 mb-4 ${
                  phase.active ? 'bg-brand-navy' : 'bg-brand-grey'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-bold uppercase tracking-widest ${
                      phase.active ? 'text-brand-coral' : 'text-brand-navy/40'
                    }`}
                  >
                    {phase.quarter}
                  </span>
                  {phase.active && (
                    <span className="flex items-center gap-1.5 text-xs text-white/60">
                      <span className="w-1.5 h-1.5 bg-brand-coral rounded-full" />
                      Active
                    </span>
                  )}
                </div>
                <h3
                  className={`font-bold text-lg mb-1 ${
                    phase.active ? 'text-white' : 'text-brand-navy'
                  }`}
                >
                  {phase.label}
                </h3>
                <p
                  className={`text-sm ${
                    phase.active ? 'text-white/55' : 'text-brand-navy/50'
                  }`}
                >
                  {phase.description}
                </p>
              </div>

              {/* CTEC list */}
              <ul className="space-y-3">
                {phase.ctecs.map((ctec) => (
                  <li key={ctec.id} className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        phase.active ? 'bg-brand-coral' : 'bg-brand-navy/20'
                      }`}
                    />
                    <div>
                      <p className="text-brand-navy text-sm font-medium">{ctec.name}</p>
                      <p className="text-brand-navy/40 text-xs">{ctec.city}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-brand-navy/60 text-base mb-6">
            Is your college in the network? Let&apos;s start the conversation.
          </p>
          <TrackedCTA
            href="/for-ctecs#partner"
            label="Partner with us"
            section="rollout"
            variant="primary"
            size="lg"
          >
            Partner with us →
          </TrackedCTA>
        </div>
      </div>
    </section>
  )
}

// ─── For CTECs ────────────────────────────────────────────────────────────────

function ForCTECsSection() {
  return (
    <section className="bg-brand-navy section-py" id="ctecs">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
              For college decision-makers
            </p>
            <h2 className="text-display-md font-black text-white mb-6">
              You hit your KPIs. We handle the infrastructure.
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-10">
              Trade Jumpstart doesn&apos;t ask colleges to do extra work. We embed into your existing
              enrolment journey, provide a fully operational employer matching service, and run
              Checkatrade Games events that drive engagement and employment outcomes.
            </p>

            <ul className="space-y-6 mb-12">
              {[
                {
                  title: 'Employer matching, done for you',
                  body: 'We map Checkatrade member density against your apprentice cohort and make introductions year-round. No cold outreach required.',
                },
                {
                  title: 'Employment outcome data',
                  body: 'We provide reporting that maps directly to your Ofsted and funding body requirements. Every apprentice profile is tracked.',
                },
                {
                  title: 'Checkatrade Games at your campus',
                  body: 'A full-day brand event. Skills competition. Employer speed-matching. Profile activation. We run it — you benefit from the energy.',
                },
                {
                  title: 'Proven at Leeds College of Building',
                  body: 'The pilot is live. Come and see it before you commit.',
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <div className="w-6 h-6 rounded bg-brand-coral/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                      <path d="M2 6l3 3 5-5" stroke="#FF3B2F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-base">{item.title}</p>
                    <p className="text-white/50 text-sm mt-1 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <TrackedCTA
              href="/for-ctecs"
              label="Full CTEC partnership detail"
              section="for-ctecs-homepage"
              variant="outline"
              size="md"
            >
              See the full partnership →
            </TrackedCTA>
          </div>

          {/* CTA card */}
          <div className="bg-white rounded-lg p-8 lg:p-10">
            <h3 className="text-brand-navy font-black text-2xl mb-2">
              Discuss a partnership.
            </h3>
            <p className="text-brand-navy/60 text-base mb-8 leading-relaxed">
              A 30-minute call. We&apos;ll show you what we&apos;ve built at Leeds, explain exactly what&apos;s
              involved for your college, and answer every question you have.
            </p>
            <TrackedCTA
              href="/for-ctecs#partner"
              label="Book a call"
              section="for-ctecs-homepage-card"
              variant="primary"
              size="lg"
              className="w-full justify-center mb-4"
            >
              Book a call →
            </TrackedCTA>
            <p className="text-brand-navy/40 text-xs text-center">
              Or complete the expression of interest form on the CTECs page.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── For Apprentices ──────────────────────────────────────────────────────────

function ForApprenticesSection() {
  return (
    <section className="bg-brand-grey section-py" id="apprentices">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Benefits */}
          <div>
            <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
              For apprentices
            </p>
            <h2 className="text-display-md font-black text-brand-navy mb-6">
              Start earning before you finish training.
            </h2>
            <p className="text-brand-navy/60 text-lg leading-relaxed mb-10">
              You&apos;re not waiting for a qualification to start your business. Trade Jumpstart gives
              you the platform, the tools, and the profile from day one.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: '01', title: 'Free profile', body: 'Your Checkatrade profile, claimed at enrolment. No waiting. No cost.' },
                { icon: '02', title: 'Earn from Month 1', body: 'Express lets you take on supervised jobs and earn real money while you train.' },
                { icon: '03', title: 'Business tools', body: 'TradeMore handles invoicing, job management, and customer comms. Free.' },
                { icon: '04', title: 'Launch Kit', body: 'Physical tools and workwear at graduation. Start your business ready.' },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-lg p-6">
                  <span className="text-brand-coral font-black text-sm block mb-3">{item.icon}</span>
                  <p className="text-brand-navy font-bold text-base mb-1.5">{item.title}</p>
                  <p className="text-brand-navy/55 text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div>
            <div className="bg-brand-navy rounded-lg p-8 lg:p-10 mb-6">
              <h3 className="text-white font-black text-2xl mb-3">
                Get your free profile.
              </h3>
              <p className="text-white/60 text-base mb-8 leading-relaxed">
                Sign up in under a minute. We&apos;ll send you everything you need when Trade Jumpstart
                launches at your college.
              </p>
              <TrackedCTA
                href="/for-apprentices#signup"
                label="Get your free profile"
                section="for-apprentices-homepage"
                variant="primary"
                size="lg"
                className="w-full justify-center"
              >
                Get your free profile →
              </TrackedCTA>
            </div>

            <TrackedCTA
              href="/for-apprentices"
              label="See the full apprentice journey"
              section="for-apprentices-homepage"
              variant="outline-dark"
              size="md"
              className="w-full justify-center"
            >
              See the full journey →
            </TrackedCTA>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── For Employers ────────────────────────────────────────────────────────────

function ForEmployersSection() {
  return (
    <section className="bg-white section-py" id="employers">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Copy */}
          <div>
            <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
              For employers
            </p>
            <h2 className="text-display-md font-black text-brand-navy mb-6">
              Take on an apprentice. We handle the rest.
            </h2>
            <p className="text-brand-navy/60 text-lg leading-relaxed mb-10">
              59% of construction businesses are sole traders. The apprenticeship system wasn&apos;t built
              for them. Trade Jumpstart was.
            </p>

            <ul className="space-y-5 mb-10">
              {[
                'Pre-matched apprentices from your local CTEC — trade-matched, proximity-matched',
                'Levy transfer explained and facilitated — unlock funding you didn\'t know you had',
                'Plain-English onboarding — we explain every stage, no jargon',
                'Ongoing CTEC relationship — new cohorts every year, not a one-time hire',
                'Priority for existing Checkatrade members — your network, your advantage',
              ].map((point) => (
                <li key={point} className="flex gap-3 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-coral flex-shrink-0 mt-2" />
                  <p className="text-brand-navy/70 text-base leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>

            <div className="bg-brand-grey rounded-lg p-6">
              <p className="text-brand-navy font-semibold text-base mb-1">
                Year 1 target: 50–100 employer matches
              </p>
              <p className="text-brand-navy/50 text-sm">
                Leeds pilot. Every placement creates a template for the next CTEC.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <h3 className="text-brand-navy font-black text-2xl mb-2">Register your interest.</h3>
            <p className="text-brand-navy/50 text-sm mb-8 leading-relaxed">
              When we launch in your region, you&apos;ll be first in line for introductions.
            </p>
            <EmployerForm />
          </div>
        </div>
      </div>
    </section>
  )
}
