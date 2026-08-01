'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play, Music, Sparkles, Heart, Gift, Users, Share2, Shield } from 'lucide-react'
import { useMouseParallax } from '@/hooks/useParallax'
import {
  LavenderSprig,
  TinyHeart,
  TinyFlower,
  Leaf,
  SparkleSmall,
  SmallBranch,
  Rose,
} from '@/components/ui/Botanicals'

const avatars = [
  { initials: 'P', color: '#7C5CFC', bg: '#EDE9FE' },
  { initials: 'S', color: '#D4A373', bg: '#FEF3E8' },
  { initials: 'A', color: '#EC4899', bg: '#FCE7F3' },
  { initials: 'R', color: '#059669', bg: '#D1FAE5' },
]

const trustBadges = [
  { icon: <Gift size={14} />, label: '100% Free' },
  { icon: <Users size={14} />, label: 'No Signup' },
  { icon: <Share2 size={14} />, label: 'Instant Share' },
  { icon: <Shield size={14} />, label: 'Secure' },
]

// Floating card elements - the illustrated card in the hero
function FriendshipCardMockup({ parallax }: { parallax: { x: number; y: number } }) {
  return (
    <motion.div
      className="relative w-full max-w-[440px] mx-auto scale-105"
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        transform: `perspective(1000px) rotateX(${parallax.y * 0.4}deg) rotateY(${parallax.x * 0.4}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Outer card shadow */}
      <div
        className="absolute inset-0 rounded-[28px] opacity-30"
        style={{
          background: 'rgba(124,92,252,0.15)',
          filter: 'blur(30px)',
          transform: 'translateY(20px) scale(0.95)',
        }}
      />

      {/* Main Card */}
      <div
        className="relative rounded-[28px] overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #FEFCF8 0%, #FFF5EC 40%, #FDEBD0 100%)',
          border: '1px solid rgba(212,163,115,0.2)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.1), 0 4px 20px rgba(124,92,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        {/* Card top strip */}
        <div
          className="h-2 w-full"
          style={{ background: 'linear-gradient(90deg, #7C5CFC, #A78BFA, #D4A373)' }}
        />

        <div className="p-7">
          {/* Card header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="font-script text-[#7C5CFC] text-lg leading-none">Happy Friendship Day!</p>
              <p className="font-body text-[#6E6E6E] text-xs mt-1 flex items-center gap-1">A surprise from Priya <Sparkles size={10} className="text-[#D4A373]" /></p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7C5CFC] to-[#A78BFA] flex items-center justify-center shadow-sm">
              <Heart size={16} className="text-white fill-white" />
            </div>
          </div>

          {/* Illustration area */}
          <div
            className="relative rounded-2xl overflow-hidden mb-5 flex items-center justify-center"
            style={{
              height: '180px',
              background: 'linear-gradient(135deg, #EDE9FE 0%, #FEF3E8 50%, #FCE7F3 100%)',
            }}
          >
            {/* Watercolor-style illustrated figures (SVG) */}
            <svg viewBox="0 0 280 180" className="w-full h-full" aria-label="Two friends illustration">
              {/* Background floral elements */}
              <ellipse cx="140" cy="90" rx="100" ry="70" fill="rgba(212,163,115,0.08)" />

              {/* Flowers in background */}
              <circle cx="40" cy="60" r="12" fill="rgba(167,139,250,0.3)" />
              <circle cx="40" cy="60" r="6" fill="rgba(167,139,250,0.5)" />
              {[0, 60, 120, 180, 240, 300].map((a, i) => {
                const cx = (40 + 10 * Math.sin(a * Math.PI / 180)).toFixed(2)
                const cy = (60 - 10 * Math.cos(a * Math.PI / 180)).toFixed(2)
                return (
                  <ellipse
                    key={i}
                    cx={cx}
                    cy={cy}
                    rx="5" ry="7"
                    fill="rgba(167,139,250,0.4)"
                    transform={`rotate(${a} ${cx} ${cy})`}
                  />
                )
              })}

              <circle cx="240" cy="55" r="10" fill="rgba(212,163,115,0.3)" />
              <circle cx="240" cy="55" r="5" fill="rgba(247,198,163,0.7)" />
              {[0, 60, 120, 180, 240, 300].map((a, i) => {
                const cx = (240 + 9 * Math.sin(a * Math.PI / 180)).toFixed(2)
                const cy = (55 - 9 * Math.cos(a * Math.PI / 180)).toFixed(2)
                return (
                  <ellipse key={i}
                    cx={cx}
                    cy={cy}
                    rx="4.5" ry="7" fill="rgba(212,163,115,0.7)"
                    transform={`rotate(${a} ${cx} ${cy})`}
                  />
                )
              })}

              {/* Leaves */}
              <path d="M60 140 Q70 110 85 120" stroke="#6A4E42" strokeWidth="1.5" fill="none" opacity="0.5" />
              <path d="M220 150 Q210 120 200 130" stroke="#6A4E42" strokeWidth="1.5" fill="none" opacity="0.5" />

              {/* Person 1 (left) - stylized watercolor figure */}
              <g opacity="0.9">
                {/* Head */}
                <circle cx="105" cy="72" r="22" fill="#F4C09A" stroke="rgba(212,163,115,0.3)" strokeWidth="1" />
                {/* Hair */}
                <path d="M83 66 Q90 48 105 50 Q120 48 127 66" fill="#5C3D2E" opacity="0.85" />
                <path d="M85 70 Q80 60 83 55 Q86 68 85 70Z" fill="#5C3D2E" opacity="0.7" />
                {/* Eyes */}
                <circle cx="99" cy="72" r="2.5" fill="#3D2B1F" />
                <circle cx="111" cy="72" r="2.5" fill="#3D2B1F" />
                <circle cx="100" cy="71" r="1" fill="white" />
                <circle cx="112" cy="71" r="1" fill="white" />
                {/* Smile */}
                <path d="M100 79 Q105 84 110 79" stroke="#E8967A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                {/* Body */}
                <rect x="88" y="94" width="34" height="50" rx="8" fill="#6D9EEB" opacity="0.85" />
                {/* Arms */}
                <path d="M122 100 Q145 105 155 115" stroke="#F4C09A" strokeWidth="8" strokeLinecap="round" />
              </g>

              {/* Person 2 (right) */}
              <g opacity="0.9">
                {/* Head */}
                <circle cx="178" cy="72" r="22" fill="#FDDBB4" stroke="rgba(212,163,115,0.3)" strokeWidth="1" />
                {/* Hair (long) */}
                <path d="M156 70 Q158 45 178 47 Q198 45 200 70" fill="#3D2B1F" opacity="0.85" />
                <path d="M156 70 Q152 90 155 110" stroke="#3D2B1F" strokeWidth="6" strokeLinecap="round" opacity="0.7" fill="none" />
                <path d="M200 70 Q204 90 201 110" stroke="#3D2B1F" strokeWidth="6" strokeLinecap="round" opacity="0.7" fill="none" />
                {/* Eyes */}
                <circle cx="172" cy="72" r="2.5" fill="#3D2B1F" />
                <circle cx="184" cy="72" r="2.5" fill="#3D2B1F" />
                <circle cx="173" cy="71" r="1" fill="white" />
                <circle cx="185" cy="71" r="1" fill="white" />
                {/* Smile */}
                <path d="M172 79 Q178 84 184 79" stroke="#E8967A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                {/* Body */}
                <rect x="162" y="94" width="34" height="50" rx="8" fill="#F6A5C0" opacity="0.85" />
                {/* Arms */}
                <path d="M162 100 Q140 105 130 115" stroke="#FDDBB4" strokeWidth="8" strokeLinecap="round" />
              </g>

              {/* Joined hands in middle */}
              <ellipse cx="140" cy="117" rx="14" ry="8" fill="rgba(244,192,154,0.6)" />

              {/* Floating hearts */}
              <path d="M135 50 C135 50 128 43 133 38 C136 35 139 37 140 40 C141 37 144 35 147 38 C152 43 145 50 140 54 Z" fill="rgba(124,92,252,0.6)" />
              <path d="M160 35 C160 35 155 30 159 26 C161 24 163 25.5 164 27.5 C165 25.5 167 24 169 26 C173 30 168 35 164 38 Z" fill="rgba(212,163,115,0.7)" />
              <path d="M120 40 C120 40 116 36 119 33 C120.5 31.5 122 32.5 122.5 34 C123 32.5 124.5 31.5 126 33 C129 36 125 40 122.5 42 Z" fill="rgba(247,198,163,0.8)" />

              {/* Sparkles */}
              <path d="M75 45 L77 42 L79 45 L77 48 Z" fill="rgba(212,163,115,0.7)" />
              <path d="M205 40 L207 37 L209 40 L207 43 Z" fill="rgba(124,92,252,0.6)" />
              <path d="M65 100 L67 97 L69 100 L67 103 Z" fill="rgba(167,139,250,0.5)" />
            </svg>

            {/* Music note floating */}
            <motion.div
              className="absolute top-3 left-4 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(124,92,252,0.12)',
                border: '1px solid rgba(124,92,252,0.2)',
                color: '#7C5CFC',
              }}
              animate={{ y: [0, -4, 0], opacity: [1, 0.8, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Music size={12} />
              <span>♪ Playing...</span>
            </motion.div>

            {/* Confetti dots */}
            {[
              { x: '80%', y: '15%', color: '#7C5CFC', size: 6 },
              { x: '88%', y: '45%', color: '#D4A373', size: 5 },
              { x: '75%', y: '70%', color: '#F7C6A3', size: 7 },
              { x: '15%', y: '80%', color: '#A78BFA', size: 5 },
            ].map((dot, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{ left: dot.x, top: dot.y, width: dot.size, height: dot.size, background: dot.color, opacity: 0.7 }}
                animate={{ y: [0, -8, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>

          {/* Card message */}
          <div
            className="rounded-2xl p-4 mb-4"
            style={{ background: 'rgba(124,92,252,0.04)', border: '1px solid rgba(124,92,252,0.08)' }}
          >
            <p className="font-script text-[#7C5CFC] text-base leading-relaxed inline-flex items-center gap-1">
              "True friends are like stars <Sparkles size={14} className="text-[#A78BFA]" />
            </p>
            <p className="font-script text-[#7C5CFC] text-base leading-relaxed">
              You don't always see them,
            </p>
            <p className="font-script text-[#7C5CFC] text-base leading-relaxed inline-flex items-center gap-1">
              but you know they're always there <Heart size={14} className="text-[#A78BFA] fill-[#A78BFA]" />"
            </p>
          </div>

          {/* Card actions */}
          <div className="flex items-center gap-2">
            <div
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium"
              style={{
                background: 'linear-gradient(135deg, #7C5CFC, #A78BFA)',
                color: 'white',
              }}
            >
              <Sparkles size={14} />
              Open Card
            </div>
            <div
              className="flex items-center justify-center px-3 py-2.5 rounded-xl text-sm"
              style={{ background: 'rgba(0,0,0,0.04)', color: '#6E6E6E' }}
            >
              Share
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements around the card */}
      <motion.div
        className="absolute -top-6 -right-4 animate-twinkle"
        animate={{ rotate: [0, 10, -10, 0], y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SparkleSmall size={28} color="#D4A373" />
      </motion.div>
      <motion.div
        className="absolute -bottom-4 -left-5 animate-float-2"
        animate={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <TinyFlower size={32} color="#7C5CFC" />
      </motion.div>
      <motion.div
        className="absolute top-1/3 -right-8 opacity-60"
        animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <TinyHeart size={22} color="#D4A373" />
      </motion.div>
    </motion.div>
  )
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const parallax = useMouseParallax(12)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  }

  const itemVariants = {
    hidden: { y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } },
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center pt-20"
      aria-label="Hero section"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient blobs */}
        <div
          className="absolute top-20 left-0 w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(124,92,252,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-20 right-0 w-[400px] h-[400px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(212,163,115,0.2) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />

        {/* Botanical decorations */}
        <div className="absolute top-24 left-4 md:left-8 animate-float opacity-60">
          <LavenderSprig size={70} />
        </div>
        <div className="absolute bottom-32 left-6 md:left-16 animate-float-2 opacity-50">
          <SmallBranch size={80} />
        </div>
        <div className="absolute top-32 right-4 md:right-8 animate-float-3 opacity-40">
          <Rose size={44} />
        </div>
        <div className="absolute bottom-40 right-8 md:right-16 animate-float opacity-50">
          <Leaf size={36} color="#6A4E42" />
        </div>

        {/* Scattered hearts & sparkles */}
        <div className="absolute top-40 left-1/4 animate-heartbeat opacity-40">
          <TinyHeart size={16} color="#7C5CFC" />
        </div>
        <div className="absolute top-56 right-1/3 animate-twinkle opacity-50">
          <SparkleSmall size={18} color="#D4A373" />
        </div>
        <div className="absolute bottom-48 left-1/3 animate-twinkle-2 opacity-40">
          <TinyFlower size={20} color="#A78BFA" />
        </div>
        <div className="absolute top-1/2 left-8 animate-drift opacity-30">
          <TinyHeart size={12} color="#D4A373" />
        </div>
      </div>

      <div className="container-max relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-16 lg:py-24">
          {/* Left Content */}
          <motion.div style={{ y: textY, opacity }} className="lg:col-span-6 xl:col-span-5 z-20">
            <motion.div
              className="flex flex-col"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Top badge */}
              <motion.div variants={itemVariants} className="mb-6">
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#7C5CFC]/10 border border-[#7C5CFC]/20 text-[#7C5CFC]"
                >
                  <Sparkles size={14} />
                  Friendship Day Special
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1 variants={itemVariants} className="text-hero font-heading mb-6 relative leading-tight">
                <span className="text-[#2D2D2D] block">Create a Beautiful </span>
                <span className="relative inline-block mt-1">
                  <span
                    className="font-script block leading-tight"
                    style={{
                      fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                      background: 'linear-gradient(135deg, #7C5CFC 0%, #D4A373 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Digital Friendship Card
                  </span>
                  {/* Underline decoration */}
                  <motion.svg
                    viewBox="0 0 320 12"
                    className="absolute -bottom-2 left-0 w-full"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
                  >
                    <motion.path
                      d="M 4 6 Q 80 10 160 6 Q 240 2 316 6"
                      fill="none"
                      stroke="url(#heroUnderlineGrad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="heroUnderlineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#D4A373" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </span>
                <span className="text-[#2D2D2D] block mt-2">in Just 60 Seconds.</span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                variants={itemVariants}
                className="text-[#6E6E6E] text-lg leading-relaxed mb-8 max-w-md font-body"
              >
                Surprise your best friend with a personalized, animated card full of love, music,
                and memories no design skills needed.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-8">
                <motion.a
                  href="/auth"
                  className="btn-primary"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Create your free friendship card now"
                >
                  <Sparkles size={18} />
                  Create Free Card
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                </motion.a>

                <motion.button
                  className="btn-secondary"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Watch how FriendVerse works"
                >
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7C5CFC] to-[#A78BFA] flex items-center justify-center shadow-sm">
                    <Play size={12} className="text-white ml-0.5" />
                  </span>
                  Watch Demo
                </motion.button>
              </motion.div>

              {/* Trust Row */}
              <motion.div variants={itemVariants} className="flex items-center gap-4 flex-wrap">
                {/* Avatar stack */}
                <div className="flex items-center" aria-label="10,000 happy users">
                  <div className="flex -space-x-2">
                    {avatars.map((avatar, i) => (
                      <motion.div
                        key={i}
                        className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-sm font-semibold shadow-sm"
                        style={{ background: avatar.bg, color: avatar.color, zIndex: avatars.length - i }}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                      >
                        {avatar.initials}
                      </motion.div>
                    ))}
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-semibold text-[#2D2D2D]">10,000+ users</p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <span key={i} className="text-[#D4A373] text-xs">★</span>
                      ))}
                      <span className="text-[#6E6E6E] text-xs ml-1">4.9/5</span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-px h-8 bg-black/08 hidden sm:block" />

                {/* Trust badges */}
                <div className="flex items-center gap-2 flex-wrap">
                  {trustBadges.map((badge, i) => (
                    <motion.span
                      key={badge.label}
                      className="badge-trust text-xs"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.9 + i * 0.08, duration: 0.4, ease: 'backOut' }}
                    >
                      <span>{badge.icon}</span>
                      {badge.label}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right — Card Mockup */}
          <motion.div
            className="relative flex justify-center lg:justify-end lg:col-span-6 xl:col-span-7"
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 90, damping: 20, delay: 0.2 }}
          >
            <FriendshipCardMockup parallax={parallax} />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-hidden="true"
      >
        <span className="text-xs text-[#6E6E6E] font-body tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-[#7C5CFC]/60 to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
