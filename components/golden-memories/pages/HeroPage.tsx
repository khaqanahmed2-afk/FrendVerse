'use client'

import { motion } from 'framer-motion'
import { cardContent } from '@/lib/card-content'
import GoldenShell from '../ui/GoldenShell'
import PolaroidFrame from '../ui/PolaroidFrame'
import { ArrowRight } from 'lucide-react'
import { playButtonTap } from '@/components/ui/SoundEngine'

/**
 * Page 1 — Hero Page
 * Redesigned for premium, balanced, mobile-first experience.
 */
export default function HeroPage({ card, onNext }: { card: any; onNext: () => void }) {
  const content = cardContent(card)

  const handleNext = () => {
    playButtonTap()
    if ('vibrate' in navigator) navigator.vibrate(8)
    onNext()
  }

  return (
    <GoldenShell className="flex flex-col items-center justify-center min-h-screen py-10 px-6 relative overflow-hidden">
      {/* Premium warm ivory paper background enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        {/* Radial glow behind the photo */}
        <div className="absolute w-[90vw] h-[90vw] max-w-[700px] max-h-[700px] bg-[#E7C76A]/15 rounded-full blur-[90px]" />
        {/* Soft vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.03]" />
      </div>

      <div className="w-full max-w-[800px] mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center gap-2 mb-6"
        >
          <span className="text-[#C99A2E] text-xl">♥</span>
          <p className="text-[10px] sm:text-xs font-serif-elegant font-bold tracking-[0.35em] uppercase text-[#4A4A4A]">
            A Gift Made With Love
          </p>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: 'easeOut' }}
          className="font-serif-elegant font-bold leading-tight tracking-wide text-[#2C2C2C] max-w-[800px] mx-auto"
          style={{ fontSize: 'clamp(36px, 6.5vw, 64px)' }}
        >
          Happy{' '}
          <span className="bg-gradient-to-r from-[#C99A2E] via-[#E7C76A] to-[#C99A2E] bg-clip-text text-transparent drop-shadow-sm">
            Friendship
          </span>{' '}
          Day
        </motion.h1>

        {/* Recipient name */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
          className="mt-4 md:mt-5 font-hand text-3xl md:text-4xl text-[#4A4A4A] tracking-wide text-center"
        >
          For you, {content.recipient} ✨
        </motion.p>

        {/* Polaroid preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.9, ease: 'easeOut' }}
          className="relative mt-10 mb-12 w-full max-w-[65vw] sm:max-w-[50vw] md:max-w-[40vw] lg:max-w-[320px] flex justify-center mx-auto"
        >
          {/* Subtle luxury decorations */}
          <div className="absolute -top-8 -left-10 text-[#C99A2E]/30 text-5xl rotate-[-25deg] pointer-events-none drop-shadow-sm">🌿</div>
          <div className="absolute -bottom-8 -right-10 text-[#C99A2E]/30 text-5xl rotate-[25deg] pointer-events-none drop-shadow-sm">🌿</div>
          
          <div className="absolute top-1/4 -right-10 text-[#C99A2E]/60 text-xl animate-pulse pointer-events-none">✨</div>
          <div className="absolute bottom-1/3 -left-10 text-[#C99A2E]/60 text-lg animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}>✨</div>
          <div className="absolute -top-4 right-1/4 text-[#C99A2E]/40 text-sm animate-bounce pointer-events-none" style={{ animationDuration: '3s' }}>♥</div>
          <div className="absolute bottom-[-10px] left-1/4 text-[#C99A2E]/40 text-xs animate-bounce pointer-events-none" style={{ animationDuration: '4s' }}>♥</div>
          
          {/* Soft Golden Glow around image */}
          <div className="absolute inset-0 bg-[#E7C76A]/25 blur-[45px] rounded-full pointer-events-none" />

          {/* Frame */}
          <div className="relative z-10 w-full">
            <PolaroidFrame
              src={card?.image_url_1 || '/images/golden-memories-hero.png'}
              caption={`${content.sender} & ${content.recipient}`}
              rotate={2.5}
              developing={true}
              className="!shadow-[0_20px_40px_-10px_rgba(0,0,0,0.18)] !bg-[#FAF8F5] !p-3 !pb-12"
            />
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <button 
            onClick={handleNext}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-3 min-h-[60px] px-10 py-4 rounded-[30px] bg-gradient-to-r from-[#C99A2E] to-[#E7C76A] text-white font-serif-elegant font-bold text-[17px] shadow-[0_8px_20px_rgba(201,154,46,0.35)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(201,154,46,0.5)] hover:-translate-y-1 focus:outline-none"
          >
            {/* Shine Animation */}
            <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmerSweep_2s_infinite_ease-in-out]" />
            <span className="relative z-10 tracking-wide drop-shadow-sm">Begin Our Journey</span>
            <ArrowRight className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 drop-shadow-sm" />
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.8, duration: 0.8, ease: 'easeOut' }}
          className="mt-6 flex flex-col items-center gap-1.5 pb-8"
        >
          <p className="text-[10px] text-[#4A4A4A] uppercase tracking-widest font-semibold">
            crafted by {content.sender}
          </p>
          <span className="text-[#C99A2E] text-[10px]">♥</span>
        </motion.div>
      </div>
    </GoldenShell>
  )
}
