import type { Metadata } from 'next'
import { getSiteURL } from '@/lib/utils'

const siteUrl = getSiteURL()

export const metadata: Metadata = {
  title: 'Sign In / Sign Up | FriendVerse',
  description: 'Sign in to your FriendVerse account to create, manage, and share personalized digital memory cards.',
  alternates: {
    canonical: `${siteUrl}/auth`,
  },
  openGraph: {
    title: 'Sign In / Sign Up | FriendVerse',
    description: 'Sign in to create, manage, and share personalized digital memory cards.',
    url: `${siteUrl}/auth`,
  },
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
