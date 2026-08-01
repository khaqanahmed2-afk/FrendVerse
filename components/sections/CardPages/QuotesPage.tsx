'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'
import { PaperCard } from '../../ui/PaperCard'

export default function QuotesPage({ card, onNext }: { card?: any; onNext: () => void }) {
  const quotes = [
    card?.quote_1 || 'True friends are never apart, maybe in distance but never in heart.',
    card?.quote_2 || 'A good friend knows all your stories. A best friend helped you write them.',
  ]

  return (
    <ExperienceShell tone="peach" className="flex flex-col items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-md">
        <p className="mb-6 text-center font-hand text-lg text-[#C68A46]">words to hold on to</p>
        <div className="space-y-5">
          {quotes.map((quote, idx) => (
            <PaperCard key={idx} rotate={idx % 2 ? 1.5 : -1.5} tape={idx === 0} className="text-center">
              <Quote size={16} className="mx-auto mb-3 text-[#E4A6A0]" />
              <p className="font-heading text-xl leading-relaxed text-[#3A2E28]">{quote}</p>
            </PaperCard>
          ))}
        </div>
        <div className="mt-8 text-center">
          <ExperienceButton onClick={onNext}>Continue the story</ExperienceButton>
        </div>
      </motion.div>
    </ExperienceShell>
  )
}
