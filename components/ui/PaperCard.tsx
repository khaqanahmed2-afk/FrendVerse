'use client'

import React from 'react'

interface PaperCardProps {
  className?: string
  rotate?: number
  tape?: boolean
  style?: React.CSSProperties
  children: React.ReactNode
}

export function PaperCard({ className = '', rotate, tape, style, children }: PaperCardProps) {
  const transformStyle = rotate ? { transform: `rotate(${rotate}deg)`, ...style } : style

  return (
    <div className={`fv-glass relative rounded-3xl p-8 shadow-xl backdrop-blur-md ${className}`} style={transformStyle}>
      {tape && <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-amber-100/60 rounded-sm shadow-xs border border-amber-200/40" />}
      {children}
    </div>
  )
}

export default PaperCard
