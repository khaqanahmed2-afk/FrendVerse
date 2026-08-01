import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import CardExperience from '@/components/sections/CardExperience'
import { getSiteURL } from '@/lib/utils'

const siteUrl = getSiteURL()

interface CardPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CardPageProps): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  
  const { data: card } = await supabase
    .from('cards')
    .select('friend_name, your_name')
    .eq('slug', slug)
    .single()

  const friendName = card?.friend_name || 'Friend'
  const yourName = card?.your_name || 'Someone special'
  const title = `A Special Memory for ${friendName} | FriendVerse`
  const description = `${yourName} created a personalized digital friendship memory card for ${friendName} on FriendVerse.`
  const cardUrl = `${siteUrl}/card/${slug}`

  return {
    title,
    description,
    alternates: {
      canonical: cardUrl,
    },
    openGraph: {
      title,
      description,
      url: cardUrl,
      type: 'article',
      images: [
        {
          url: `${siteUrl}/images/golden-memories-hero.png`,
          width: 1200,
          height: 630,
          alt: `Friendship card for ${friendName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/images/golden-memories-hero.png`],
    },
  }
}

export default async function CardPage({ params }: CardPageProps) {
  const { slug } = await params
  const supabase = await createClient()
  
  const { data: card, error } = await supabase
    .from('cards')
    .select('*, templates (slug)')
    .eq('slug', slug)
    .single()

  if (error || !card) {
    notFound()
  }

  return <CardExperience card={card} />
}
