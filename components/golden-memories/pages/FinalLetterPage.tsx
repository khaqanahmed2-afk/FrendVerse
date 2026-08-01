'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cardContent } from '@/lib/card-content'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import NotebookPage from '../ui/NotebookPage'
import TypingEffect from '../ui/TypingEffect'

/**
 * Page 10 — Final Letter
 * Premium Redesign: Perfect spacing, responsive typography, mirror WelcomeLetter style.
 */
export default function FinalLetterPage({ card, onNext }: { card: any; onNext: () => void }) {
  const content = cardContent(card)
  const [typingDone, setTypingDone] = useState(false)

  const finalMessage = content.final

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen relative overflow-hidden bg-[#FFF9F2]">
      {/* Premium Background Enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute w-[100vw] h-[100vw] max-w-[800px] max-h-[800px] bg-[#E6C76D]/10 rounded-full blur-[90px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.03]" />
      </div>

      <div className="w-full max-w-2xl mx-auto flex flex-col items-center relative z-10">
        
        {/* Small label */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center text-[10px] sm:text-xs font-serif-elegant font-bold tracking-[0.3em] uppercase text-[#C99A2E] mb-6"
        >
          A Letter From My Heart
        </motion.p>

        <NotebookPage className="relative w-full shadow-lg">
          {/* Decorative pressed flower — top right, static */}
          <svg
            aria-hidden="true"
            className="absolute top-4 right-4 w-10 h-10 sm:w-14 sm:h-14 opacity-20 pointer-events-none"
            viewBox="0 0 40 40"
          >
            <circle cx="20" cy="12" r="4" fill="#C99A2E" />
            <ellipse cx="14" cy="16" rx="3" ry="5" fill="#7A8B6F" transform="rotate(-25 14 16)" />
            <ellipse cx="26" cy="16" rx="3" ry="5" fill="#7A8B6F" transform="rotate(25 26 16)" />
            <line x1="20" y1="16" x2="20" y2="38" stroke="#7A8B6F" strokeWidth="1.5" />
          </svg>

          {/* Golden tape — sparse decoration */}
          <span aria-hidden="true" className="gm-tape gm-tape-gold absolute -top-4 sm:-top-5 left-16 sm:left-24 rotate-3 drop-shadow-sm" />

          {/* The message — typing effect */}
          <div className="min-h-[200px] sm:min-h-[280px] px-2 sm:px-4 mt-6 sm:mt-8">
            <TypingEffect
              text={finalMessage}
              className="text-[#4A4A4A]/90 font-hand tracking-wide leading-[1.8] sm:leading-[2.2] break-words whitespace-pre-wrap"
              style={{ fontSize: 'clamp(20px, 5vw, 26px)' }}
              speed={50}
              onComplete={() => setTypingDone(true)}
            />
          </div>

          {/* Signature — appears after typing */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={typingDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-12 sm:mt-16 border-t border-dashed border-[#C99A2E]/20 pt-6 sm:pt-8 flex flex-col items-end px-2 sm:px-4"
          >
            <p className="text-[13px] font-serif-elegant text-[#4A4A4A]/60 mb-2 italic">forever yours,</p>
            <p className="font-signature text-[#C99A2E] drop-shadow-sm truncate max-w-full" style={{ fontSize: 'clamp(36px, 8vw, 56px)' }}>
              {content.sender}
            </p>
          </motion.div>
        </NotebookPage>

        {/* Continue — appears after typing */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={typingDone ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-10 pb-16 sm:pb-20 w-full px-4 sm:px-0"
        >
          <GoldenButton onClick={onNext}>Ready?</GoldenButton>
        </motion.div>
      </div>
    </GoldenShell>
  )
}
