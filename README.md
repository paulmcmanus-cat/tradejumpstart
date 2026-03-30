# Trade Jumpstart

The missing link between UK trade apprenticeships and the businesses that need them.

**tradejumpstart.com** — Powered by Checkatrade

---

## Stack

- **Next.js 14** (App Router) — SSR, API routes, OG image generation
- **TypeScript** — strict mode throughout
- **Tailwind CSS** — custom brand palette, utility-first
- **Vercel** — deployment target

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Full URL of the site (e.g. `https://tradejumpstart.com`) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 measurement ID (optional — see `app/layout.tsx`) |
| `FORM_SUBMISSION_EMAIL` | Notification email for form submissions (Phase 2) |
| `CHECKATRADE_API_KEY` | Checkatrade API key (Phase 2 — profile creation) |

## Project structure

```
app/
  layout.tsx              # Root layout — fonts, metadata, Nav, Footer
  page.tsx                # Homepage — all sections
  for-ctecs/page.tsx      # CTEC partnership page
  for-apprentices/page.tsx # Apprentice journey page
  api/forms/
    ctec/route.ts         # CTEC EOI form submission
    apprentice/route.ts   # Apprentice signup submission
    employer/route.ts     # Employer interest submission
  opengraph-image.tsx     # Dynamic OG image (1200x630)
  globals.css

components/
  layout/
    Nav.tsx               # Sticky nav with mobile menu
    Footer.tsx
  ui/
    TrackedCTA.tsx        # Analytics-instrumented CTA links
    ChapterBreak.tsx      # Full-bleed coral section dividers
  forms/
    CTECForm.tsx
    ApprenticeForm.tsx
    EmployerForm.tsx

lib/
  analytics.ts            # trackEvent / trackCTAClick / trackFormSubmit
  types.ts                # Shared TypeScript interfaces
  constants.ts            # CTEC network, programme stats, form options

hooks/
  useIntersectionObserver.ts  # Section visibility tracking hook
```

## Brand palette

| Token | Hex | Usage |
|---|---|---|
| `brand-navy` | `#0D1443` | Hero backgrounds, dark sections, nav |
| `brand-coral` | `#FF3B2F` | CTAs, highlights, chapter breaks |
| `brand-grey` | `#F5F5F3` | Light section backgrounds |
| `white` | `#FFFFFF` | Text on dark, light cards |

## Deployment

Deploy to Vercel. The domain is `tradejumpstart.com` — set `NEXT_PUBLIC_SITE_URL` accordingly.

```bash
vercel deploy
```

## Adding a new page

1. Create `app/[page-name]/page.tsx`
2. Export a `metadata` object with `title`, `description`, and `alternates.canonical`
3. Build sections as named functions within the file (or import from `components/`)
4. Add a link to `Nav.tsx` and `Footer.tsx`

## Phase 2 additions (planned)

- Apprentice profile creation flow (Checkatrade auth integration)
- Employer self-service matching directory
- Checkatrade Games event registration (per-CTEC, with countdown)
- CTEC partner portal (playbook docs, cohort data, outcome reporting)
- TradeMore onboarding flow

## Phase 3 additions (planned)

- Levy transfer calculator and facilitation flow
- Business readiness programme module access
- Community features (cohort peer groups, regional chapters)

---

Checkatrade. All rights reserved.
# tradejumpstart
