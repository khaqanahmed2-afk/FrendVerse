'use client'

import React from 'react'

// Lavender sprig SVG
export function LavenderSprig({ className = '', size = 80 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.6} viewBox="0 0 60 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Stem */}
      <path d="M30 90 Q29 60 30 20" stroke="#6A4E42" strokeWidth="1.5" strokeLinecap="round" />
      {/* Buds */}
      <ellipse cx="30" cy="18" rx="4" ry="7" fill="#A78BFA" opacity="0.8" />
      <ellipse cx="26" cy="26" rx="3.5" ry="6" fill="#9B7BFD" opacity="0.7" transform="rotate(-15 26 26)" />
      <ellipse cx="34" cy="26" rx="3.5" ry="6" fill="#C084FC" opacity="0.7" transform="rotate(15 34 26)" />
      <ellipse cx="24" cy="35" rx="3" ry="5" fill="#A78BFA" opacity="0.6" transform="rotate(-20 24 35)" />
      <ellipse cx="36" cy="35" rx="3" ry="5" fill="#9B7BFD" opacity="0.6" transform="rotate(20 36 35)" />
      {/* Leaves */}
      <path d="M30 55 Q20 50 18 42" stroke="#6A4E42" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M30 55 Q40 50 42 42" stroke="#6A4E42" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <ellipse cx="18" cy="41" rx="5" ry="2.5" fill="#8B6F47" opacity="0.5" transform="rotate(-30 18 41)" />
      <ellipse cx="42" cy="41" rx="5" ry="2.5" fill="#8B6F47" opacity="0.5" transform="rotate(30 42 41)" />
    </svg>
  )
}

// Tiny flower
export function TinyFlower({ className = '', color = '#D4A373', size = 24 }: { className?: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="12" r="3" fill="#FFF9C4" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const cx = (12 + 5 * Math.sin((angle * Math.PI) / 180)).toFixed(2)
        const cy = (12 - 5 * Math.cos((angle * Math.PI) / 180)).toFixed(2)
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="2.5"
            ry="3.5"
            fill={color}
            opacity="0.85"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        )
      })}
    </svg>
  )
}

// Leaf
export function Leaf({ className = '', color = '#6A4E42', size = 32 }: { className?: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M16 28 C8 24 4 16 6 8 C12 6 22 10 24 20 C22 26 16 28 16 28Z"
        fill={color}
        opacity="0.5"
      />
      <path d="M16 28 C12 20 10 12 6 8" stroke={color} strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />
    </svg>
  )
}

// Tiny heart
export function TinyHeart({ className = '', color = '#7C5CFC', size = 20 }: { className?: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M10 16.5 C10 16.5 2 11.5 2 6.5 C2 4 4 2 6.5 2 C8 2 9.5 2.8 10 4 C10.5 2.8 12 2 13.5 2 C16 2 18 4 18 6.5 C18 11.5 10 16.5 10 16.5Z"
        fill={color}
        opacity="0.7"
      />
    </svg>
  )
}

// Sparkle / star
export function Sparkle({ className = '', color = '#D4A373', size = 20 }: { className?: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M10 2 L11 8 L17 8 L12 12 L14 18 L10 14 L6 18 L8 12 L3 8 L9 8 Z" fill={color} opacity="0.8" />
    </svg>
  )
}

// 4-point sparkle
export function SparkleSmall({ className = '', color = '#A78BFA', size = 16 }: { className?: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M8 1 L9 7 L15 8 L9 9 L8 15 L7 9 L1 8 L7 7 Z" fill={color} opacity="0.9" />
    </svg>
  )
}

// Branch with leaves
export function SmallBranch({ className = '', size = 60 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 80 56" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M10 48 Q30 30 70 10" stroke="#6A4E42" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M35 30 Q25 20 20 10" stroke="#6A4E42" strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="20" cy="9" rx="6" ry="3" fill="#8B6F47" opacity="0.5" transform="rotate(-45 20 9)" />
      <path d="M55 18 Q62 8 68 5" stroke="#6A4E42" strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="69" cy="4" rx="6" ry="2.5" fill="#8B6F47" opacity="0.5" transform="rotate(-20 69 4)" />
      <ellipse cx="36" cy="28" rx="7" ry="3" fill="#6A4E42" opacity="0.4" transform="rotate(-55 36 28)" />
    </svg>
  )
}

// Rose / full flower
export function Rose({ className = '', size = 40 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="20" cy="20" r="4" fill="#F7C6A3" />
      <ellipse cx="20" cy="12" rx="4" ry="6" fill="#F7C6A3" opacity="0.9" />
      <ellipse cx="28" cy="16" rx="4" ry="6" fill="#F0B090" opacity="0.85" transform="rotate(60 28 16)" />
      <ellipse cx="28" cy="26" rx="4" ry="6" fill="#F7C6A3" opacity="0.8" transform="rotate(120 28 26)" />
      <ellipse cx="20" cy="30" rx="4" ry="6" fill="#F0B090" opacity="0.75" transform="rotate(180 20 30)" />
      <ellipse cx="12" cy="26" rx="4" ry="6" fill="#F7C6A3" opacity="0.8" transform="rotate(240 12 26)" />
      <ellipse cx="12" cy="16" rx="4" ry="6" fill="#F0B090" opacity="0.85" transform="rotate(300 12 16)" />
    </svg>
  )
}
