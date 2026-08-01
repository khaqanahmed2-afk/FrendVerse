'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { cardContent } from '@/lib/card-content'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { playEnvelopeOpen } from '../../ui/SoundEngine'

export default function EnvelopePage({ card, onNext }: { card: any; onNext: () => void }) {
  const [opened, setOpened] = useState(false)
  const content = cardContent(card)

  const open = () => {
    if (opened) return
    setOpened(true)
    playEnvelopeOpen()
    window.setTimeout(onNext, 1100)
  }

  return (
    <ExperienceShell tone="peach" className="flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="w-full max-w-sm text-center">
        <p className="font-hand text-lg text-[#C68A46]">tap to open</p>

        <button onClick={open} aria-label="Open the envelope" className="group relative mx-auto mt-8 block w-full cursor-pointer bg-transparent">
          <div className="relative aspect-[3/2]">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FBEADC] to-[#EFCBAA] shadow-[0_16px_36px_-14px_rgba(198,138,70,0.5)]" />
            <div
              className="absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-2xl bg-[#F3DABF] transition-transform duration-700 ease-in-out"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', transform: opened ? 'rotateX(180deg)' : 'rotateX(0deg)' }}
            />
            <motion.div
              animate={opened ? { opacity: 0, y: -10, scale: 0.7 } : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#A64549] text-[#FFF4E7] shadow-md"
            >
              <Heart size={18} fill="currentColor" />
            </motion.div>
          </div>
        </button>

        <p className="mt-8 text-sm text-[#7A5D45]">A note from {content.sender} is waiting inside</p>
      </motion.div>
    </ExperienceShell>
  )
}
