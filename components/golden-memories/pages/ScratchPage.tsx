'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import ScratchCard from '@/components/ui/ScratchCard'
import { Check } from 'lucide-react'

const DEFAULT_SECRETS = [
  'You make every day brighter ☀️',
  "I'm so grateful for you 🌸",
  'Coffee is on me next time ☕',
  "You're one in a million ⭐",
  'Never change, okay? 🦋',
  'Friends forever & always ❤️',
]

/**
 * Page 7 — Scratch Cards
 * Premium Redesign: Responsive 2-col/3-col grid, better scratch area sizes, elegant background.
 */
export default function ScratchPage({ card, onNext }: { card: any; onNext: () => void }) {
  const secrets = card?.scratch_messages
    ? JSON.parse(card.scratch_messages)
    : [card?.hidden_message || DEFAULT_SECRETS[0], ...DEFAULT_SECRETS.slice(1)]

  const items = secrets.slice(0, 6)
  const [revealed, setRevealed] = useState<boolean[]>(Array(items.length).fill(false))

  const allRevealed = revealed.every(Boolean)

  const handleReveal = useCallback((idx: number) => {
    setRevealed((prev) => {
      const next = [...prev]
      next[idx] = true
      return next
    })
  }, [])

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen relative overflow-hidden bg-[#FFF9F2]">
      {/* Premium Background Enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute w-[100vw] h-[100vw] max-w-[800px] max-h-[800px] bg-[#E6C76D]/10 rounded-full blur-[90px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.03]" />
      </div>

      <div className="w-full max-w-xl mx-auto flex flex-col items-center relative z-10">
        
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] sm:text-xs font-serif-elegant font-bold tracking-[0.3em] uppercase text-[#C99A2E] mb-4 text-center"
        >
          hidden surprises
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif-elegant font-bold text-[#2F2A27] mb-2 text-center"
          style={{ fontSize: 'clamp(28px, 6vw, 44px)' }}
        >
          Scratch to Reveal ✨
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.2 }}
          className="text-[14px] sm:text-[15px] text-[#4A4A4A] mb-8 sm:mb-10 text-center"
        >
          {allRevealed ? 'All secrets unlocked!' : 'Use your finger or mouse to scratch'}
        </motion.p>

        {/* Responsive Grid: 2 cols on mobile, 3 on tablet+ */}
        <div className="w-[90vw] sm:w-[85vw] max-w-[480px] grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 px-2">
          {items.map((secret: string, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.08, type: 'spring', stiffness: 200 }}
              className="aspect-[3/4] relative shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08)] rounded-[18px] sm:rounded-2xl overflow-hidden"
            >
              {revealed[idx] ? (
                /* Revealed state */
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-full h-full bg-[#FFFDF8] flex flex-col items-center justify-center p-4 text-center border border-[#E6C76D]/30"
                >
                  <Check size={22} className="text-[#C99A2E] mb-3 drop-shadow-sm" />
                  <p className="font-hand text-[15px] sm:text-base text-[#4A4A4A] leading-snug">{secret}</p>
                </motion.div>
              ) : (
                /* Scratch card */
                <ScratchCard
                  onComplete={() => handleReveal(idx)}
                  threshold={40}
                >
                  <div className="flex h-full w-full items-center justify-center bg-[#FFFDF8] p-4 text-center border border-[#E6C76D]/30">
                    <p className="font-hand text-[15px] sm:text-base leading-snug text-[#C99A2E]">{secret}</p>
                  </div>
                </ScratchCard>
              )}
            </motion.div>
          ))}
        </div>

        {/* Counter */}
        <p className="mt-10 sm:mt-12 text-[14px] text-[#4A4A4A] font-hand tracking-widest uppercase opacity-60">
          {revealed.filter(Boolean).length} of {items.length} revealed
        </p>

        {/* Action */}
        <div className="mt-8 pb-10 w-full text-center px-4 sm:px-0">
          <GoldenButton variant={allRevealed ? 'primary' : 'outline'} onClick={onNext}>
            {allRevealed ? 'Continue the story' : 'Skip ahead'}
          </GoldenButton>
        </div>
      </div>
    </GoldenShell>
  )
}
