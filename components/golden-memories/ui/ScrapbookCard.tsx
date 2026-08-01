'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

/**
 * ScrapbookCard — Paper card with real 3D physics.
 * Bends, lifts, and shadow deepens on hover. Stitched dashed border.
 * Optional washi tape, paper clip, and rotation.
 */
export default function ScrapbookCard({
  children,
  tape = false,
  tapeColor = 'gold',
  rotate = 0,
  clip = false,
  className = '',
}: {
  children: ReactNode
  tape?: boolean
  tapeColor?: 'gold' | 'rose' | 'olive'
  rotate?: number
  clip?: boolean
  className?: string
}) {
  const tapeClass = tapeColor === 'rose' ? 'gm-tape-rose' : tapeColor === 'olive' ? 'gm-tape-olive' : 'gm-tape-gold'

  return (
    <motion.div
      style={{ rotate, transformStyle: 'preserve-3d', perspective: '800px' }}
      whileHover={{ rotate: 0, y: -4, boxShadow: '0 20px 50px rgba(92, 64, 51, 0.18)' }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={`relative gm-paper p-6 ${className}`}
    >
      {/* Washi tape */}
      {tape && (
        <span
          aria-hidden="true"
          className={`gm-tape ${tapeClass} -top-3 left-1/2 -translate-x-1/2 -rotate-2`}
        />
      )}

      {/* Paper clip */}
      {clip && (
        <span
          aria-hidden="true"
          className="absolute -top-2 right-6 w-4 h-8 rounded-full border-2 border-gm-gold/40"
          style={{ borderBottomColor: 'transparent' }}
        />
      )}

      {/* Stitched border */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[14px] border border-dashed border-gm-brown/[0.08]"
      />

      <div className="relative">{children}</div>
    </motion.div>
  )
}
