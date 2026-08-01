'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface ParallaxCardProps {
  className?: string
  children: React.ReactNode
}

export function ParallaxCard({ className = '', children }: ParallaxCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className={`card-premium ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default ParallaxCard
