'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'

const COLORS = ['#C6A052', '#D4B876', '#F7E7CE', '#FDDCB5', '#E8D4A8']
const SHAPES = ['rect', 'circle', 'heart'] as const

/**
 * GoldenConfetti — Subtle gold/champagne confetti.
 * Used sparingly — only on celebration page.
 */
export function GoldenConfetti({ count = 20 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 3 + Math.random() * 2,
        color: COLORS[i % COLORS.length],
        rotate: Math.random() * 720 - 360,
        size: 5 + Math.random() * 5,
        shape: SHAPES[i % SHAPES.length],
        drift: (Math.random() - 0.5) * 40,
      })),
    [count]
  )

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0"
          style={{ left: `${p.x}%` }}
          initial={{ y: -20, opacity: 0, rotate: 0, x: 0 }}
          animate={{
            y: '110vh',
            opacity: [0, 1, 1, 0.8, 0],
            rotate: p.rotate,
            x: p.drift,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
          }}
        >
          {p.shape === 'circle' ? (
            <div className="rounded-full" style={{ width: p.size, height: p.size, backgroundColor: p.color }} />
          ) : p.shape === 'heart' ? (
            <svg width={p.size} height={p.size} viewBox="0 0 10 10">
              <path d="M5 9 C2 6 0 4 0 2.5 C0 1 1 0 2.5 0 C3.5 0 4.5 0.8 5 1.5 C5.5 0.8 6.5 0 7.5 0 C9 0 10 1 10 2.5 C10 4 8 6 5 9Z" fill={p.color} />
            </svg>
          ) : (
            <div className="rounded-[1px]" style={{ width: p.size * 0.7, height: p.size * 1.4, backgroundColor: p.color }} />
          )}
        </motion.span>
      ))}
    </div>
  )
}
