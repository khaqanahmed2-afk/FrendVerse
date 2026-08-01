import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import CardExperience from '@/components/sections/CardExperience'

export default async function CardPage({ params }: { params: { slug: string } }) {
  // Await params in Next.js 15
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

  return (
    <CardExperience card={card} />
  )
}
