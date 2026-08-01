import React from 'react'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  variant?: 'wordmark' | 'symbol' | 'horizontal' | 'vertical'
  theme?: 'light' | 'dark' | 'monochrome'
  size?: number
}

export function Logo({ className, variant = 'horizontal', theme = 'light', size = 32 }: LogoProps) {
  const isDark = theme === 'dark'
  const isMono = theme === 'monochrome'

  // Colors
  const purple = isMono ? 'currentColor' : '#7C5CFC'
  const gold = isMono ? 'currentColor' : '#D4A373'
  const text = isMono ? 'currentColor' : isDark ? '#FFFFFF' : '#2D2D2D'

  const symbol = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
    >
      {/* Friendship Knot (Two interlocking rounded shapes) */}
      <path
        d="M20.5 12C15.8056 12 12 15.8056 12 20.5C12 25.1944 15.8056 29 20.5 29H31.5"
        stroke={purple}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M27.5 36C32.1944 36 36 32.1944 36 27.5C36 22.8056 32.1944 19 27.5 19H16.5"
        stroke={gold}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Interlock overpass fix */}
      <path
        d="M27.5 19H29"
        stroke={gold}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )

  const wordmark = (
    <div className={cn("flex flex-col justify-center", variant === 'vertical' ? 'items-center mt-3' : 'ml-2')}>
      <span
        className="font-heading font-semibold tracking-tight"
        style={{ color: text, fontSize: size * 0.65, lineHeight: 1 }}
      >
        FriendVerse
      </span>
    </div>
  )

  if (variant === 'symbol') {
    return <div className={cn("inline-flex", className)}>{symbol}</div>
  }

  if (variant === 'wordmark') {
    return <div className={cn("inline-flex", className)}>{wordmark}</div>
  }

  return (
    <div className={cn(
      "inline-flex",
      variant === 'horizontal' ? 'flex-row items-center' : 'flex-col items-center',
      className
    )}>
      {symbol}
      {wordmark}
    </div>
  )
}
