import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import './globals.css'

// Load only the weights we actually use — keeps LCP fast
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-inter',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tradejumpstart.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Trade Jumpstart — Powered by Checkatrade',
    template: '%s | Trade Jumpstart',
  },
  description:
    'Trade Jumpstart connects UK trade apprentices with Checkatrade employers. Free profiles for apprentices. Vetted talent pipelines for businesses. The missing link in the CTEC system.',
  keywords: [
    'trade apprenticeship',
    'CTEC',
    'Checkatrade',
    'construction apprentice',
    'employer matching',
    'apprenticeship levy',
    'UK trades',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: siteUrl,
    siteName: 'Trade Jumpstart',
    title: 'Trade Jumpstart — Powered by Checkatrade',
    description:
      '29,000 learners. 10 colleges. The missing link between UK trade apprenticeships and the businesses that need them.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Trade Jumpstart — Powered by Checkatrade',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trade Jumpstart — Powered by Checkatrade',
    description:
      '29,000 learners. 10 colleges. The missing link between UK trade apprenticeships and the businesses that need them.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* TODO: Add GA4 script tag once NEXT_PUBLIC_GA_MEASUREMENT_ID is set */}
        {/*
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
          `}</Script>
        */}
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
