'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Camera, Heart, Sun, Sparkles, Star, Flower, ArrowRight } from 'lucide-react'
import GoldenShell from '../ui/GoldenShell'
import PolaroidFrame from '../ui/PolaroidFrame'
import { playButtonTap } from '@/components/ui/SoundEngine'

/**
 * Page 4 — Memories Gallery
 * Redesigned as a premium, luxurious digital scrapbook album.
 */
export default function MemoriesGalleryPage({ card, onNext }: { card: any; onNext: () => void }) {
  // Extract real images and set up exactly 6 frames for the gallery
  const allImages: { src: string; caption: string }[] = []
  if (card?.image_url_1) allImages.push({ src: card.image_url_1, caption: 'Memory #1' })
  if (card?.image_url_2) allImages.push({ src: card.image_url_2, caption: 'Memory #2' })
  if (card?.image_url_3) allImages.push({ src: card.image_url_3, caption: 'Memory #3' })
  
  const placeholders = [
    { icon: Camera, caption: 'Future Memory' },
    { icon: Heart, caption: 'Coming Soon' },
    { icon: Sun, caption: 'Future Memory' },
    { icon: Sparkles, caption: 'Coming Soon' },
    { icon: Star, caption: 'Future Memory' },
    { icon: Flower, caption: 'Coming Soon' },
  ]

  type GalleryItem =
    | { isPlaceholder: false; src: string; caption: string }
    | { isPlaceholder: true; icon: any; caption: string }

  const galleryItems: GalleryItem[] = Array.from({ length: 6 }).map((_, i) => {
    if (i < allImages.length) {
      return { ...allImages[i], isPlaceholder: false }
    }
    return { ...placeholders[i], isPlaceholder: true }
  })

  const [selected, setSelected] = useState<string | null>(null)
  
  // Slightly irregular grid rotations and vertical offsets
  const rotations = [-3, 2, -1, 4, -2, 1]
  const yOffsets = [10, -5, 5, 12, -8, 6]

  const handleNext = () => {
    playButtonTap()
    if ('vibrate' in navigator) navigator.vibrate(8)
    onNext()
  }

  return (
    <GoldenShell className="flex flex-col items-center justify-center min-h-screen py-16 px-4 relative overflow-hidden bg-[#FFF9F2]">
      {/* Premium Background Enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        {/* Warm radial glow */}
        <div className="absolute w-[120vw] h-[120vw] max-w-[900px] max-h-[900px] bg-[#E6C76D]/10 rounded-full blur-[100px]" />
        {/* Soft vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.04]" />
        
        {/* Floating dust and gold particles */}
        <div className="absolute top-[15%] left-[20%] w-1.5 h-1.5 bg-[#C99A2E]/40 rounded-full animate-float pointer-events-none" />
        <div className="absolute top-[45%] right-[15%] w-2 h-2 bg-[#C99A2E]/30 rounded-full animate-float-2 pointer-events-none" />
        <div className="absolute bottom-[20%] left-[25%] w-1 h-1 bg-[#C99A2E]/50 rounded-full animate-float-3 pointer-events-none" />
        
        {/* Subtle watercolor / botanical accents */}
        <div className="absolute top-[10%] right-[5%] text-[#C99A2E]/20 text-6xl rotate-45 pointer-events-none blur-[1.5px]">🌿</div>
        <div className="absolute bottom-[10%] left-[2%] text-[#C99A2E]/15 text-7xl -rotate-[15deg] pointer-events-none blur-[2px]">🌿</div>
        <div className="absolute top-[40%] left-[8%] text-[#C99A2E]/20 text-3xl rotate-[-20deg] pointer-events-none animate-pulse" style={{ animationDuration: '4s' }}>♥</div>
      </div>

      <div className="w-full max-w-[900px] mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="text-[10px] sm:text-xs font-serif-elegant font-bold tracking-[0.3em] uppercase text-[#C99A2E] mb-5"
        >
          A Few Frames Worth Keeping
        </motion.p>
        
        {/* Main heading */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-serif-elegant font-bold leading-tight tracking-wide text-[#2F2A27] mb-5"
          style={{ fontSize: 'clamp(32px, 5.5vw, 56px)' }}
        >
          Our Beautiful{' '}
          <span className="bg-gradient-to-r from-[#C99A2E] to-[#E6C76D] bg-clip-text text-transparent drop-shadow-sm">
            Memories
          </span>
        </motion.h2>

        {/* Subtitle / Emotional Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-hand text-[22px] sm:text-[28px] text-[#2F2A27]/75 tracking-wide max-w-[650px] mb-14 px-4"
          style={{ lineHeight: 1.6 }}
        >
          Every unforgettable friendship begins with a single memory. Your beautiful moments will appear here as your journey grows. ✨
        </motion.p>

        {/* Memory Gallery Grid */}
        <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-12 sm:gap-x-8 sm:gap-y-16 mb-16 relative px-2">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotate: rotations[i] * 1.5 }}
              whileInView={{ opacity: 1, y: yOffsets[i], rotate: rotations[i] }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ delay: 0.2 + (i * 0.1), duration: 0.8, type: 'spring', stiffness: 50 }}
              className="flex justify-center relative"
            >
              <div 
                className={`relative group ${!item.isPlaceholder ? 'cursor-pointer' : ''}`}
                onClick={() => {
                  if (!item.isPlaceholder && item.src) {
                    playButtonTap()
                    setSelected(item.src)
                  }
                }}
              >
                <div className="transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-2 group-hover:rotate-0">
                  <PolaroidFrame
                    src={item.isPlaceholder ? undefined : item.src}
                    caption={item.caption}
                    rotate={0} 
                    className="!shadow-[0_15px_35px_-5px_rgba(0,0,0,0.12)] !bg-[#FAF8F5] !p-2 sm:!p-2.5 !pb-8 sm:!pb-10 transition-shadow duration-500 group-hover:!shadow-[0_25px_50px_-12px_rgba(201,154,46,0.3)] w-full min-w-[140px] max-w-[160px] sm:max-w-[200px] md:max-w-[220px]"
                  />
                  
                  {/* Custom Placeholder Icon Overlay */}
                  {item.isPlaceholder && item.icon && (
                    <div className="absolute top-2 left-2 right-2 sm:top-2.5 sm:left-2.5 sm:right-2.5 aspect-square bg-[#FFF9F2] flex items-center justify-center z-10 rounded-[2px] pointer-events-none">
                      <item.icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#C99A2E]/60 stroke-[1.5]" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 mb-8"
        >
          <button 
            onClick={handleNext}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-3 min-h-[60px] px-10 py-4 rounded-[30px] bg-gradient-to-r from-[#C99A2E] to-[#E6C76D] text-white font-serif-elegant font-bold text-[17px] shadow-[0_8px_20px_rgba(201,154,46,0.35)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(201,154,46,0.5)] hover:-translate-y-1 focus:outline-none"
          >
            {/* Shine Animation */}
            <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmerSweep_2s_infinite_ease-in-out]" />
            <span className="relative z-10 tracking-wide drop-shadow-sm">Continue</span>
            <ArrowRight className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 drop-shadow-sm" />
          </button>
        </motion.div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F2A27]/95 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <button
              aria-label="Close"
              className="absolute right-5 top-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
              onClick={() => setSelected(null)}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selected}
              alt="Enlarged memory"
              className="max-h-[85vh] max-w-full rounded-sm shadow-2xl object-contain border-8 border-[#FAF8F5]"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </GoldenShell>
  )
}
