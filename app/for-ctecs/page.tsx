import type { Metadata } from 'next'
import TrackedCTA from '@/components/ui/TrackedCTA'
import CTECForm from '@/components/forms/CTECForm'

export const metadata: Metadata = {
  title: 'For CTECs — Partner with Trade Jumpstart',
  description:
    'Trade Jumpstart embeds into your CTEC enrolment journey — employer matching, Checkatrade Games events, and employment outcome infrastructure. Proven at Leeds College of Building.',
  alternates: {
    canonical: '/for-ctecs',
  },
  openGraph: {
    title: 'For CTECs — Partner with Trade Jumpstart',
    description:
      'Employer matching. Games events. Employment outcomes. We do the heavy lifting. You hit your KPIs.',
  },
}

export default function ForCTECsPage() {
  return (
    <>
      <CTECHero />
      <WhatWeProvideSection />
      <HowItWorksSection />
      <PilotModelSection />
      <LeedsSection />
      <PartnerFormSection />
    </>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function CTECHero() {
  return (
    <section className="bg-brand-navy min-h-[70vh] flex flex-col justify-center pt-16">
      <div className="container-content py-24 lg:py-32">
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-coral" />
          <span className="text-white/60 text-sm font-medium uppercase tracking-widest">
            For CTECs and college decision-makers
          </span>
        </div>

        <h1 className="text-display-xl font-black text-white mb-8 max-w-3xl leading-tight">
          Your KPIs.
          <br />
          <span className="text-brand-coral">Our engine.</span>
        </h1>

        <p className="text-white/65 text-xl leading-relaxed max-w-2xl mb-12">
          Trade Jumpstart embeds Checkatrade&apos;s employer network into your enrolment journey.
          You get a working employer engagement infrastructure. Your apprentices get careers.
          We build the pipeline — you take the credit.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <TrackedCTA
            href="#partner"
            label="Submit expression of interest"
            section="ctec-hero"
            variant="primary"
            size="lg"
          >
            Submit expression of interest →
          </TrackedCTA>
          <TrackedCTA
            href="#how-it-works"
            label="See how it works"
            section="ctec-hero"
            variant="outline"
            size="lg"
          >
            See how it works
          </TrackedCTA>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/10 pt-10">
          {[
            { number: '10', label: 'CTECs in the network' },
            { number: '16,840', label: 'Apprentice starts per year' },
            { number: '50k+', label: 'Checkatrade employers' },
            { number: '100%', label: 'Employment outcome support' },
          ].map((stat) => (
            <div key={stat.label}>
              <span className="text-white font-black text-4xl block leading-none mb-2">
                {stat.number}
              </span>
              <span className="text-white/40 text-xs uppercase tracking-wide">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── What we provide ─────────────────────────────────────────────────────────

function WhatWeProvideSection() {
  return (
    <section className="bg-brand-grey section-py" id="what-we-provide">
      <div className="container-content">
        <div className="mb-14">
          <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
            What you get
          </p>
          <h2 className="text-display-lg font-black text-brand-navy max-w-2xl">
            Infrastructure, not promises.
          </h2>
          <p className="text-brand-navy/60 text-lg mt-4 max-w-xl leading-relaxed">
            Every element of Trade Jumpstart is operational or in active build. Nothing here is a
            concept — it&apos;s a working system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Employer matching service',
              items: [
                'Checkatrade member density mapped against your CTEC region',
                'Year-round introductions between apprentices and local employers',
                'Pre-screened matches by trade and proximity',
                'Placement tracking and outcome reporting',
              ],
            },
            {
              title: 'Checkatrade Games',
              items: [
                'A full-day skills competition event at your campus',
                'Trade challenges, employer speed-matching, profile activation',
                'Profile creation is the entry requirement — the funnel activates before the event starts',
                'First event: Leeds College of Building, w/c 29 June 2026',
              ],
            },
            {
              title: 'Apprentice journey infrastructure',
              items: [
                'Free Checkatrade profile for every enrolled apprentice',
                'TradeMore onboarding — job management platform, free',
                'Express access — supervised earning from Month 1',
                'Launch Kit at graduation — physical tools and workwear',
              ],
            },
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-lg p-8">
              <h3 className="text-brand-navy font-bold text-xl mb-6">{card.title}</h3>
              <ul className="space-y-3">
                {card.items.map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-coral flex-shrink-0 mt-2.5" />
                    <p className="text-brand-navy/65 text-sm leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── How it works ─────────────────────────────────────────────────────────────

function HowItWorksSection() {
  return (
    <section className="bg-white section-py" id="how-it-works">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
              How it works
            </p>
            <h2 className="text-display-md font-black text-brand-navy mb-6">
              What your college actually needs to do.
            </h2>
            <p className="text-brand-navy/60 text-lg leading-relaxed">
              Very little. That&apos;s the point. We don&apos;t need your staff to run extra sessions,
              manage new software, or take on coordination work. We embed into what already happens.
            </p>
          </div>

          <div>
            <ol className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Partnership agreement',
                  body: 'A simple letter of intent. We don\'t need a procurement process or formal contract to get started. The pilot at Leeds ran on a handshake.',
                  effort: 'Your time: 2 hours',
                },
                {
                  step: '02',
                  title: 'Enrolment integration',
                  body: 'We add a single step to your existing enrolment journey — apprentices claim their free profile via a Checkatrade-branded QR code or link. No new system for your staff.',
                  effort: 'Your time: 1 meeting',
                },
                {
                  step: '03',
                  title: 'Employer matching briefing',
                  body: 'We brief your employer engagement team on the matching process. They tell us about existing employer relationships. We take it from there.',
                  effort: 'Your time: 1 hour',
                },
                {
                  step: '04',
                  title: 'Checkatrade Games scheduling',
                  body: 'Pick a date in our calendar. We book the venue, run the event, and provide all materials. Your team show up and represent the college.',
                  effort: 'Your time: Event attendance',
                },
                {
                  step: '05',
                  title: 'Ongoing: data and reporting',
                  body: 'Monthly placement reports. Outcome data formatted for your funding body. Everything you need for Ofsted evidence.',
                  effort: 'Your time: Review only',
                },
              ].map((step) => (
                <li key={step.step} className="flex gap-6">
                  <span className="text-brand-coral font-black text-3xl leading-none flex-shrink-0 w-10">
                    {step.step}
                  </span>
                  <div>
                    <p className="text-brand-navy font-bold text-lg mb-2">{step.title}</p>
                    <p className="text-brand-navy/55 text-sm leading-relaxed mb-2">{step.body}</p>
                    <span className="inline-block bg-brand-grey text-brand-navy/60 text-xs font-medium px-3 py-1 rounded-full">
                      {step.effort}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Pilot model ─────────────────────────────────────────────────────────────

function PilotModelSection() {
  return (
    <section className="bg-brand-coral section-py bg-stripe">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-display-md font-black text-white mb-6">
              The pilot model: prove it before you commit.
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              No college signs up to a full rollout on faith. The Trade Jumpstart pilot model is
              designed so you can see results before you make any lasting commitment.
            </p>
            <p className="text-white/80 text-base leading-relaxed mb-10">
              Leeds College of Building ran the first pilot in Q2 2026. 50–100 apprentice
              placements. A fully operational Checkatrade Games event. Employer matching live.
              The playbook is written — now we replicate it.
            </p>
            <TrackedCTA
              href="#partner"
              label="Start your pilot conversation"
              section="pilot-model"
              variant="secondary"
              size="lg"
            >
              Start the conversation →
            </TrackedCTA>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { number: 'Q2', label: 'Leeds pilot complete', sub: 'Playbook proven' },
              { number: 'Q3', label: 'Four new CTECs', sub: 'Before Sept enrolment' },
              { number: 'Q4', label: 'Full network', sub: '10 colleges live' },
              { number: '2027', label: 'Phase 2', sub: 'Portal + matching directory' },
            ].map((item) => (
              <div key={item.label} className="bg-white/15 rounded-lg p-6">
                <span className="text-white font-black text-4xl block leading-none mb-2">
                  {item.number}
                </span>
                <p className="text-white font-semibold text-sm">{item.label}</p>
                <p className="text-white/60 text-xs mt-1">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Leeds case study ─────────────────────────────────────────────────────────

function LeedsSection() {
  return (
    <section className="bg-brand-navy section-py" id="leeds">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <p className="text-brand-coral text-sm font-semibold uppercase tracking-widest mb-4">
              Live pilot
            </p>
            <h2 className="text-display-md font-black text-white mb-6">
              Leeds College of Building.
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-8">
              The first CTEC partnership. Leeds College of Building is the anchor institution for
              Trade Jumpstart — the college where we built and tested every element of the programme
              before rolling out nationally.
            </p>
            <p className="text-white/65 text-base leading-relaxed mb-10">
              Checkatrade Games at Leeds: week commencing 29 June 2026. Every LCB apprentice
              can enter. Profile creation is the entry requirement. Employer speed-matching on the day.
              Skills competition by trade. This is what Trade Jumpstart looks like at scale.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-white/10 text-white/70 text-sm font-medium px-4 py-2 rounded-full">
                Leeds, Yorkshire
              </span>
              <span className="bg-white/10 text-white/70 text-sm font-medium px-4 py-2 rounded-full">
                Q2 2026 pilot
              </span>
              <span className="bg-brand-coral/20 text-brand-coral text-sm font-semibold px-4 py-2 rounded-full">
                Games: 29 June 2026
              </span>
            </div>
          </div>

          {/* Stats card */}
          <div className="bg-brand-navy-light rounded-lg p-8 lg:p-10">
            <h3 className="text-white font-bold text-xl mb-8">Pilot targets</h3>
            <div className="space-y-6">
              {[
                { metric: '50–100', label: 'Apprentice placements', detail: 'Employer matches in the first cohort' },
                { metric: '1', label: 'Checkatrade Games event', detail: 'Full-day competition at LCB campus' },
                { metric: '100%', label: 'Enrolment coverage', detail: 'Every new LCB apprentice offered a free profile' },
                { metric: 'Q3', label: 'Playbook ready', detail: 'Documented and transferable to the next four CTECs' },
              ].map((item) => (
                <div key={item.label} className="flex gap-5 items-start">
                  <span className="text-brand-coral font-black text-3xl leading-none flex-shrink-0 w-20">
                    {item.metric}
                  </span>
                  <div>
                    <p className="text-white font-semibold text-base">{item.label}</p>
                    <p className="text-white/40 text-sm mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Partner form ─────────────────────────────────────────────────────────────

function PartnerFormSection() {
  return (
    <section className="bg-brand-navy-dark section-py" id="partner">
      <div className="container-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: copy */}
          <div>
            <h2 className="text-display-md font-black text-white mb-6">
              Express your interest.
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-8">
              Tell us about your college and your current employer engagement challenges.
              We&apos;ll come back within two working days with a proposal for how Trade Jumpstart
              would work at your CTEC.
            </p>

            <div className="space-y-5 mb-10">
              {[
                {
                  title: 'No commitment required',
                  body: 'An expression of interest is the start of a conversation, not a contract.',
                },
                {
                  title: 'We come to you first',
                  body: 'Before you commit anything, we\'ll visit your campus, meet your team, and show you the Leeds results.',
                },
                {
                  title: 'Pilot-first approach',
                  body: 'Start with one cohort. Prove the model. Then decide whether to expand.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-6 h-6 rounded bg-brand-coral/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                      <path d="M2 6l3 3 5-5" stroke="#FF3B2F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                    <p className="text-white/45 text-sm mt-0.5 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-8">
              <p className="text-white/40 text-sm">
                Prefer a call first?{' '}
                {/* TODO: Replace with actual booking link (Calendly or equivalent) */}
                <a
                  href="mailto:ctec@tradejumpstart.com"
                  className="text-white/70 hover:text-white underline transition-colors"
                >
                  Email us to schedule
                </a>
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div>
            <CTECForm />
          </div>
        </div>
      </div>
    </section>
  )
}
