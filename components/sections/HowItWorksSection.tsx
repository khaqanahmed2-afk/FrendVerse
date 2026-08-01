'use client'

import { motion } from 'framer-motion'
import { LayoutTemplate, Palette, Link, Share2, ArrowRight } from 'lucide-react'
import { LavenderSprig, TinyHeart, SmallBranch, TinyFlower } from '@/components/ui/Botanicals'

const steps = [
  {
    number: '01',
    icon: LayoutTemplate,
    title: 'Choose Template',
    description: 'Pick from our curated collection of premium friendship card templates.',
    color: '#7C5CFC',
    bg: '#EDE9FE',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Customize',
    description: 'Add your personal message, photos, music, and make it uniquely yours.',
    color: '#D4A373',
    bg: '#FEF3E8',
  },
  {
    number: '03',
    icon: Link,
    title: 'Generate Link',
    description: 'We create a beautiful, unique link and QR code just for your card.',
    color: '#EC4899',
    bg: '#FCE7F3',
  },
  {
    number: '04',
    icon: Share2,
    title: 'Share & Celebrate',
    description: 'Share via WhatsApp, QR code, or any platform. Watch them smile!',
    color: '#059669',
    bg: '#D1FAE5',
  },
]

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="section-padding relative overflow-hidden"
      aria-labelledby="how-heading"
      style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF5EC 50%, #FEFCF8 100%)' }}
    >
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-8 left-8 animate-float opacity-50">
          <LavenderSprig size={60} />
        </div>
        <div className="absolute bottom-8 right-8 animate-float-2 opacity-40">
          <SmallBranch size={80} />
        </div>
        <div className="absolute top-1/3 right-12 animate-heartbeat opacity-35">
          <TinyHeart size={18} color="#D4A373" />
        </div>
        <div className="absolute bottom-1/3 left-12 animate-twinkle opacity-30">
          <TinyFlower size={22} color="#7C5CFC" />
        </div>
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A373]/40" />
            <TinyHeart size={14} color="#D4A373" className="animate-heartbeat" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A373]/40" />
          </div>

          <span className="inline-block text-sm font-semibold text-[#D4A373] uppercase tracking-widest mb-4 font-body">
            Simple as 1-2-3-4
          </span>

          <h2 id="how-heading" className="text-section-title font-heading text-[#2D2D2D] mb-4">
            How It{' '}
            <span className="font-script text-gradient-gold" style={{ fontSize: '115%' }}>
              Works
            </span>
          </h2>

          <p className="text-[#6E6E6E] text-lg max-w-md mx-auto leading-relaxed">
            Creating a beautiful friendship card takes less than 60 seconds.
          </p>
        </motion.div>

        {/* Desktop: Horizontal steps */}
        <div className="hidden md:flex items-start gap-0 relative" role="list" aria-label="Steps to create a card">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isLast = index === steps.length - 1

            return (
              <div key={step.number} className="flex items-start flex-1" role="listitem">
                {/* Step Card */}
                <motion.div
                  className="flex-1 flex flex-col items-center text-center px-4"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.15 }}
                >
                  {/* Number + Icon */}
                  <div className="relative mb-6">
                    {/* Step number */}
                    <span
                      className="absolute -top-3 -right-3 w-6 h-6 rounded-full text-xs font-bold text-white flex items-center justify-center z-10 shadow-sm"
                      style={{ background: step.color }}
                    >
                      {index + 1}
                    </span>

                    {/* Icon circle */}
                    <motion.div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-md border border-white"
                      style={{ background: step.bg }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      aria-hidden="true"
                    >
                      <Icon size={32} style={{ color: step.color }} />
                    </motion.div>
                  </div>

                  {/* Text */}
                  <h3 className="font-heading font-semibold text-lg text-[#2D2D2D] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#6E6E6E] leading-relaxed max-w-[160px]">
                    {step.description}
                  </p>
                </motion.div>

                {/* Connector arrow */}
                {!isLast && (
                  <motion.div
                    className="flex items-center justify-center mt-10 px-2 flex-shrink-0"
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                    style={{ originX: 0 }}
                    aria-hidden="true"
                  >
                    <div className="flex items-center gap-1.5">
                      <div
                        className="h-px w-8"
                        style={{ background: 'linear-gradient(90deg, rgba(212,163,115,0.5), rgba(124,92,252,0.5))' }}
                      />
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <ArrowRight size={18} style={{ color: '#D4A373' }} />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </div>
            )
          })}
        </div>

        {/* Mobile: Vertical steps */}
        <div className="flex md:hidden flex-col gap-6" role="list" aria-label="Steps to create a card">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isLast = index === steps.length - 1

            return (
              <div key={step.number} role="listitem">
                <motion.div
                  className="flex items-start gap-5"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.1 }}
                >
                  {/* Left: step icon + vertical line */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="relative">
                      <span
                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-[10px] font-bold text-white flex items-center justify-center z-10"
                        style={{ background: step.color }}
                      >
                        {index + 1}
                      </span>
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
                        style={{ background: step.bg }}
                        aria-hidden="true"
                      >
                        <Icon size={26} style={{ color: step.color }} />
                      </div>
                    </div>

                    {!isLast && (
                      <div className="flex flex-col items-center mt-2 gap-1" aria-hidden="true">
                        <div className="w-px h-4 bg-gradient-to-b from-[#D4A373]/50 to-transparent" />
                        <ArrowRight
                          size={14}
                          style={{ color: '#D4A373', transform: 'rotate(90deg)' }}
                        />
                        <div className="w-px h-2 bg-gradient-to-b from-[#D4A373]/30 to-transparent" />
                      </div>
                    )}
                  </div>

                  {/* Right: text */}
                  <div className="pt-2">
                    <h3 className="font-heading font-semibold text-lg text-[#2D2D2D] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#6E6E6E] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.a
            href="/auth"
            className="btn-primary inline-flex"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Start creating your free card now"
          >
            Start Creating Now — It's Free!
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
