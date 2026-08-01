'use client'

import { motion } from 'framer-motion'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import { playStickerPop } from '@/components/ui/SoundEngine'

const STICKERS = [
  { label: 'Coffee', emoji: '☕', color: '#8B6914' },
  { label: 'Camera', emoji: '📷', color: '#7A8B6F' },
  { label: 'Heart', emoji: '❤️', color: '#C4466B' },
  { label: 'Flower', emoji: '🌸', color: '#E8A0BF' },
  { label: 'Teddy', emoji: '🧸', color: '#A08070' },
  { label: 'Star', emoji: '⭐', color: '#C6A052' },
  { label: 'Butterfly', emoji: '🦋', color: '#7A8B6F' },
  { label: 'Ticket', emoji: '🎫', color: '#D4B876' },
  { label: 'Letter', emoji: '✉️', color: '#A08070' },
  { label: 'Notebook', emoji: '📓', color: '#8B6914' },
  { label: 'Music', emoji: '🎵', color: '#C4466B' },
  { label: 'Sparkle', emoji: '✨', color: '#C6A052' },
]

/**
 * Page 6 — Sticker Collection
 * Premium Redesign: Perfect grid spacing, enhanced touch targets, beautiful layout.
 */
export default function StickerPage({ card, onNext }: { card: any; onNext: () => void }) {
  const handleStickerTap = (idx: number) => {
    playStickerPop()
    if ('vibrate' in navigator) navigator.vibrate(5)
  }

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen relative overflow-hidden bg-[#FFF9F2]">
      {/* Premium Background Enhancements */}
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
          just for fun
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif-elegant font-bold text-[#2F2A27] mb-10 text-center"
          style={{ fontSize: 'clamp(28px, 6vw, 44px)' }}
        >
          Our Sticker Collection
        </motion.h2>

        {/* Cork board background */}
        <div
          className="w-full max-w-[380px] rounded-2xl p-5 sm:p-7 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.12)] border border-[#C99A2E]/20"
          style={{
            background: 'linear-gradient(145deg, #F5E6D3 0%, #E8D4A8 100%)',
          }}
        >
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {STICKERS.map((sticker, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  delay: 0.2 + i * 0.05,
                  type: 'spring',
                  stiffness: 300,
                  damping: 12,
                }}
                whileTap={{ scale: 1.3, rotate: 15 }}
                onClick={() => handleStickerTap(i)}
                className="aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer bg-[#FFFDF8]/80 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-white/60 p-1 hover:bg-white min-w-[44px] min-h-[44px] transition-colors"
                style={{ WebkitTapHighlightColor: 'transparent' }}
                aria-label={sticker.label}
              >
                <span className="text-2xl sm:text-[28px] drop-shadow-sm">{sticker.emoji}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1 }}
          className="mt-8 text-[15px] text-[#4A4A4A] font-hand tracking-wide"
        >
          tap them! they bounce 🤭
        </motion.p>

        <div className="mt-10 pb-10 w-full text-center px-4 sm:px-0">
          <GoldenButton onClick={onNext}>Continue the story</GoldenButton>
        </div>
      </div>
    </GoldenShell>
  )
}
