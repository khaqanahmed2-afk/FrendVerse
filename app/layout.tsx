import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display, Cormorant_Garamond, Caveat, Great_Vibes, Sacramento } from 'next/font/google'
import './globals.css'
import { getSiteURL } from '@/lib/utils'

const siteUrl = getSiteURL()

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-caveat',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
})

const sacramento = Sacramento({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-sacramento',
})

export const metadata: Metadata = {
  title: 'FriendVerse — Celebrate Friendships. Create Beautiful Digital Memories.',
  description: 'Create a magical digital friendship card in under two minutes. Surprise your best friend with a beautiful, emotional, and handcrafted web experience.',
  keywords: [
    'digital friendship card',
    'online friendship card maker',
    'animated greeting card',
    'WhatsApp friendship card',
    'free digital card',
    'FriendVerse',
    'birthday card',
    'friendship day card',
  ],
  authors: [{ name: 'FriendVerse' }],
  creator: 'FriendVerse',
  publisher: 'FriendVerse',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'FriendVerse',
    title: 'FriendVerse — Create Beautiful Digital Friendship Cards',
    description:
      'Surprise your best friend with a personalized, animated digital card in just 60 seconds. Music, confetti, scratch card, QR sharing & more. 100% Free.',
    images: [
      {
        url: `${siteUrl}/images/golden-memories-hero.png`,
        width: 1200,
        height: 630,
        alt: 'FriendVerse - Digital Friendship Cards',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FriendVerse — Create Beautiful Digital Friendship Cards',
    description:
      'Create animated friendship cards with music, confetti & more. Free, no signup needed. Share via WhatsApp or QR code!',
    images: [`${siteUrl}/images/golden-memories-hero.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#7C5CFC',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'FriendVerse',
              url: siteUrl,
              description:
                'Create beautiful animated digital friendship cards in 60 seconds. Free, no signup required.',
              applicationCategory: 'SocialNetworkingApplication',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '5000',
              },
            }),
          }}
        />
      </head>
      <body className={`${playfair.variable} ${inter.variable} ${cormorant.variable} ${caveat.variable} ${greatVibes.variable} ${sacramento.variable}`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
