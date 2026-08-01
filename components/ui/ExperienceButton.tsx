'use client'

import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

interface ExperienceButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode
  className?: string
}

export function ExperienceButton({ children, className = '', ...props }: ExperienceButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`fv-action ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default ExperienceButton
