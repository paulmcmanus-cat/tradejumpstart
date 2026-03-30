import type { Config } from 'tailwindcss'

// Brand palette extended into Tailwind — use these as the source of truth.
// Never hardcode hex values in component files; reference these tokens instead.
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0D1443',
          'navy-light': '#1a2160',
          'navy-dark': '#080d2e',
          coral: '#FF3B2F',
          'coral-dark': '#e0331f',
          'coral-light': '#ff6b62',
          grey: '#F5F5F3',
          'grey-mid': '#E8E8E5',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid display sizes — the brief calls for "massive bold type as design element"
        'display-2xl': ['clamp(3.5rem, 9vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        'display-xl': ['clamp(2.75rem, 6.5vw, 5.5rem)', { lineHeight: '0.94', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.0', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      // Tight grid for content sections — mirrors deck's generous spacing
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}

export default config
