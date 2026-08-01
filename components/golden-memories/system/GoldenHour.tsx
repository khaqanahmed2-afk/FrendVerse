'use client'

import { createContext, useContext, useMemo } from 'react'

/**
 * GoldenHour — Progressive warmth that deepens as the user moves through pages.
 * Provides CSS custom properties that transition smoothly between pages.
 *
 * Pages 1-3:  Morning light (soft cream)
 * Pages 4-6:  Afternoon golden (warmer)
 * Pages 7-9:  Golden hour (deep amber)
 * Pages 10-11: Sunset glow (warm peach)
 */

interface GoldenHourConfig {
  bgFrom: string
  bgTo: string
  warmth: number // 0-1
  textPrimary: string
  textSecondary: string
  accentColor: string
}

const STAGES: GoldenHourConfig[] = [
  // Morning (pages 0-2)
  { bgFrom: '#FFFDF7', bgTo: '#FFF8F0', warmth: 0.2, textPrimary: '#3A2E28', textSecondary: '#7A6B5D', accentColor: '#C6A052' },
  // Afternoon (pages 3-5)
  { bgFrom: '#FFF8F0', bgTo: '#FFF3E6', warmth: 0.45, textPrimary: '#3A2E28', textSecondary: '#7A6B5D', accentColor: '#B8923A' },
  // Golden Hour (pages 6-8)
  { bgFrom: '#FFF3E6', bgTo: '#FDEBD0', warmth: 0.7, textPrimary: '#3A2E28', textSecondary: '#6E5D4E', accentColor: '#A07828' },
  // Sunset (pages 9-10)
  { bgFrom: '#FDEBD0', bgTo: '#FDDCB5', warmth: 0.9, textPrimary: '#3A2E28', textSecondary: '#6E5D4E', accentColor: '#996B1F' },
]

function getStage(page: number): GoldenHourConfig {
  if (page <= 2) return STAGES[0]
  if (page <= 5) return STAGES[1]
  if (page <= 8) return STAGES[2]
  return STAGES[3]
}

const GoldenHourContext = createContext<GoldenHourConfig>(STAGES[0])

export function useGoldenHour() {
  return useContext(GoldenHourContext)
}

export function GoldenHourProvider({
  page,
  children,
}: {
  page: number
  children: React.ReactNode
}) {
  const config = useMemo(() => getStage(page), [page])

  const style = useMemo(() => ({
    '--gm-bg-from': config.bgFrom,
    '--gm-bg-to': config.bgTo,
    '--gm-warmth': config.warmth,
    '--gm-text-primary': config.textPrimary,
    '--gm-text-secondary': config.textSecondary,
    '--gm-accent': config.accentColor,
    background: `linear-gradient(180deg, ${config.bgFrom} 0%, ${config.bgTo} 100%)`,
    transition: 'background 0.8s ease',
  } as React.CSSProperties), [config])

  return (
    <GoldenHourContext.Provider value={config}>
      <div className="fixed inset-0 z-0" style={style} aria-hidden="true" />
      {children}
    </GoldenHourContext.Provider>
  )
}
