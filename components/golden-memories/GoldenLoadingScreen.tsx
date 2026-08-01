'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientLayer from './system/AmbientLayer'
import { playPageTurn } from '@/components/ui/SoundEngine'

/**
 * Premium Loading Screen
 * Shows a beautiful "Opening your scrapbook..." sequence.
 */
export default function GoldenLoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0)
  const messages = [
    'Opening your scrapbook...',
    'Finding memories...',
    'Collecting smiles...',
    'Almost ready...',
  ]

  useEffect(() => {
    // Cycle through messages
    let timer: NodeJS.Timeout
    if (stage < messages.length - 1) {
      timer = setTimeout(() => setStage(s => s + 1), 1200)
    } else {
      timer = setTimeout(onComplete, 1500)
    }
    return () => clearTimeout(timer)
  }, [stage, messages.length, onComplete])

  return (
    <div className="fixed inset-0 gm-shell-warm flex flex-col items-center justify-center z-[100]">
      <AmbientLayer reducedMotion={false} />

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full px-6 text-center">
        {/* Book icon */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-24 h-32 rounded-r-lg shadow-gm-deep mb-8 relative"
          style={{
            background: 'linear-gradient(135deg, #F5E6D3 0%, #E8D4A8 100%)',
            perspective: '600px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Spine */}
          <div className="absolute left-0 top-0 bottom-0 w-2 rounded-l-md bg-gm-gold/80" />
          {/* Lock */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-6 rounded bg-gm-gold shadow-sm flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-gm-brown/40" />
          </div>
        </motion.div>

        {/* Dynamic Text */}
        <div className="h-8 mb-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={stage}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.4 }}
              className="font-serif-elegant text-xl text-gm-brown font-semibold"
            >
              {messages[stage]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Elegant Progress Bar */}
        <div className="w-full h-1 bg-gm-brown/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gm-gold rounded-full origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: (stage + 1) / messages.length }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </div>
  )
}
