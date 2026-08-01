'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'
import { playButtonTap } from '../../ui/SoundEngine'

export default function GalleryPage({ card, onNext }: { card?: any; onNext: () => void }) {
  const images: string[] = []
  if (card?.image_url_1) images.push(card.image_url_1)
  if (card?.image_url_2) images.push(card.image_url_2)
  if (card?.image_url_3) images.push(card.image_url_3)

  const [selected, setSelected] = useState<string | null>(null)

  return (
    <ExperienceShell tone="light" className="flex flex-col items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-md text-center">
        <p className="font-hand text-lg text-[#92A87D]">a few frames worth keeping</p>
        <h2 className="mt-2 font-heading text-3xl text-[#3A2E28] sm:text-4xl">Visual memories</h2>

        {images.length === 0 ? (
          <div className="mt-10">
            <ExperienceButton onClick={onNext}>Continue</ExperienceButton>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {images.map((img, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 10, rotate: i % 2 ? 3 : -3 }}
                  animate={{ opacity: 1, y: 0, rotate: i % 2 ? 2 : -2 }}
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => {
                    playButtonTap()
                    setSelected(img)
                  }}
                  className="aspect-square overflow-hidden rounded-xl bg-[#EFE7D8] p-1.5 shadow-[0_10px_22px_-12px_rgba(58,46,40,0.35)] ring-1 ring-[#3A2E28]/[0.06]"
                >
                  <img src={img} alt={`Memory ${i + 1}`} className="h-full w-full rounded-lg object-cover" />
                </motion.button>
              ))}
            </div>
            <div className="mt-8">
              <ExperienceButton onClick={onNext}>Continue the story</ExperienceButton>
            </div>
          </>
        )}
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2140]/90 p-4"
            onClick={() => setSelected(null)}
          >
            <button aria-label="Close" className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-white" onClick={() => setSelected(null)}>
              <X size={20} />
            </button>
            <img src={selected} alt="Enlarged memory" className="max-h-[85vh] max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </ExperienceShell>
  )
}
