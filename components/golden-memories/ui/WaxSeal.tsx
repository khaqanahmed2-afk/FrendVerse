'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { playSealBreak } from '@/components/ui/SoundEngine'

/**
 * WaxSeal — CSS-only wax seal with embossed heart.
 * Cracks into pieces when tapped.
 */
export default function WaxSeal({
  onBreak,
  size = 72,
  className = '',
  style,
}: {
  onBreak?: () => void
  size?: number
  className?: string
  style?: React.CSSProperties
}) {
  const [broken, setBroken] = useState(false)

  const handleTap = () => {
    if (broken) return
    setBroken(true)
    playSealBreak()
    if ('vibrate' in navigator) navigator.vibrate([15, 30, 15])
    onBreak?.()
  }

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size, ...style }}>
      <AnimatePresence>
        {!broken ? (
          <motion.button
            key="seal"
            onClick={handleTap}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            exit={{
              scale: [1, 1.1, 0],
              opacity: [1, 0.8, 0],
              rotate: [0, 5, -3],
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 rounded-full cursor-pointer"
            style={{
              background: 'radial-gradient(circle at 40% 35%, #C4466B, #8B2252 60%, #6B1A3F)',
              boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.15), inset 0 -3px 8px rgba(0,0,0,0.3), 0 4px 16px rgba(139, 34, 82, 0.3)',
            }}
            aria-label="Break the wax seal"
          >
            {/* Embossed heart */}
            <svg viewBox="0 0 24 24" className="w-1/3 h-1/3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="#FFD4E5"
              />
            </svg>
            {/* Gold shimmer line */}
            <div
              className="absolute top-1/2 left-1/4 right-1/4 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(198,160,82,0.4), transparent)' }}
            />
          </motion.button>
        ) : (
          /* Broken fragments */
          <>
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={`frag-${i}`}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: [0, (i % 2 ? 1 : -1) * (20 + Math.random() * 20)],
                  y: [0, 15 + Math.random() * 25],
                  opacity: [1, 0],
                  scale: [1, 0.5],
                  rotate: [0, (i % 2 ? 1 : -1) * (15 + Math.random() * 30)],
                }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute rounded-sm"
                style={{
                  width: size * 0.35,
                  height: size * 0.35,
                  top: i < 2 ? '10%' : '50%',
                  left: i % 2 === 0 ? '10%' : '55%',
                  background: 'radial-gradient(circle, #C4466B, #8B2252)',
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
