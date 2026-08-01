'use client'

import { motion } from 'framer-motion'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'
import { PaperCard } from '../../ui/PaperCard'

export default function FinalLetterPage({ card, onNext }: { card: any; onNext: () => void }) {
  const message = card.final_message || "Thank you for being part of my story. Let's make many more memories together."

  return (
    <ExperienceShell tone="light" className="flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-md">
        <PaperCard className="text-center">
          <p className="font-hand text-lg text-[#C68A46]">one last thing</p>
          <p className="mt-6 font-heading text-xl italic leading-relaxed text-[#3A2E28]">"{message}"</p>
        </PaperCard>
        <div className="mt-7 text-center">
          <ExperienceButton onClick={onNext}>Ready?</ExperienceButton>
        </div>
      </motion.div>
    </ExperienceShell>
  )
}
