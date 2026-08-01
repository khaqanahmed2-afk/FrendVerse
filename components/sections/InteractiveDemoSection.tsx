'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, PartyPopper, Heart, Sparkles, RefreshCw } from 'lucide-react'
import { TinyHeart, SparkleSmall, TinyFlower } from '@/components/ui/Botanicals'

type CardFace = 'envelope' | 'front' | 'back'

function EnvelopeIllustration() {
  return (
    <svg viewBox="0 0 200 140" className="w-full" aria-hidden="true">
      {/* Envelope body */}
      <rect x="10" y="30" width="180" height="100" rx="8" fill="#EDE0D4" stroke="rgba(212,163,115,0.3)" strokeWidth="1" />
      {/* Envelope back fold lines */}
      <path d="M10 130 L100 75 L190 130" fill="#D4B896" opacity="0.4" />
      {/* Envelope flap open */}
      <path d="M10 30 L100 85 L190 30" fill="#C9A882" opacity="0.6" />
      <path d="M10 30 L100 85 L190 30 L190 30 Q100 0 10 30Z" fill="#D4B896" opacity="0.8" />
      {/* Seal */}
      <circle cx="100" cy="80" r="14" fill="rgba(124,92,252,0.15)" stroke="rgba(124,92,252,0.3)" strokeWidth="1" />
      <path d="M97 77 C97 77 93 73 96 70 C97.5 68.5 99 69.5 100 71.5 C101 69.5 102.5 68.5 104 70 C107 73 103 77 100 80 Z" fill="rgba(124,92,252,0.8)" />
      {/* Stamp-like decoration */}
      <rect x="155" y="40" width="24" height="18" rx="2" fill="rgba(212,163,115,0.3)" stroke="rgba(212,163,115,0.4)" strokeWidth="0.5" strokeDasharray="2,1" />
      <circle cx="167" cy="49" r="2.5" fill="#D4A373" />
      {/* Address lines */}
      <rect x="30" y="95" width="60" height="3" rx="1.5" fill="rgba(106,78,66,0.2)" />
      <rect x="30" y="102" width="45" height="3" rx="1.5" fill="rgba(106,78,66,0.15)" />
      <rect x="30" y="109" width="52" height="3" rx="1.5" fill="rgba(106,78,66,0.12)" />
    </svg>
  )
}

function CardFrontIllustration() {
  return (
    <svg viewBox="0 0 200 260" className="w-full" aria-hidden="true">
      {/* Card background */}
      <rect width="200" height="260" rx="16" fill="#FEFCF8" />
      <rect width="200" height="260" rx="16" fill="url(#cardGrad)" />
      <defs>
        <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(237,233,254,0.5)" />
          <stop offset="100%" stopColor="rgba(254,243,232,0.5)" />
        </linearGradient>
      </defs>

      {/* Top strip */}
      <rect width="200" height="4" rx="0" fill="url(#stripGrad)" />
      <defs>
        <linearGradient id="stripGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C5CFC" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#D4A373" />
        </linearGradient>
      </defs>

      {/* Illustration area */}
      <rect x="12" y="16" width="176" height="140" rx="12" fill="rgba(237,233,254,0.4)" />

      {/* Two friends */}
      <circle cx="80" cy="80" r="22" fill="#F4C09A" />
      <path d="M58 76 Q67 60 80 62 Q93 60 102 76" fill="#5C3D2E" />
      <circle cx="75" cy="78" r="2.5" fill="#3D2B1F" />
      <circle cx="85" cy="78" r="2.5" fill="#3D2B1F" />
      <path d="M76 86 Q80 90 84 86" stroke="#E8967A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <rect x="68" y="102" width="26" height="40" rx="8" fill="#7C5CFC" opacity="0.85" />

      <circle cx="125" cy="80" r="22" fill="#FDDBB4" />
      <path d="M103 76 Q112 60 125 62 Q138 60 147 76" fill="#3D2B1F" />
      <path d="M103 76 Q99 100 100 118" stroke="#3D2B1F" strokeWidth="5" strokeLinecap="round" opacity="0.7" fill="none" />
      <path d="M147 76 Q151 100 150 118" stroke="#3D2B1F" strokeWidth="5" strokeLinecap="round" opacity="0.7" fill="none" />
      <circle cx="120" cy="78" r="2.5" fill="#3D2B1F" />
      <circle cx="130" cy="78" r="2.5" fill="#3D2B1F" />
      <path d="M121 86 Q125 90 129 86" stroke="#E8967A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <rect x="113" y="102" width="26" height="40" rx="8" fill="#F7C6A3" opacity="0.9" />

      {/* Hearts + flowers floating */}
      <path d="M100 50 C100 50 94 44 98 39 C100 37 102 38.5 103 41 C104 38.5 106 37 108 39 C112 44 106 50 103 53 Z" fill="rgba(124,92,252,0.7)" />
      <path d="M55 45 C55 45 51 41 54 37.5 C55.5 36 57 37 57.5 38.5 C58 37 59.5 36 61 37.5 C64 41 60 45 57.5 47.5 Z" fill="rgba(212,163,115,0.7)" />
      <path d="M145 40 C145 40 141 36 144 32.5 C145.5 31 147 32 147.5 33.5 C148 32 149.5 31 151 32.5 C154 36 150 40 147.5 42.5 Z" fill="rgba(247,198,163,0.8)" />

      {/* Sparkles */}
      <path d="M35 50 L37 44 L39 50 L45 50 L40 54 L42 60 L37 56 L32 60 L34 54 L29 50 Z" fill="#D4A373" opacity="0.5" />
      <path d="M160 55 L162 50 L164 55 L169 55 L165 58 L167 63 L162 60 L157 63 L159 58 L155 55 Z" fill="#A78BFA" opacity="0.5" />

      {/* Message area */}
      <rect x="12" y="168" width="176" height="80" rx="12" fill="rgba(124,92,252,0.04)" stroke="rgba(124,92,252,0.08)" strokeWidth="1" />
      <text x="100" y="192" textAnchor="middle" fontFamily="serif" fontSize="10" fill="#7C5CFC" fontStyle="italic">"True friends are the ones who</text>
      <text x="100" y="207" textAnchor="middle" fontFamily="serif" fontSize="10" fill="#7C5CFC" fontStyle="italic">lift you up when you forget</text>
      <text x="100" y="222" textAnchor="middle" fontFamily="serif" fontSize="10" fill="#7C5CFC" fontStyle="italic">how to fly"</text>
      <text x="100" y="240" textAnchor="middle" fontFamily="serif" fontSize="9" fill="#D4A373">— With lots of love</text>
    </svg>
  )
}

function CardBackIllustration() {
  return (
    <svg viewBox="0 0 200 260" className="w-full" aria-hidden="true">
      <rect width="200" height="260" rx="16" fill="#FEFCF8" />
      <rect width="200" height="260" rx="16" fill="url(#backGrad)" />
      <defs>
        <linearGradient id="backGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(124,92,252,0.08)" />
          <stop offset="100%" stopColor="rgba(212,163,115,0.08)" />
        </linearGradient>
      </defs>

      {/* Top strip */}
      <rect width="200" height="4" rx="0" fill="url(#stripGrad2)" />
      <defs>
        <linearGradient id="stripGrad2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D4A373" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#7C5CFC" />
        </linearGradient>
      </defs>

      {/* FriendVerse logo / branding */}
      <circle cx="100" cy="45" r="20" fill="rgba(124,92,252,0.12)" stroke="rgba(124,92,252,0.2)" strokeWidth="1" />
      <path d="M100 37 L102 43 L108 45 L102 47 L100 53 L98 47 L92 45 L98 43 Z" fill="#7C5CFC" opacity="0.6" />

      <text x="100" y="80" textAnchor="middle" fontFamily="serif" fontSize="14" fontWeight="600" fill="#7C5CFC">FriendVerse</text>
      <text x="100" y="96" textAnchor="middle" fontFamily="serif" fontSize="8" fill="#6E6E6E">Celebrate Friendships.</text>
      <text x="100" y="108" textAnchor="middle" fontFamily="serif" fontSize="8" fill="#6E6E6E">Create Beautiful Digital Memories.</text>

      {/* QR code placeholder */}
      <rect x="60" y="128" width="80" height="80" rx="8" fill="white" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
      {/* QR pattern (decorative) */}
      {[0,1,2,3,4,5,6].map(row =>
        [0,1,2,3,4,5,6].map(col => {
          const show = ((row < 2 || row > 4) && (col < 2 || col > 4)) || (row === 3 && col === 3) || Math.random() > 0.4;
          return show ? (
            <rect key={`${row}-${col}`} x={68 + col * 9} y={136 + row * 9} width="7" height="7" rx="1" fill={
              (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2) ? '#2D2D2D' : 'rgba(45,45,45,0.4)'
            } />
          ) : null;
        })
      )}
      <text x="100" y="224" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fill="#6E6E6E">Scan to open card</text>

      {/* Decorative botanicals */}
      <text x="100" y="252" textAnchor="middle" fontFamily="serif" fontSize="8" fill="#D4A373">Made with love at friendverse.in</text>
    </svg>
  )
}

export default function InteractiveDemoSection() {
  const [face, setFace] = useState<CardFace>('envelope')
  const [isFlipping, setIsFlipping] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const advance = () => {
    if (isFlipping) return
    setIsFlipping(true)
    setTimeout(() => {
      setFace(prev => {
        if (prev === 'envelope') {
          setShowConfetti(true)
          setTimeout(() => setShowConfetti(false), 2000)
          return 'front'
        }
        if (prev === 'front') return 'back'
        return 'envelope'
      })
      setIsFlipping(false)
    }, 300)
  }

  const reset = () => {
    setFace('envelope')
    setShowConfetti(false)
  }

  const label = face === 'envelope'
    ? 'Tap to Open Card'
    : face === 'front'
    ? 'Flip to See Back'
    : 'Start Over'

  return (
    <section
      id="demo"
      className="section-padding relative"
      aria-labelledby="demo-heading"
      style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF9F4 100%)' }}
    >
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 animate-float-2 opacity-40">
          <TinyFlower size={28} color="#D4A373" />
        </div>
        <div className="absolute top-16 right-16 animate-heartbeat opacity-35">
          <TinyHeart size={18} color="#7C5CFC" />
        </div>
        <div className="absolute bottom-16 right-12 animate-twinkle opacity-30">
          <SparkleSmall size={22} color="#A78BFA" />
        </div>
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#7C5CFC]/40" />
              <SparkleSmall size={16} color="#7C5CFC" />
            </div>

            <span className="inline-block text-sm font-semibold text-[#7C5CFC] uppercase tracking-widest mb-4 font-body">
              Try It Now
            </span>

            <h2 id="demo-heading" className="text-section-title font-heading text-[#2D2D2D] mb-6">
              Experience the{' '}
              <span className="font-script text-gradient-purple" style={{ fontSize: '115%' }}>
                Magic
              </span>{' '}
              Yourself
            </h2>

            <p className="text-[#6E6E6E] text-lg leading-relaxed mb-8">
              See how your friend will experience the card — from the moment they receive
              the envelope to reading your heartfelt message.
            </p>

            {/* Steps list */}
            <div className="flex flex-col gap-4 mb-8">
              {[
                { step: 1, text: 'Envelope arrives — anticipation builds', active: face === 'envelope' },
                { step: 2, text: 'Card opens with animation & music', active: face === 'front' },
                { step: 3, text: 'QR code & shareable back panel', active: face === 'back' },
              ].map(({ step, text, active }) => (
                <motion.div
                  key={step}
                  className="flex items-center gap-4"
                  animate={{ opacity: active ? 1 : 0.5, x: active ? 4 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 flex-shrink-0"
                    style={{
                      background: active ? 'linear-gradient(135deg, #7C5CFC, #A78BFA)' : 'rgba(0,0,0,0.08)',
                      color: active ? 'white' : '#6E6E6E',
                    }}
                  >
                    {step}
                  </div>
                  <p className={`text-sm font-medium transition-colors duration-300 ${active ? 'text-[#2D2D2D]' : 'text-[#6E6E6E]'}`}>
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Music, label: 'Music', color: '#7C5CFC' },
                { icon: PartyPopper, label: 'Confetti', color: '#D4A373' },
                { icon: Heart, label: 'Emotions', color: '#EC4899' },
                { icon: Sparkles, label: 'Animations', color: '#059669' },
              ].map(({ icon: Icon, label, color }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: `${color}14`, color, border: `1px solid ${color}30` }}
                >
                  <Icon size={12} />
                  {label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive Card Demo */}
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20, delay: 0.1 }}
          >
            {/* Card container */}
            <div className="relative w-full max-w-[260px]" style={{ perspective: '1200px' }}>
              {/* Confetti explosion */}
              <AnimatePresence>
                {showConfetti && (
                  <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-sm"
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: '30%',
                          background: ['#7C5CFC', '#D4A373', '#EC4899', '#A78BFA', '#F7C6A3'][i % 5],
                        }}
                        initial={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
                        animate={{
                          y: [-20, 100 + Math.random() * 100],
                          x: [(Math.random() - 0.5) * 60],
                          opacity: [1, 1, 0],
                          rotate: Math.random() * 360,
                          scale: [1, 0.5],
                        }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: Math.random() * 0.3 }}
                      />
                    ))}
                  </div>
                )}
              </AnimatePresence>

              {/* The card itself — flip animation */}
              <motion.div
                key={face}
                initial={{ rotateY: -90, opacity: 0, scale: 0.9 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: 90, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="w-full"
              >
                <div
                  className="rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.1)]"
                  style={{ border: '1px solid rgba(212,163,115,0.15)' }}
                >
                  {face === 'envelope' && <EnvelopeIllustration />}
                  {face === 'front' && <CardFrontIllustration />}
                  {face === 'back' && <CardBackIllustration />}
                </div>
              </motion.div>

              {/* Float animation wrapper */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Action button */}
            <div className="flex flex-col items-center gap-3">
              <motion.button
                onClick={advance}
                className="btn-primary px-8 py-3.5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
              >
                <Sparkles size={18} />
                {label}
              </motion.button>

              {face !== 'envelope' && (
                <motion.button
                  onClick={reset}
                  className="flex items-center gap-2 text-sm text-[#6E6E6E] hover:text-[#7C5CFC] transition-colors"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  aria-label="Reset card demo"
                >
                  <RefreshCw size={14} />
                  Reset Demo
                </motion.button>
              )}
            </div>

            {/* Progress dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Card view progress">
              {(['envelope', 'front', 'back'] as CardFace[]).map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={face === f}
                  aria-label={`View ${f}`}
                  onClick={() => { setFace(f); setShowConfetti(false) }}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: face === f ? 24 : 8,
                    height: 8,
                    background: face === f ? '#7C5CFC' : 'rgba(0,0,0,0.12)',
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
