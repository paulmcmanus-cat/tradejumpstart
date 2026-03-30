// ChapterBreak — the full-bleed coral section dividers that mirror the deck's
// bold "WHY / WHAT / HOW" chapter slides. These are purely decorative/structural;
// they create the visual rhythm that alternates through the page.

interface ChapterBreakProps {
  chapter: string      // e.g. "WHY", "WHAT", "HOW"
  title: string        // the actual headline
  description?: string // optional supporting text
}

export default function ChapterBreak({ chapter, title, description }: ChapterBreakProps) {
  return (
    <section className="bg-brand-coral py-20 lg:py-28 px-4 sm:px-6">
      <div className="max-w-content mx-auto grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 items-center">
        {/* Left: Chapter label — large, heavy, decorative */}
        <div>
          <span className="text-white/25 font-black text-display-2xl leading-none block select-none">
            {chapter}
          </span>
        </div>
        {/* Right: Headline and description */}
        <div>
          <h2 className="text-white font-black text-display-xl mb-4 leading-tight">
            {title}
          </h2>
          {description && (
            <p className="text-white/80 text-xl leading-relaxed max-w-xl">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
