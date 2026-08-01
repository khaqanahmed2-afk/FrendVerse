'use client'

import React, { useState, useEffect, lazy, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomePage from './CardPages/WelcomePage'
import EnvelopePage from './CardPages/EnvelopePage'
import LetterPage from './CardPages/LetterPage'
import TimelinePage from './CardPages/TimelinePage'
import GalleryPage from './CardPages/GalleryPage'
import PolaroidsPage from './CardPages/PolaroidsPage'
import ScratchCardPage from './CardPages/ScratchCardPage'
import QuotesPage from './CardPages/QuotesPage'
import FinalLetterPage from './CardPages/FinalLetterPage'
import CelebrationPage from './CardPages/CelebrationPage'
import SharePage from './CardPages/SharePage'

import LoadingScreen from '../ui/LoadingScreen'
import PageProgress from '../ui/PageProgress'
import MusicButton from '../ui/MusicButton'

const GoldenMemories = lazy(() => import('../golden-memories/GoldenMemoriesExperience'))

export default function CardExperience({ card }: { card: any }) {
  const isGoldenMemories = card?.templates?.slug === 'golden-memories'

  if (isGoldenMemories) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#FFF8F0]" />}>
        <GoldenMemories card={card} />
      </Suspense>
    )
  }

  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(0)

  // Total pages after loading
  const TOTAL_PAGES = 11 // index 0 to 10
  
  // Navigate pages
  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, TOTAL_PAGES - 1))
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 0))
  const goToPage = (idx: number) => setCurrentPage(Math.max(0, Math.min(idx, TOTAL_PAGES - 1)))

  // Handle keyboard navigation
  useEffect(() => {
    if (loading) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextPage()
      } else if (e.key === 'ArrowLeft') {
        prevPage()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [loading])

  return (
    <div className="fixed inset-0 overflow-hidden bg-black selection:bg-primary/20">
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" onComplete={() => setLoading(false)} />
        ) : (
          <div key="experience" className="absolute inset-0">
            {/* Background Music Button (loads track from card if available, else default) */}
            <MusicButton trackUrl={card.music_track_url || "/sounds/magical_theme.mp3"} />
            
            {/* Main Content Area */}
            <AnimatePresence mode="wait">
              {currentPage === 0 && <WelcomePage key="p0" card={card} onNext={nextPage} />}
              {currentPage === 1 && <EnvelopePage key="p1" card={card} onNext={nextPage} />}
              {currentPage === 2 && <LetterPage key="p2" card={card} onNext={nextPage} />}
              {currentPage === 3 && <TimelinePage key="p3" card={card} onNext={nextPage} />}
              {currentPage === 4 && <GalleryPage key="p4" card={card} onNext={nextPage} />}
              {currentPage === 5 && <PolaroidsPage key="p5" card={card} onNext={nextPage} />}
              {currentPage === 6 && <ScratchCardPage key="p6" card={card} onNext={nextPage} />}
              {currentPage === 7 && <QuotesPage key="p7" card={card} onNext={nextPage} />}
              {currentPage === 8 && <FinalLetterPage key="p8" card={card} onNext={nextPage} />}
              {currentPage === 9 && <CelebrationPage key="p9" card={card} onNext={nextPage} />}
              {currentPage === 10 && <SharePage key="p10" card={card} />}
            </AnimatePresence>

            {/* Bottom Navigation Dots */}
            {currentPage > 0 && currentPage < TOTAL_PAGES - 1 && (
              <PageProgress total={TOTAL_PAGES - 1} current={currentPage} onNavigate={goToPage} />
            )}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
