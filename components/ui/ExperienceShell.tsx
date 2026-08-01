'use client'

import React from 'react'

interface ExperienceShellProps {
  tone?: 'light' | 'peach' | 'night'
  particles?: string
  style?: React.CSSProperties
  className?: string
  children: React.ReactNode
}

export function ExperienceShell({ tone = 'light', particles, style, className = '', children }: ExperienceShellProps) {
  const toneClass = tone === 'peach' ? 'fv-experience-peach' : tone === 'night' ? 'fv-experience-night' : 'fv-experience-light'

  return (
    <div className={`relative min-h-screen w-full overflow-hidden ${toneClass} ${className}`} style={style}>
      <div className="fv-orb fv-orb-one" />
      <div className="fv-orb fv-orb-two" />
      <div className="relative z-10 w-full min-h-screen">{children}</div>
    </div>
  )
}

export default ExperienceShell
