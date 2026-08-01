'use client'

import { motion } from 'framer-motion'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'

export default function PolaroidsPage({ card, onNext }: { card: any; onNext: () => void }) {
  const images: string[] = []
  if (card?.image_url_1) images.push(card.image_url_1)
  if (card?.image_url_2) images.push(card.image_url_2)
  if (card?.image_url_3) images.push(card.image_url_3)

  return (
    <ExperienceShell tone="light" className="flex flex-col items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-md text-center">
        <p className="font-hand text-lg text-[#C68A46]">snapshots</p>
        <h2 className="mt-2 font-heading text-3xl text-[#3A2E28] sm:text-4xl">A few more</h2>

        {images.length === 0 ? (
          <div className="mt-10">
            <ExperienceButton onClick={onNext}>Continue</ExperienceButton>
          </div>
        ) : (
          <>
            <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-4">
              {images.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, rotate: i % 2 ? 4 : -4, y: 12 }}
                  animate={{ opacity: 1, rotate: i % 2 ? 3 : -3, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-52 shrink-0 snap-center rounded-[4px] bg-[#FFFCF5] p-3 pb-8 shadow-[0_14px_30px_-14px_rgba(58,46,40,0.4)]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFE7D8]">
                    <img src={img} alt={`Snapshot ${i + 1}`} className="h-full w-full object-cover" />
                  </div>
                  <p className="mt-3 text-center font-hand text-base text-[#3A2E28]/60">memory #{i + 1}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-8">
              <ExperienceButton onClick={onNext}>Continue the story</ExperienceButton>
            </div>
          </>
        )}
      </motion.div>
    </ExperienceShell>
  )
}
