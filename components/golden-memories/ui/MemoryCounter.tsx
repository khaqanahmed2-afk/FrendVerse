'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'

const phrases = [
  "A memory worth keeping",
  "Friendship Forever",
  "Our Golden Memories",
  "Made with Love",
  "Best Friends Always",
  "Forever Grateful",
  "One Beautiful Journey",
  "A Story to Remember"
]

/**
 * MemoryCounter — Floating pill showing emotional friendship phrases.
 * Updates gently as the user progresses through pages.
 */
export default function MemoryCounter({ count }: { count: number }) {
  const [phrase, setPhrase] = useState(phrases[0])

  useEffect(() => {
    setPhrase(phrases[Math.floor(Math.random() * phrases.length)])
  }, [count])

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full flex items-center justify-center gap-2"
      style={{
        background: 'rgba(255, 252, 245, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(198, 160, 82, 0.2)',
        boxShadow: '0 4px 16px rgba(92, 64, 51, 0.08)',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={count}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.3 }}
          className="text-xs font-serif-elegant font-semibold tracking-wide text-gm-brown"
        >
          {phrase}
        </motion.span>
      </AnimatePresence>
      <Heart size={12} className="text-gm-gold fill-gm-gold" />
    </motion.div>
  )
}
