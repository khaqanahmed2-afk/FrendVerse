'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ParticleFieldProps {
  type?: 'sparkles' | 'hearts' | 'stars' | 'mixed'
  count?: number
  className?: string
  color?: string
}

interface Particle {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  duration: number
  delay: number
  driftX: number
  type: 'sparkle' | 'heart' | 'star'
}

function SparkSVG({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2 L13.5 9 L20 10.5 L13.5 12 L12 19 L10.5 12 L4 10.5 L10.5 9 Z" />
    </svg>
  )
}

function HeartSVG({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function StarSVG({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  )
}

export default function ParticleField({
  type = 'sparkles',
  count,
  className = '',
  color,
}: ParticleFieldProps) {
  const [particles, setParticles] = useState<Particle[]>([])
  // Adaptive count: fewer particles on mobile
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    setIsMobile(mq.matches)
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const maxCount = count ?? (isMobile ? 10 : 24)

  useEffect(() => {
    const types: Array<'sparkle' | 'heart' | 'star'> = type === 'mixed'
      ? ['sparkle', 'heart', 'star']
      : type === 'hearts'
      ? ['heart']
      : type === 'stars'
      ? ['star']
      : ['sparkle']

    const generated: Particle[] = Array.from({ length: maxCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 10 + 6,
      opacity: Math.random() * 0.4 + 0.15,
      duration: Math.random() * 6 + 5,
      delay: Math.random() * 4,
      driftX: (Math.random() - 0.5) * 60,
      type: types[Math.floor(Math.random() * types.length)],
    }))
    setParticles(generated)
  }, [maxCount, type])

  const getColor = (p: Particle) => {
    if (color) return color
    if (p.type === 'heart') return 'rgba(212, 163, 115, 0.7)'
    if (p.type === 'star') return 'rgba(212, 163, 115, 0.6)'
    return 'rgba(167, 139, 250, 0.6)'
  }

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${p.x}%`, top: `${p.y}%`, opacity: p.opacity }}
          animate={{
            y: [0, -30, -15, -40, 0],
            x: [0, p.driftX * 0.3, p.driftX * 0.6, p.driftX * 0.4, 0],
            rotate: [0, 15, -10, 20, 0],
            opacity: [p.opacity, p.opacity * 1.4, p.opacity * 0.7, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.type === 'sparkle' && <SparkSVG size={p.size} color={getColor(p)} />}
          {p.type === 'heart' && <HeartSVG size={p.size} color={getColor(p)} />}
          {p.type === 'star' && <StarSVG size={p.size} color={getColor(p)} />}
        </motion.div>
      ))}
    </div>
  )
}
