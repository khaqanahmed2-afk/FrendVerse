'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import ScrapbookCard from '../ui/ScrapbookCard'

const REASONS = [
  { emoji: '❤️', text: 'You always understand me without me having to explain.' },
  { emoji: '🌸', text: 'You never judge me, no matter what.' },
  { emoji: '✨', text: 'You always make me smile, even on my worst days.' },
  { emoji: '🌞', text: "You're my safe place in this chaotic world." },
  { emoji: '🦋', text: 'You celebrate my wins like they are yours.' },
  { emoji: '☕', text: 'Every moment with you feels like home.' },
]

/**
 * Page 5 — Reasons Why You're Amazing
 * Premium Redesign: Responsive cards, centered layout, elegant background.
 */
export default function ReasonsPage({ card, onNext }: { card: any; onNext: () => void }) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [allRevealed, setAllRevealed] = useState(false)

  const reasons = card?.reasons
    ? JSON.parse(card.reasons)
    : REASONS.slice(0, 4)

  const reveal = () => {
    if (currentIdx < reasons.length - 1) {
      setCurrentIdx((i) => i + 1)
    } else {
      setAllRevealed(true)
    }
  }

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen relative overflow-hidden bg-[#FFF9F2]">
      {/* Background Enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute w-[100vw] h-[100vw] max-w-[800px] max-h-[800px] bg-[#E6C76D]/10 rounded-full blur-[90px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.03]" />
      </div>

      <div className="w-full max-w-lg mx-auto flex flex-col items-center relative z-10">
        
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] sm:text-xs font-serif-elegant font-bold tracking-[0.3em] uppercase text-[#C99A2E] mb-4 text-center"
        >
          straight from the heart
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif-elegant font-bold text-[#2F2A27] mb-12 text-center"
          style={{ fontSize: 'clamp(28px, 6vw, 44px)' }}
        >
          Reasons Why You&apos;re Amazing
        </motion.h2>

        {/* Card stack */}
        <div className="w-[85vw] max-w-[340px] sm:max-w-[380px] relative flex justify-center" style={{ minHeight: 'clamp(240px, 35vh, 320px)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 40, scale: 0.95, rotate: -2 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: currentIdx % 2 ? 1.5 : -1.5 }}
              exit={{ opacity: 0, y: -40, scale: 0.95, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 220, damping: 25 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <ScrapbookCard
                tape={currentIdx % 2 === 0}
                tapeColor={currentIdx % 3 === 0 ? 'rose' : currentIdx % 3 === 1 ? 'olive' : 'gold'}
                rotate={0}
                className="w-full h-full flex flex-col justify-center items-center shadow-[0_15px_35px_-5px_rgba(0,0,0,0.1)]"
              >
                <div className="text-center py-6 px-4">
                  <span className="text-5xl sm:text-6xl mb-6 block drop-shadow-sm">{reasons[currentIdx].emoji}</span>
                  <p className="font-serif-elegant text-lg sm:text-xl leading-[1.8] text-[#4A4A4A]">
                    {reasons[currentIdx].text}
                  </p>
                </div>
              </ScrapbookCard>
            </motion.div>
          </AnimatePresence>

          {/* Stack hint — realistic cards behind */}
          {!allRevealed && currentIdx < reasons.length - 1 && (
            <>
              <div className="absolute top-[8px] left-[4px] right-[-4px] bottom-[-8px] bg-[#FFFDF8] rounded-[14px] -z-10 shadow-sm border border-[#4A4A4A]/5 rotate-1" />
              <div className="absolute top-[16px] left-[8px] right-[-8px] bottom-[-16px] bg-[#FFFDF8] rounded-[14px] -z-20 shadow-sm border border-[#4A4A4A]/5 -rotate-1 opacity-60" />
            </>
          )}
        </div>

        {/* Counter */}
        <motion.p
          key={`counter-${currentIdx}`}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 0.6, y: 0 }}
          className="mt-12 text-[15px] text-[#4A4A4A] font-hand tracking-widest"
        >
          {currentIdx + 1} of {reasons.length}
        </motion.p>

        {/* Action */}
        <div className="mt-8 pb-10 w-full text-center px-4 sm:px-0">
          {allRevealed ? (
            <GoldenButton onClick={onNext}>Continue the story</GoldenButton>
          ) : (
            <GoldenButton variant="outline" onClick={reveal}>Next reason</GoldenButton>
          )}
        </div>
      </div>
    </GoldenShell>
  )
}
