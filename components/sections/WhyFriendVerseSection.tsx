'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X, Mail, Sparkles } from 'lucide-react'
import { TinyHeart, SparkleSmall, LavenderSprig } from '@/components/ui/Botanicals'

const traditional = [
  'Static paper card',
  'No music or animations',
  'Limited messages',
  'Costs money to buy',
  'Needs physical delivery',
  'Wasteful — single use',
  'Can be lost or damaged',
]

const friendverse = [
  'Beautiful animations & effects',
  'Background music & confetti',
  'Fully custom heartfelt messages',
  '100% free forever',
  'Share instantly anywhere',
  'Eco-friendly & digital',
  'Permanent memory, never lost',
]

export default function WhyFriendVerseSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      id="why"
      className="section-padding relative"
      aria-labelledby="why-heading"
      style={{ background: 'linear-gradient(180deg, #FFF9F4 0%, #FEFCF8 50%, #FFF9F4 100%)' }}
    >
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-8 right-12 animate-float opacity-40">
          <LavenderSprig size={60} />
        </div>
        <div className="absolute bottom-12 left-8 animate-heartbeat opacity-35">
          <TinyHeart size={18} color="#7C5CFC" />
        </div>
        <div className="absolute top-1/2 right-8 animate-twinkle opacity-30">
          <SparkleSmall size={20} color="#D4A373" />
        </div>
        {/* Soft glow left */}
        <div
          className="absolute left-0 top-1/4 w-72 h-72 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #7C5CFC, transparent)', filter: 'blur(60px)' }}
        />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#7C5CFC]/40" />
            <TinyHeart size={14} color="#7C5CFC" className="animate-heartbeat" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#7C5CFC]/40" />
          </div>

          <span className="inline-block text-sm font-semibold text-[#7C5CFC] uppercase tracking-widest mb-4 font-body">
            The Difference
          </span>

          <h2 id="why-heading" className="text-section-title font-heading text-[#2D2D2D] mb-4">
            Why{' '}
            <span className="font-script text-gradient-purple" style={{ fontSize: '115%' }}>
              FriendVerse
            </span>{' '}
            Wins
          </h2>

          <p className="text-[#6E6E6E] text-lg max-w-md mx-auto leading-relaxed">
            See why thousands choose FriendVerse over traditional greeting cards.
          </p>
        </motion.div>

        {/* Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Traditional */}
          <motion.div
            className="comparison-col traditional p-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            aria-label="Traditional greeting card comparison"
          >
            <div className="flex items-center gap-3 mb-6">
              <Mail size={24} className="text-[#6E6E6E]" aria-hidden="true" />
              <h3 className="font-heading font-semibold text-lg text-[#6E6E6E]">
                Traditional Card
              </h3>
            </div>
            <ul className="flex flex-col gap-3" role="list">
              {traditional.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  role="listitem"
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(107,114,128,0.1)' }}
                    aria-hidden="true"
                  >
                    <X size={11} className="text-[#6B7280]" />
                  </span>
                  <span className="text-sm text-[#6E6E6E] line-through opacity-70">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* FriendVerse */}
          <motion.div
            className="comparison-col friendverse p-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20, delay: 0.1 }}
            aria-label="FriendVerse comparison"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles size={24} className="text-[#7C5CFC]" aria-hidden="true" />
              <h3 className="font-heading font-semibold text-lg text-[#7C5CFC]">
                FriendVerse
              </h3>
              <span
                className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full text-white"
                style={{ background: 'linear-gradient(135deg, #7C5CFC, #A78BFA)' }}
              >
                Recommended
              </span>
            </div>
            <ul className="flex flex-col gap-3" role="list">
              {friendverse.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  role="listitem"
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'linear-gradient(135deg, #7C5CFC, #A78BFA)' }}
                    aria-hidden="true"
                  >
                    <Check size={11} className="text-white" />
                  </span>
                  <span className="text-sm font-medium text-[#2D2D2D]">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
