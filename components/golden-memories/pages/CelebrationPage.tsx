'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, RotateCcw, Heart } from 'lucide-react'
import { cardContent } from '@/lib/card-content'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import { GoldenConfetti } from '../ui/GoldenConfetti'
import { playFirework, playCameraShutter, playGoldenChime, playBookClose } from '@/components/ui/SoundEngine'

/**
 * Page 11 — Celebration (Final)
 * Premium Redesign: Dynamic typography scaling, responsive flex buttons, cinematic background.
 */
export default function CelebrationPage({
  card,
  onReplay,
  memoryCount = 11,
}: {
  card: any
  onReplay: () => void
  memoryCount?: number
}) {
  const content = cardContent(card)
  const [phase, setPhase] = useState<'closing' | 'reveal' | 'complete'>('closing')

  useEffect(() => {
    // Phase 1: Book closing
    playBookClose()
    const t1 = setTimeout(() => {
      setPhase('reveal')
      playGoldenChime()
    }, 1500)

    // Phase 2: Reveal
    const t2 = setTimeout(() => {
      setPhase('complete')
      playFirework()
    }, 3000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  const shareCard = async () => {
    playCameraShutter()
    const url = typeof window !== 'undefined' ? window.location.href : ''
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${content.sender}'s friendship card for ${content.recipient}`,
          text: `A beautiful friendship card from ${content.sender}. Open it to experience the memories! ✨`,
          url,
        })
      } catch { /* user cancelled */ }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard?.writeText(url)
    }
  }

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen text-center relative overflow-hidden bg-[#FFF9F2]">
      {/* Confetti — only after complete */}
      {phase === 'complete' && <GoldenConfetti count={30} />}

      {/* Premium Background Enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute w-[100vw] h-[100vw] max-w-[800px] max-h-[800px] bg-[#E6C76D]/15 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.04]" />
      </div>

      <div className="w-full max-w-lg mx-auto flex flex-col items-center relative z-10 px-2">
        <AnimatePresence mode="wait">
          {phase === 'closing' && (
            /* Phase 1: Scrapbook closing */
            <motion.div
              key="closing"
              className="flex flex-col items-center justify-center"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 0.85, opacity: 0.8 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Book illustration */}
              <div
                className="w-[200px] sm:w-[240px] h-[140px] sm:h-[160px] rounded-lg sm:rounded-xl shadow-[0_20px_50px_rgba(92,64,51,0.2)] relative"
                style={{
                  background: 'linear-gradient(135deg, #FDF7ED 0%, #E8D4A8 100%)',
                  perspective: '800px',
                }}
              >
                {/* Book spine */}
                <div className="absolute left-0 top-0 bottom-0 w-4 rounded-l-xl" style={{ background: '#C99A2E' }} />
                {/* Pages */}
                <motion.div
                  className="absolute inset-y-1.5 left-4 right-1.5 rounded-r-sm bg-[#FFFDF8] origin-left shadow-inner"
                  animate={{ rotateY: [0, -90] }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                />
              </div>
              <p className="mt-8 font-hand text-[17px] sm:text-lg text-[#4A4A4A] tracking-wide">closing your scrapbook...</p>
            </motion.div>
          )}

          {(phase === 'reveal' || phase === 'complete') && (
            /* Phase 2 & 3: Reveal */
            <motion.div
              key="reveal"
              className="flex flex-col items-center w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Golden lock */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-[72px] sm:w-[84px] h-[72px] sm:h-[84px] rounded-full flex items-center justify-center mb-8"
                style={{
                  background: 'linear-gradient(135deg, #C99A2E, #E6C76D)',
                  boxShadow: '0 12px 35px rgba(201, 154, 46, 0.4)',
                }}
              >
                <Heart size={32} className="text-white drop-shadow-md" fill="white" />
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="font-serif-elegant font-bold text-[#2F2A27] leading-[1.1] sm:leading-[1.15]"
                style={{ fontSize: 'clamp(36px, 8vw, 64px)' }}
              >
                Here&apos;s To Our <br/>
                <span className="bg-gradient-to-r from-[#C99A2E] to-[#E6C76D] bg-clip-text text-transparent">Beautiful</span>
                {' '}Friendship
              </motion.h1>

              {/* Names */}
              <motion.p
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-6 font-hand text-[#C99A2E] drop-shadow-sm leading-tight px-4 break-words"
                style={{ fontSize: 'clamp(28px, 6vw, 40px)' }}
              >
                {content.sender} & {content.recipient}
              </motion.p>

              {/* Memory counter */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.9 }}
                className="mt-6 text-[14px] sm:text-[15px] text-[#4A4A4A] flex items-center gap-2 uppercase tracking-widest font-semibold"
              >
                {memoryCount} beautiful moments collected{' '}
                <Heart size={14} className="text-[#C99A2E] fill-[#C99A2E]" />
              </motion.p>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="mt-12 flex flex-col gap-4 w-full max-w-sm sm:max-w-md"
              >
                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <GoldenButton onClick={shareCard} className="w-full sm:flex-1 justify-center">
                    <Share2 size={18} />
                    <span>Share</span>
                  </GoldenButton>
                  <GoldenButton onClick={onReplay} variant="outline" className="w-full sm:flex-1 justify-center bg-white/50 backdrop-blur-sm">
                    <RotateCcw size={18} />
                    <span>Replay</span>
                  </GoldenButton>
                </div>

                {/* Create Your Own CTA */}
                <div className="flex flex-col items-center gap-2 w-full mt-1">
                  <GoldenButton
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        window.location.href = '/'
                      }
                    }}
                    className="w-full justify-center shadow-[0_10px_25px_rgba(201,154,46,0.4)] hover:scale-[1.02] hover:shadow-[0_14px_35px_rgba(201,154,46,0.55)] transition-all duration-300"
                  >
                    <span>✨ Create Your Own</span>
                  </GoldenButton>
                  <p className="text-[12px] sm:text-[13px] text-[#6E6E6E] font-medium tracking-wide">
                    Create your own friendship card in under 60 sec.
                  </p>
                </div>
              </motion.div>

              {/* Footer */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 1.5 }}
                className="mt-16 text-[12px] sm:text-[13px] text-[#4A4A4A] tracking-wider uppercase"
              >
                Made with ❤️ by FriendVerse
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GoldenShell>
  )
}
