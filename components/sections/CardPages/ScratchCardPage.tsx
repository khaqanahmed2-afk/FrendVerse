'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'
import ScratchCard from '../../ui/ScratchCard'

export default function ScratchCardPage({ card, onNext }: { card: any; onNext: () => void }) {
  const [revealed, setRevealed] = useState(false)
  const secretMessage = card.message_2 || 'You mean the world to me.'

  return (
    <ExperienceShell tone="peach" className="flex flex-col items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-sm text-center">
        <p className="font-hand text-lg text-[#C68A46]">a hidden secret</p>
        <p className="mt-2 text-sm text-[#7A5D45]">{revealed ? 'unlocked' : 'scratch to reveal, with your finger or mouse'}</p>

        <div className="mt-6 aspect-[4/3] w-full">
          <ScratchCard onComplete={() => setRevealed(true)} threshold={55}>
            <div className="flex h-full w-full items-center justify-center rounded-[22px] bg-[#FFFCF5] p-6 text-center shadow-inner">
              <p className="font-heading text-2xl leading-relaxed text-[#C68A46]">{secretMessage}</p>
            </div>
          </ScratchCard>
        </div>

        {revealed && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-8">
            <ExperienceButton onClick={onNext}>Continue the story</ExperienceButton>
          </motion.div>
        )}
      </motion.div>
    </ExperienceShell>
  )
}
