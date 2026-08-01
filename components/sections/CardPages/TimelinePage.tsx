'use client'

import { motion } from 'framer-motion'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'

function extractTimeline(card: any) {
  const points = []
  if (card.timeline_year_1 && card.timeline_text_1) points.push({ year: card.timeline_year_1, text: card.timeline_text_1 })
  if (card.timeline_year_2 && card.timeline_text_2) points.push({ year: card.timeline_year_2, text: card.timeline_text_2 })
  if (card.timeline_year_3 && card.timeline_text_3) points.push({ year: card.timeline_year_3, text: card.timeline_text_3 })
  if (card.timeline_year_4 && card.timeline_text_4) points.push({ year: card.timeline_year_4, text: card.timeline_text_4 })
  return points
}

export default function TimelinePage({ card, onNext }: { card: any; onNext: () => void }) {
  const timeline = extractTimeline(card)

  return (
    <ExperienceShell tone="night" className="flex flex-col items-center overflow-y-auto p-6 py-14">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="mb-10 text-center">
        <p className="font-hand text-lg text-[#D9A441]">moments that shaped us</p>
        <h2 className="mt-2 font-heading text-3xl text-[#FFFCF5] sm:text-4xl">Our journey</h2>
      </motion.div>

      {timeline.length === 0 ? (
        <ExperienceButton onClick={onNext}>Continue</ExperienceButton>
      ) : (
        <div className="w-full max-w-md">
          <div className="relative space-y-7 pl-6">
            <div aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#D9A441]/50 via-[#D9A441]/20 to-transparent" />
            {timeline.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45 }}
                className="relative rounded-2xl bg-[#FFFCF5] p-5 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.5)]"
              >
                <span aria-hidden className="absolute -left-[29px] top-6 h-3 w-3 rounded-full bg-[#D9A441] ring-4 ring-[#2B2140]" />
                <p className="font-hand text-2xl text-[#C68A46]">{point.year}</p>
                <p className="mt-1 text-sm leading-6 text-[#3A2E28]/80">{point.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ExperienceButton onClick={onNext}>Continue the story</ExperienceButton>
          </div>
        </div>
      )}
    </ExperienceShell>
  )
}
