'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { playButtonTap } from '@/components/ui/SoundEngine'

/**
 * GoldenButton — Premium Gold gradient CTA
 * Refactored for global responsive styling.
 */
export default function GoldenButton({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  className = '',
}: {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'outline'
  className?: string
}) {
  const handleClick = () => {
    if (disabled) return
    playButtonTap()
    if ('vibrate' in navigator) navigator.vibrate(8)
    onClick?.()
  }

  if (variant === 'outline') {
    return (
      <button
        onClick={handleClick}
        disabled={disabled}
        className={`group relative overflow-hidden inline-flex items-center justify-center gap-3 min-h-[56px] px-8 py-3.5 rounded-[30px] border border-[#C99A2E]/30 bg-transparent text-[#4A4A4A] font-serif-elegant font-bold text-[16px] transition-all duration-300 hover:border-[#C99A2E]/60 hover:bg-[#C99A2E]/5 hover:-translate-y-[2px] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
      >
        <span className="relative z-10 tracking-wide">{children}</span>
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-3 min-h-[60px] px-10 py-4 rounded-[30px] bg-gradient-to-r from-[#C99A2E] to-[#E6C76D] text-white font-serif-elegant font-bold text-[17px] shadow-[0_8px_20px_rgba(201,154,46,0.35)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(201,154,46,0.5)] hover:-translate-y-1 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[0_8px_20px_rgba(201,154,46,0.35)] w-full sm:w-auto ${className}`}
      style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
    >
      {/* Shine Animation */}
      {!disabled && (
        <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmerSweep_2s_infinite_ease-in-out]" />
      )}
      <span className="relative z-10 tracking-wide drop-shadow-sm">{children}</span>
      <ArrowRight className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 drop-shadow-sm" />
    </button>
  )
}
