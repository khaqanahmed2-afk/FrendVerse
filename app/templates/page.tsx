'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Lock, Sparkles, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'
import { TinyHeart, SparkleSmall, TinyFlower, LavenderSprig } from '@/components/ui/Botanicals'

const templates = [
  {
    id: 'golden-memories',
    title: 'Golden Memories',
    category: 'Friendship Day',
    description: 'A warm, heartwarming design to celebrate the golden moments of true friendship.',
    available: true,
    gradient: 'linear-gradient(135deg, #FEF3E8 0%, #FFF5EC 50%, #FDEBD0 100%)',
    accent: '#D4A373',
    icon: <Sparkles size={12} />,
    tagColor: '#D4A373',
    tagBg: '#FEF3E8',
    illustration: (
      <svg viewBox="0 0 280 200" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF3E8" />
            <stop offset="100%" stopColor="#FDEBD0" />
          </linearGradient>
        </defs>
        <rect width="280" height="200" fill="url(#g1)" />
        {/* Soft sun / glow */}
        <circle cx="140" cy="80" r="60" fill="#FFF8F0" opacity="0.6" />
        <circle cx="140" cy="80" r="40" fill="#FFFFFF" opacity="0.8" />
        {/* Abstract friends (shapes) */}
        <path d="M120 120 Q120 90 140 90 Q160 90 160 120 L160 160 L120 160 Z" fill="#D4A373" opacity="0.4" />
        <path d="M130 130 Q130 105 150 105 Q170 105 170 130 L170 160 L130 160 Z" fill="#D4B896" opacity="0.5" />
        <circle cx="140" cy="80" r="15" fill="#D4A373" />
        <circle cx="150" cy="95" r="12" fill="#D4B896" />
        {/* Little decorative elements */}
        <path d="M140 30 L142 25 L144 30 L149 30 L145 33 L147 38 L142 35 L137 38 L139 33 L135 30 Z" fill="#D4A373" opacity="0.9" />
        {/* Hearts */}
        <path d="M137 65 C137 65 130 59 134 54 C136 52 138 53.5 139 56 C140 53.5 142 52 144 54 C148 59 141 65 139 68 Z" fill="rgba(212,163,115,0.8)" />
        <text x="140" y="165" textAnchor="middle" fill="#D4A373" fontSize="11" fontFamily="serif" opacity="0.8">Golden Memories</text>
      </svg>
    ),
  },
  { id: 'polaroid-memories', title: 'Polaroid Memories', category: 'Nostalgia', description: 'Classic polaroid frames with a vintage feel.', available: false },
  { id: 'scrapbook', title: 'Scrapbook', category: 'Handcrafted', description: 'Torn paper edges, washi tape, and cute stickers.', available: false },
  { id: 'vintage-letter', title: 'Vintage Letter', category: 'Classic', description: 'Old parchment with beautiful calligraphy.', available: false },
  { id: 'retro-journal', title: 'Retro Journal', category: '90s Vibe', description: 'Grid paper with doodles and colorful markers.', available: false },
  { id: 'anime-memories', title: 'Anime Memories', category: 'Kawaii', description: 'Soft pastel anime-style illustrations and clouds.', available: false },
  { id: 'minimal-love', title: 'Minimal Love', category: 'Modern', description: 'Clean whitespace, elegant typography, and subtle lines.', available: false },
]

export default function TemplatesPage() {
  return (
    <div className="min-h-screen relative pt-24 pb-20 px-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF9F4 100%)' }}>
      {/* Decorative Botanicals */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 animate-float opacity-50">
          <LavenderSprig size={60} />
        </div>
        <div className="absolute top-40 right-10 animate-float-2 opacity-40">
          <TinyHeart size={30} color="#D4A373" />
        </div>
        <div className="absolute bottom-20 left-1/4 animate-twinkle opacity-30">
          <SparkleSmall size={24} color="#7C5CFC" />
        </div>
      </div>

      <div className="container-max relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-block text-sm font-semibold text-[#D4A373] uppercase tracking-widest mb-4 font-body">
            Choose Your Style
          </span>
          <h1 className="font-heading text-4xl md:text-5xl text-[#2D2D2D] mb-6">
            Template <span className="font-script text-gradient-gold" style={{ fontSize: '115%' }}>Gallery</span>
          </h1>
          <p className="text-[#6E6E6E] text-lg max-w-2xl mx-auto leading-relaxed">
            Select a beautifully crafted template for your friendship card. 
            Each design is carefully handcrafted to evoke emotion and warmth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
              className={`template-card flex flex-col relative ${
                template.available ? 'template-card-available bg-white' : 'bg-[#FAFAFA]'
              }`}
            >
              {/* Illustration Area */}
              <div 
                className="relative h-56 overflow-hidden flex items-center justify-center border-b border-black/5"
                style={{ background: template.available ? template.gradient : '#F3F4F6' }}
              >
                {template.available ? (
                  template.illustration
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-40 backdrop-blur-sm bg-white/30">
                    <ImageIcon size={48} className="text-[#A1A1AA] mb-4" />
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full border border-black/10 shadow-sm">
                      <Lock size={14} className="text-[#52525B]" />
                      <span className="text-xs font-semibold text-[#52525B]">Coming Soon</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Card info */}
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`font-heading font-semibold text-xl ${template.available ? 'text-[#2D2D2D]' : 'text-[#71717A]'}`}>
                    {template.title}
                  </h3>
                  {template.available && (
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm"
                      style={{ color: template.tagColor, background: template.tagBg }}
                    >
                      {template.icon} {template.category}
                    </span>
                  )}
                </div>
                
                <p className={`text-sm leading-relaxed mb-6 flex-grow ${template.available ? 'text-[#6E6E6E]' : 'text-[#A1A1AA]'}`}>
                  {template.description}
                </p>

                {template.available ? (
                  <Link
                    href={`/create?template=${template.id}`}
                    className="btn-magic w-full text-center py-3"
                  >
                    Use Template
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-[#A1A1AA] bg-[#F4F4F5] border border-black/5 cursor-not-allowed"
                  >
                    <Lock size={14} />
                    Available Soon
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
