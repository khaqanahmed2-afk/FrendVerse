'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { cardContent } from '@/lib/card-content'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'
import { Confetti } from '../../ui/Confetti'

export default function CelebrationPage({ card, onNext }: { card: any; onNext: () => void }) {
  const content = cardContent(card)
  return (
    <ExperienceShell tone="night" className="flex items-center justify-center p-6 text-center">
      <Confetti count={28} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-md">
        <motion.div
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 12, delay: 0.1 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#E4A6A0] text-[#3A2E28] shadow-lg"
        >
          <Heart fill="currentColor" size={26} />
        </motion.div>
        <p className="font-hand text-lg text-[#D9A441]">a friendship worth celebrating</p>
        <h1 className="mt-3 font-heading text-4xl leading-tight text-[#FFFCF5] sm:text-5xl">
          Here's to <span className="text-[#E4A6A0]">your story.</span>
        </h1>
        <p className="mt-4 text-sm text-[#FFFCF5]/55">{content.sender} &amp; {content.recipient}</p>
        <div className="mt-9">
          <ExperienceButton onClick={onNext}>Keep this feeling</ExperienceButton>
        </div>
      </motion.div>
    </ExperienceShell>
  )
}
