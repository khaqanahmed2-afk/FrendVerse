'use client'

import React, { useState, useEffect, Suspense, lazy } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import AmbientLayer from './system/AmbientLayer'
import DynamicLighting from './system/DynamicLighting'
import { GoldenHourProvider } from './system/GoldenHour'
import PageTransition from './system/PageTransition'
import GoldenLoadingScreen from './GoldenLoadingScreen'

import MemoryCounter from './ui/MemoryCounter'
import GoldenProgress from './ui/GoldenProgress'
import MusicButton from '@/components/ui/MusicButton'
import { playPageTurn } from '@/components/ui/SoundEngine'

// Lazy load pages for performance
const HeroPage = lazy(() => import('./pages/HeroPage'))
const EnvelopePage = lazy(() => import('./pages/EnvelopePage'))
const WelcomeLetterPage = lazy(() => import('./pages/WelcomeLetterPage'))
const MemoriesGalleryPage = lazy(() => import('./pages/MemoriesGalleryPage'))
const ReasonsPage = lazy(() => import('./pages/ReasonsPage'))
const StickerPage = lazy(() => import('./pages/StickerPage'))
const ScratchPage = lazy(() => import('./pages/ScratchPage'))
const TimelinePage = lazy(() => import('./pages/TimelinePage'))
const QuizPage = lazy(() => import('./pages/QuizPage'))
const FinalLetterPage = lazy(() => import('./pages/FinalLetterPage'))
const CelebrationPage = lazy(() => import('./pages/CelebrationPage'))

const PAGES = [
  HeroPage,
  EnvelopePage,
  WelcomeLetterPage,
  MemoriesGalleryPage,
  ReasonsPage,
  StickerPage,
  ScratchPage,
  TimelinePage,
  QuizPage,
  FinalLetterPage,
  CelebrationPage,
]

export default function GoldenMemoriesExperience({ card }: { card: any }) {
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Detect reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Keyboard navigation & Swipe gestures
  useEffect(() => {
    if (loading) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentPage < PAGES.length - 1) {
        handleNavigate(currentPage + 1)
      } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        handleNavigate(currentPage - 1)
      }
    }

    let touchStartX = 0
    let touchEndX = 0

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX
    }

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX
      handleSwipe()
    }

    const handleSwipe = () => {
      const SWIPE_THRESHOLD = 50
      if (touchEndX < touchStartX - SWIPE_THRESHOLD && currentPage < PAGES.length - 1) {
        // Swipe left -> next
        handleNavigate(currentPage + 1)
      }
      if (touchEndX > touchStartX + SWIPE_THRESHOLD && currentPage > 0) {
        // Swipe right -> prev
        handleNavigate(currentPage - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [loading, currentPage])

  const handleNavigate = (index: number) => {
    if (index === currentPage) return
    if (!reducedMotion) playPageTurn()
    setCurrentPage(index)
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const CurrentPageComponent = PAGES[currentPage]

  return (
    <div className="relative min-h-screen overflow-hidden bg-gm-cream text-gm-brown antialiased selection:bg-gm-gold/30">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loader" exit={{ opacity: 0, transition: { duration: 0.8 } }}>
            <GoldenLoadingScreen onComplete={() => setLoading(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <GoldenHourProvider page={currentPage}>
              {/* Layer 0: System ambient */}
              <AmbientLayer reducedMotion={reducedMotion} />
              <DynamicLighting reducedMotion={reducedMotion} />

              {/* Memory Counter (shows from pg 2 to 9) */}
              {currentPage >= 2 && currentPage < 10 && (
                <MemoryCounter count={currentPage - 1} />
              )}

              {/* Floating Music Button */}
              {card?.music_track_url && <MusicButton trackUrl={card.music_track_url} />}

              {/* Pages with Cinematic Transitions */}
              <PageTransition pageIndex={currentPage} reducedMotion={reducedMotion}>
                <Suspense fallback={<div className="min-h-screen flex items-center justify-center gm-shell"><div className="w-8 h-8 rounded-full border-2 border-gm-gold border-t-transparent animate-spin" /></div>}>
                  <CurrentPageComponent
                    card={card}
                    onNext={() => handleNavigate(currentPage + 1)}
                    onReplay={() => handleNavigate(0)}
                    memoryCount={9}
                  />
                </Suspense>
              </PageTransition>

              {/* Bottom Navigation */}
              {currentPage > 0 && currentPage < PAGES.length - 1 && (
                <GoldenProgress
                  total={PAGES.length - 2}
                  current={currentPage - 1}
                  onNavigate={(idx) => handleNavigate(idx + 1)}
                />
              )}
            </GoldenHourProvider>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
