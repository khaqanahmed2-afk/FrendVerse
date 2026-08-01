'use client'

import { motion } from 'framer-motion'
import { playButtonTap } from '@/components/ui/SoundEngine'

/**
 * GoldenProgress — Bottom navigation dots for Golden Memories.
 * Warm gold active state, organic pill shapes.
 */
export default function GoldenProgress({
  total,
  current,
  onNavigate,
}: {
  total: number
  current: number
  onNavigate?: (index: number) => void
}) {
  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center pointer-events-none z-40">
      <div
        className="px-4 py-2.5 rounded-full flex gap-1.5 pointer-events-auto"
        style={{
          background: 'rgba(255, 252, 245, 0.8)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(198, 160, 82, 0.12)',
          boxShadow: '0 4px 16px rgba(92, 64, 51, 0.06)',
        }}
      >
        {Array.from({ length: total }).map((_, idx) => {
          const isActive = idx === current
          return (
            <button
              key={idx}
              onClick={() => {
                if (onNavigate && idx !== current) {
                  playButtonTap()
                  onNavigate(idx)
                }
              }}
              className="relative p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gm-gold/40 rounded-full"
              aria-label={`Go to page ${idx + 1}`}
              aria-current={isActive ? 'true' : undefined}
              style={{ minWidth: 32, minHeight: 32 }} // Touch target
            >
              <motion.div
                className="rounded-full"
                animate={{
                  width: isActive ? 24 : 8,
                  height: 8,
                  backgroundColor: isActive ? '#C6A052' : 'rgba(92, 64, 51, 0.15)',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
              {isActive && (
                <motion.div
                  layoutId="gm-active-dot"
                  className="absolute inset-y-1.5 left-1.5 right-1.5 rounded-full opacity-30"
                  style={{ backgroundColor: '#C6A052', filter: 'blur(4px)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
