import type { Metadata } from 'next'
import { getSiteURL } from '@/lib/utils'

const siteUrl = getSiteURL()

export const metadata: Metadata = {
  title: 'Explore Templates | FriendVerse Digital Memory Cards',
  description: 'Browse our curated collection of interactive, animated friendship card templates. From Golden Memories to Scrapbooks, find the perfect design.',
  alternates: {
    canonical: `${siteUrl}/templates`,
  },
  openGraph: {
    title: 'Explore Friendship Templates | FriendVerse',
    description: 'Browse interactive, animated friendship card templates. Handcrafted designs for best friends.',
    url: `${siteUrl}/templates`,
  },
}

export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
