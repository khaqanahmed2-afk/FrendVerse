'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

/**
 * GoldenShell — Full-screen page container for Golden Memories pages.
 * Warm cream background with paper grain. Handles safe areas for mobile notches.
 */
export default function GoldenShell({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`absolute inset-0 overflow-y-auto overflow-x-hidden gm-shell ${className}`}
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)',
      }}
    >
      <div className="relative z-10 min-h-full">{children}</div>
    </motion.main>
  )
}
