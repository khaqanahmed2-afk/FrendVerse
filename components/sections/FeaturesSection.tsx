'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Sparkles, Music, Gamepad2, PartyPopper, MessageSquare, Images,
  Share2, QrCode, Smartphone, Zap, Send, Link2,
} from 'lucide-react'
import { TinyHeart, SparkleSmall, TinyFlower } from '@/components/ui/Botanicals'

const features = [
  { icon: Sparkles, title: 'Beautiful Animations', description: 'Stunning entrance envelopes and cinematic reveal animations', color: '#7C5CFC', bg: '#EDE9FE' },
  { icon: Music, title: 'Background Music', description: 'Add the perfect song that plays when they open the card', color: '#D4A373', bg: '#FEF3E8' },
  { icon: Gamepad2, title: 'Scratch Card', description: 'A hidden surprise message revealed with a scratch gesture', color: '#EC4899', bg: '#FCE7F3' },
  { icon: PartyPopper, title: 'Confetti Burst', description: 'Colorful confetti explosion fills the screen with joy', color: '#059669', bg: '#D1FAE5' },
  { icon: MessageSquare, title: 'Custom Messages', description: 'Heartfelt custom messages in beautiful script typography', color: '#F59E0B', bg: '#FEF3C7' },
  { icon: Images, title: 'Photo Gallery', description: 'Add photos of your favorite memories together', color: '#3B82F6', bg: '#DBEAFE' },
  { icon: Share2, title: 'Instant Sharing', description: 'One-click share to anyone, anywhere in the world', color: '#7C5CFC', bg: '#EDE9FE' },
  { icon: Send, title: 'WhatsApp Sharing', description: 'Share directly to WhatsApp with a single tap', color: '#059669', bg: '#D1FAE5' },
  { icon: QrCode, title: 'QR Code Sharing', description: 'Generate a scannable QR code for physical surprises', color: '#D4A373', bg: '#FEF3E8' },
  { icon: Smartphone, title: 'Mobile Friendly', description: 'Pixel-perfect on every device — phone, tablet, or desktop', color: '#EC4899', bg: '#FCE7F3' },
  { icon: Zap, title: 'Fast Loading', description: 'Cards load instantly — no waiting, pure delight', color: '#F59E0B', bg: '#FEF3C7' },
  { icon: Link2, title: 'Unique Link', description: 'Every card gets a beautiful unique link to share', color: '#3B82F6', bg: '#DBEAFE' },
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const Icon = feature.icon

  return (
    <motion.div
      className="feature-card p-6 group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.05 }}
      role="article"
      aria-label={feature.title}
    >
      {/* Icon */}
      <motion.div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
        style={{ background: feature.bg }}
        whileHover={{ rotate: [0, -5, 5, 0], transition: { duration: 0.4 } }}
      >
        <Icon size={22} style={{ color: feature.color }} />
      </motion.div>

      {/* Title */}
      <h3 className="font-heading font-semibold text-base text-[#2D2D2D] mb-2 group-hover:text-[#7C5CFC] transition-colors duration-300">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-[#6E6E6E] leading-relaxed">
        {feature.description}
      </p>

      {/* Hover accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left"
        style={{ background: `linear-gradient(90deg, ${feature.color}, transparent)` }}
      />
    </motion.div>
  )
}

export default function FeaturesSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      id="features"
      className="section-padding relative"
      aria-labelledby="features-heading"
      style={{ background: 'linear-gradient(180deg, #FFF9F4 0%, #FEFCF8 50%, #FFF9F4 100%)' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute right-0 top-1/4 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #7C5CFC, transparent)', filter: 'blur(60px)' }}
        />
        <div className="absolute top-16 right-16 animate-twinkle opacity-40">
          <SparkleSmall size={20} color="#D4A373" />
        </div>
        <div className="absolute bottom-20 left-12 animate-float-3 opacity-35">
          <TinyFlower size={24} color="#A78BFA" />
        </div>
        <div className="absolute top-1/2 right-8 animate-heartbeat opacity-30">
          <TinyHeart size={16} color="#7C5CFC" />
        </div>
      </div>

      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Divider decoration */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A373]/40" />
            <TinyHeart size={14} color="#7C5CFC" className="animate-heartbeat" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A373]/40" />
          </div>

          <span className="inline-block text-sm font-semibold text-[#7C5CFC] uppercase tracking-widest mb-4 font-body">
            Everything You Need
          </span>

          <h2
            id="features-heading"
            className="text-section-title font-heading text-[#2D2D2D] mb-4"
          >
            Features Made with{' '}
            <span className="font-script text-gradient-purple" style={{ fontSize: '110%' }}>
              Love
            </span>
          </h2>

          <p className="text-[#6E6E6E] text-lg max-w-xl mx-auto leading-relaxed font-body">
            Every feature is thoughtfully crafted to make your friendship card
            feel magical and truly unforgettable.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
          role="list"
          aria-label="Features list"
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
