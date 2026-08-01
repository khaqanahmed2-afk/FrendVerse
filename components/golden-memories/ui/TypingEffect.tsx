'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * TypingEffect — Personalized handwriting animation.
 * Characters appear one-by-one with natural speed variation.
 * Uses Caveat font for authentic handwritten feel.
 */
export default function TypingEffect({
  text,
  className = '',
  speed = 60,
  onComplete,
  style,
}: {
  text: string
  className?: string
  speed?: number // ms per character
  onComplete?: () => void
  style?: React.CSSProperties
}) {
  const [displayed, setDisplayed] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const indexRef = useRef(0)
  const completedRef = useRef(false)

  useEffect(() => {
    indexRef.current = 0
    setDisplayed('')
    completedRef.current = false
    setShowCursor(true)

    const type = () => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1))
        indexRef.current++

        // Natural speed variation — slower on punctuation, faster on spaces
        const char = text[indexRef.current - 1]
        let delay = speed
        if (char === '.' || char === ',' || char === '!' || char === '?') delay = speed * 4
        else if (char === ' ') delay = speed * 0.5
        else delay = speed + (Math.random() - 0.5) * speed * 0.4

        setTimeout(type, delay)
      } else if (!completedRef.current) {
        completedRef.current = true
        // Blink cursor a few times then hide
        setTimeout(() => setShowCursor(false), 1500)
        onComplete?.()
      }
    }

    const startDelay = setTimeout(type, 400)
    return () => clearTimeout(startDelay)
  }, [text, speed, onComplete])

  return (
    <span className={`font-hand ${className}`} style={style}>
      {displayed}
      {showCursor && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-0.5 h-[1em] bg-gm-gold ml-0.5 align-text-bottom"
        />
      )}
    </span>
  )
}
