'use client'

import { motion } from 'framer-motion'
import { playButtonTap } from './SoundEngine'

interface PageProgressProps {
  total: number
  current: number
  onNavigate?: (index: number) => void
}

export default function PageProgress({ total, current, onNavigate }: PageProgressProps) {
  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center pb-6 pointer-events-none z-40">
      <div className="glass-white px-4 py-2.5 rounded-full flex gap-2 pointer-events-auto shadow-soft">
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
              className="relative py-2 focus:outline-none"
              aria-label={`Go to page ${idx + 1}`}
              aria-current={isActive ? 'true' : undefined}
            >
              {/* Background pill */}
              <div 
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive ? 'w-6 bg-[#D4A373]' : 'bg-[rgba(255,255,255,0.4)] hover:bg-[rgba(255,255,255,0.7)]'
                }`}
              />
              
              {/* Active glow */}
              {isActive && (
                <motion.div
                  layoutId="active-dot"
                  className="absolute inset-y-2 left-0 right-0 rounded-full bg-[#D4A373] blur-[4px] opacity-60"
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
