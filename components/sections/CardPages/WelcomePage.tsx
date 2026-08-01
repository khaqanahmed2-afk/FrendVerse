'use client'

import { motion } from 'framer-motion'
import { Feather } from 'lucide-react'
import { cardContent } from '@/lib/card-content'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'

export default function WelcomePage({ card, onNext }: { card: any; onNext: () => void }) {
  const content = cardContent(card)
  return (
    <ExperienceShell tone="night" className="flex items-center justify-center p-6 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="w-full max-w-md">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 160, damping: 14 }}
          className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#D9A441]/15 text-[#D9A441]"
        >
          <Feather size={22} />
        </motion.div>
        <p className="font-hand text-lg text-[#D9A441]">a memory, made for you</p>
        <h1 className="mt-3 font-heading text-4xl leading-tight text-[#FFFCF5] sm:text-5xl">
          For <span className="text-[#E4A6A0]">{content.recipient}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xs text-sm text-[#FFFCF5]/55">
          {content.sender} tucked something small and full of heart into this page.
        </p>
        <div className="mt-9">
          <ExperienceButton onClick={onNext}>Open your memory</ExperienceButton>
        </div>
      </motion.div>
    </ExperienceShell>
  )
}
