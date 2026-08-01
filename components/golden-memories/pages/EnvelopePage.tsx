'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cardContent } from '@/lib/card-content'
import GoldenShell from '../ui/GoldenShell'
import WaxSeal from '../ui/WaxSeal'
import { playEnvelopeOpen } from '@/components/ui/SoundEngine'

/**
 * Page 2 — Envelope Page
 * Emotional goal: SURPRISE — "Oh wow, it opens!"
 * Premium Redesign: Perfect centering, responsive sizing, safe areas.
 */
export default function EnvelopePage({ card, onNext }: { card: any; onNext: () => void }) {
  const [opened, setOpened] = useState(false)
  const content = cardContent(card)

  const handleOpen = () => {
    if (opened) return
    setOpened(true)
    playEnvelopeOpen()
    if ('vibrate' in navigator) navigator.vibrate([10, 40, 10])
    setTimeout(onNext, 1200)
  }

  return (
    <GoldenShell className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 relative overflow-hidden">
      
      <div className="w-full max-w-lg mx-auto flex flex-col items-center relative z-10">
        {/* Instruction */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: opened ? 0 : 1, y: opened ? -10 : 0 }}
          className="font-hand text-[22px] text-[#4A4A4A] mb-8 sm:mb-12 tracking-wide"
        >
          tap to open ✉️
        </motion.p>

        {/* Envelope Container */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpen()
          }}
          aria-label="Open the envelope"
          className="relative w-[85vw] max-w-[320px] sm:max-w-[360px] cursor-pointer bg-transparent border-none outline-none group"
        >
          {/* Envelope body */}
          <div className="relative aspect-[3/2] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
            {/* Back */}
            <div
              className="absolute inset-0 rounded-xl sm:rounded-2xl gm-craft"
              style={{
                boxShadow: '0 20px 50px rgba(92, 64, 51, 0.15), inset 0 1px 0 rgba(255,255,255,0.4)',
              }}
            />

            {/* Flap (triangle) — lifts on open */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[52%] origin-top rounded-t-xl sm:rounded-t-2xl z-20 drop-shadow-md"
              style={{
                background: 'linear-gradient(180deg, #FDF7ED 0%, #F5E6D3 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
              animate={{
                rotateX: opened ? 180 : 0,
                opacity: opened ? 0.6 : 1,
                zIndex: opened ? 0 : 20,
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Wax seal — centered on flap */}
            <motion.div 
              className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
              animate={{ opacity: opened ? 0 : 1, scale: opened ? 0.8 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <WaxSeal onBreak={handleOpen} size={56} className="sm:scale-110 drop-shadow-lg" />
            </motion.div>

            {/* Letter peeking out when opened */}
            <motion.div
              initial={{ y: 0, opacity: 0 }}
              animate={opened ? { y: -50, opacity: 1 } : { y: 0, opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 bottom-3 sm:bottom-4 rounded-lg sm:rounded-xl bg-[#FFFDF8] shadow-lg flex items-center justify-center z-10 border border-[#E7C76A]/20"
            >
              <p className="font-hand text-[17px] sm:text-lg text-[#C99A2E] tracking-wide">A note for you...</p>
            </motion.div>
          </div>
        </div>

        {/* Sender note */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: opened ? 0 : 0.6, y: opened ? 10 : 0 }}
          transition={{ delay: 0.2 }}
          className="mt-10 sm:mt-12 text-[13px] text-[#4A4A4A] font-medium tracking-wide uppercase"
        >
          A note from {content.sender} is waiting inside
        </motion.p>
      </div>

      {/* Decorative pressed flower — static */}
      <svg
        aria-hidden="true"
        className="absolute bottom-[15%] right-[5%] w-10 h-10 sm:w-14 sm:h-14 opacity-20 pointer-events-none"
        viewBox="0 0 48 48"
      >
        <circle cx="24" cy="16" r="5" fill="#C99A2E" />
        <ellipse cx="16" cy="20" rx="4" ry="6" fill="#7A8B6F" transform="rotate(-30 16 20)" />
        <ellipse cx="32" cy="20" rx="4" ry="6" fill="#7A8B6F" transform="rotate(30 32 20)" />
        <line x1="24" y1="21" x2="24" y2="44" stroke="#7A8B6F" strokeWidth="1.5" />
      </svg>
    </GoldenShell>
  )
}
