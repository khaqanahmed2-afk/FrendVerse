import type { Metadata } from 'next'
import { getSiteURL } from '@/lib/utils'

const siteUrl = getSiteURL()

export const metadata: Metadata = {
  title: 'Create Your Friendship Card | FriendVerse',
  description: 'Customize a personalized digital card for your best friend. Add custom messages, secret scratch cards, music, and interactive memories.',
  alternates: {
    canonical: `${siteUrl}/create`,
  },
  openGraph: {
    title: 'Create Your Friendship Card | FriendVerse',
    description: 'Customize a personalized digital card for your best friend in under 60 seconds.',
    url: `${siteUrl}/create`,
  },
}

export default function CreateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
