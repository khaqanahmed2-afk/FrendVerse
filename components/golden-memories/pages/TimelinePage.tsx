'use client'

import { motion } from 'framer-motion'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import ScrapbookCard from '../ui/ScrapbookCard'

function extractTimeline(card: any) {
  const points = []
  if (card?.timeline_year_1 && card?.timeline_text_1) points.push({ year: card.timeline_year_1, text: card.timeline_text_1 })
  if (card?.timeline_year_2 && card?.timeline_text_2) points.push({ year: card.timeline_year_2, text: card.timeline_text_2 })
  if (card?.timeline_year_3 && card?.timeline_text_3) points.push({ year: card.timeline_year_3, text: card.timeline_text_3 })
  if (card?.timeline_year_4 && card?.timeline_text_4) points.push({ year: card.timeline_year_4, text: card.timeline_text_4 })

  if (points.length === 0) {
    points.push(
      { year: 'Day 1', text: 'The day we first met and everything changed.' },
      { year: 'Growing', text: 'Late-night talks, inside jokes, and endless laughter.' },
      { year: 'Always', text: 'Through thick and thin, we stood by each other.' },
      { year: 'Forever', text: 'And this is just the beginning of our story.' },
    )
  }
  return points
}

/**
 * Page 8 — Timeline
 * Premium Redesign: Perfect mobile stacking, centered layout, elegant background.
 */
export default function TimelinePage({ card, onNext }: { card: any; onNext: () => void }) {
  const timeline = extractTimeline(card)

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen relative overflow-hidden bg-[#FFF9F2]">
      {/* Premium Background Enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute w-[100vw] h-[100vw] max-w-[800px] max-h-[800px] bg-[#E6C76D]/10 rounded-full blur-[90px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.03]" />
      </div>

      <div className="w-full max-w-lg mx-auto flex flex-col items-center relative z-10">
        
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] sm:text-xs font-serif-elegant font-bold tracking-[0.3em] uppercase text-[#C99A2E] mb-4 text-center"
        >
          moments that shaped us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif-elegant font-bold text-[#2F2A27] mb-12 text-center"
          style={{ fontSize: 'clamp(32px, 6vw, 48px)' }}
        >
          Our Journey
        </motion.h2>

        {/* Timeline */}
        <div className="w-full max-w-[400px] relative px-2">
          {/* Golden connecting line */}
          <motion.div
            className="absolute left-[20px] sm:left-[24px] top-6 bottom-6 w-0.5 origin-top rounded-full"
            style={{ background: 'linear-gradient(180deg, #C99A2E, #E6C76D, transparent)' }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="space-y-10 pl-10 sm:pl-12">
            {timeline.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: 0.3 + idx * 0.15, duration: 0.5 }}
                className="relative"
              >
                {/* Timeline dot */}
                <motion.span
                  aria-hidden="true"
                  className="absolute -left-[37.5px] sm:-left-[41.5px] top-[26px] w-[14px] h-[14px] rounded-full bg-[#C99A2E] ring-[5px] ring-[#FFF9F2] shadow-sm"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + idx * 0.15, type: 'spring', stiffness: 300 }}
                />

                <ScrapbookCard
                  tape={idx === 0 || idx === timeline.length - 1}
                  tapeColor={idx % 2 === 0 ? 'gold' : 'rose'}
                  clip={idx === 1}
                  className="!p-5 sm:!p-6 w-full shadow-[0_12px_30px_-5px_rgba(0,0,0,0.08)]"
                >
                  <p className="font-hand text-[22px] sm:text-2xl text-[#C99A2E] mb-2">{point.year}</p>
                  <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#4A4A4A]/90 font-serif-elegant">
                    {point.text}
                  </p>
                </ScrapbookCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-14 pb-12 w-full text-center px-4 sm:px-0">
          <GoldenButton onClick={onNext}>Continue the story</GoldenButton>
        </div>
      </div>
    </GoldenShell>
  )
}
