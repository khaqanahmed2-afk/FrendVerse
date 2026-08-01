'use client'

import { motion } from 'framer-motion'
import { cardContent } from '@/lib/card-content'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'
import { PaperCard } from '../../ui/PaperCard'

export default function LetterPage({ card, onNext }: { card: any; onNext: () => void }) {
  const content = cardContent(card)
  return (
    <ExperienceShell tone="light" className="flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-lg">
        <PaperCard className="sm:p-10">
          <p className="font-hand text-lg text-[#C68A46]">a note from {content.sender}</p>
          <h2 className="mt-3 font-heading text-3xl text-[#3A2E28] sm:text-4xl">Dear {content.greeting},</h2>
          <p className="mt-6 whitespace-pre-wrap text-base leading-8 text-[#3A2E28]/85">{content.letter}</p>
          <div className="mt-8 border-t border-dashed border-[#3A2E28]/12 pt-5">
            <p className="text-sm text-[#3A2E28]/45">with all my love,</p>
            <p className="mt-1 font-hand text-3xl text-[#C68A46]">{content.sender}</p>
          </div>
        </PaperCard>
        <div className="mt-7 text-center">
          <ExperienceButton onClick={onNext}>Continue the story</ExperienceButton>
        </div>
      </motion.div>
    </ExperienceShell>
  )
}
