'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Logo } from './Logo'
import { ExperienceShell } from './ExperienceShell'

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const messages = ['Preparing your memories…', 'Gathering beautiful moments…', 'Almost ready…']

  useEffect(() => {
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const next = Math.min(100, ((now - start) / 2100) * 100)
      setProgress(next)
      if (next < 100) frame = requestAnimationFrame(tick)
      else window.setTimeout(onComplete, 380)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onComplete])

  return (
    <ExperienceShell tone="night" particles="stars" className="flex items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        <motion.div initial={{ opacity: 0, scale: .82 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 18 }} className="relative mx-auto mb-10 flex h-28 w-28 items-center justify-center rounded-[34px] border border-white/15 bg-white/10 shadow-[0_0_70px_rgba(247,197,159,.2)]">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} className="absolute -inset-3 rounded-[42px] border border-dashed border-[#f7c59f]/35" />
          <Logo />
        </motion.div>
        <motion.p key={Math.min(2, Math.floor(progress / 34))} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-5 font-heading text-2xl text-white">
          {messages[Math.min(2, Math.floor(progress / 34))]}
        </motion.p>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-[#f7c59f] via-[#fff1df] to-[#8a72dd]" animate={{ width: `${progress}%` }} />
        </div>
        <p className="mt-3 text-xs font-semibold tracking-[.16em] text-white/45">{Math.round(progress)}%</p>
      </div>
    </ExperienceShell>
  )
}
