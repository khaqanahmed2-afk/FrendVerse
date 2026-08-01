'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ReactNode } from 'react'

/**
 * PageTransition — Context-aware cinematic transitions between pages.
 * Each page pair gets a unique transition for a scrapbook-turning feel.
 */

type TransitionType = 'golden-wipe' | 'paper-unfold' | 'page-turn' | 'slide-up' | 'slide-right' | 'camera-flash' | 'line-draw' | 'card-flip' | 'notebook-open' | 'zoom-close' | 'fade'

// Map which transition to use based on which page we're going TO
function getTransition(pageIndex: number): TransitionType {
  switch (pageIndex) {
    case 0: return 'fade'           // Hero: simple entrance
    case 1: return 'golden-wipe'    // → Envelope: golden light wipe
    case 2: return 'paper-unfold'   // → Letter: paper unfolds
    case 3: return 'page-turn'      // → Gallery: scrapbook page turn
    case 4: return 'slide-up'       // → Reasons: slide up with paper lift
    case 5: return 'slide-right'    // → Stickers: cork board slide in
    case 6: return 'camera-flash'   // → Scratch: camera flash reveal
    case 7: return 'line-draw'      // → Timeline: golden line draws
    case 8: return 'card-flip'      // → Quiz: card flip
    case 9: return 'notebook-open'  // → Final Letter: notebook opens
    case 10: return 'zoom-close'    // → Celebration: everything zooms out
    default: return 'fade'
  }
}

const variants: Record<TransitionType, { initial: any; animate: any; exit: any }> = {
  'fade': {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  'golden-wipe': {
    initial: { opacity: 0, x: 60, filter: 'brightness(1.3)' },
    animate: { opacity: 1, x: 0, filter: 'brightness(1)' },
    exit: { opacity: 0, x: -60, filter: 'brightness(1.3)' },
  },
  'paper-unfold': {
    initial: { opacity: 0, scaleY: 0.6, originY: 0, filter: 'blur(4px)' },
    animate: { opacity: 1, scaleY: 1, originY: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, scaleY: 0.8, filter: 'blur(4px)' },
  },
  'page-turn': {
    initial: { opacity: 0, rotateY: -12, x: 40, scale: 0.96 },
    animate: { opacity: 1, rotateY: 0, x: 0, scale: 1 },
    exit: { opacity: 0, rotateY: 12, x: -40, scale: 0.96 },
  },
  'slide-up': {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  },
  'slide-right': {
    initial: { opacity: 0, x: 80 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  },
  'camera-flash': {
    initial: { opacity: 0, scale: 1.05, filter: 'brightness(2)' },
    animate: { opacity: 1, scale: 1, filter: 'brightness(1)' },
    exit: { opacity: 0, filter: 'brightness(0.8)' },
  },
  'line-draw': {
    initial: { opacity: 0, y: 40, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20 },
  },
  'card-flip': {
    initial: { opacity: 0, rotateY: -15, scale: 0.94 },
    animate: { opacity: 1, rotateY: 0, scale: 1 },
    exit: { opacity: 0, rotateY: 15, scale: 0.94 },
  },
  'notebook-open': {
    initial: { opacity: 0, scaleX: 0.7, originX: 0.5 },
    animate: { opacity: 1, scaleX: 1, originX: 0.5 },
    exit: { opacity: 0, scaleX: 0.8 },
  },
  'zoom-close': {
    initial: { opacity: 0, scale: 1.1 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.85 },
  },
}

interface PageTransitionProps {
  pageIndex: number
  children: ReactNode
  reducedMotion?: boolean
}

export default function PageTransition({ pageIndex, children, reducedMotion }: PageTransitionProps) {
  const type = reducedMotion ? 'fade' : getTransition(pageIndex)
  const v = variants[type]
  const duration = reducedMotion ? 0.01 : 0.65

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pageIndex}
        initial={v.initial}
        animate={v.animate}
        exit={v.exit}
        transition={{
          duration,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ perspective: '1200px' }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
