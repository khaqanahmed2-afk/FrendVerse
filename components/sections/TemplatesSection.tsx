'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, ArrowRight, Star, Sparkles, Moon, Flower2 } from 'lucide-react'
import { TinyHeart, SparkleSmall, TinyFlower, LavenderSprig } from '@/components/ui/Botanicals'

const templates = [
  {
    id: 'golden-memories',
    title: 'Golden Memories',
    category: 'Friendship Day',
    description: 'A warm, heartwarming design to celebrate the golden moments of true friendship.',
    popular: true,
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
        <circle cx="140" cy="100" r="55" fill="rgba(212,163,115,0.15)" />
        <circle cx="140" cy="100" r="35" fill="rgba(212,163,115,0.25)" />
        {/* Two people */}
        <circle cx="120" cy="85" r="18" fill="#F4C09A" />
        <path d="M102 82 Q108 70 120 72 Q132 70 138 82" fill="#5C3D2E" />
        <rect x="108" y="103" width="24" height="35" rx="6" fill="#7C5CFC" opacity="0.8" />
        <circle cx="160" cy="85" r="18" fill="#FDDBB4" />
        <path d="M142 82 Q148 70 160 72 Q172 70 178 82" fill="#3D2B1F" />
        <rect x="148" y="103" width="24" height="35" rx="6" fill="#F7C6A3" opacity="0.9" />
        {/* Gold stars */}
        <path d="M60 50 L63 44 L66 50 L72 50 L67 55 L69 62 L63 57 L57 62 L59 55 L54 50 Z" fill="#D4A373" opacity="0.7" />
        <path d="M210 45 L212 40 L214 45 L219 45 L215 49 L217 54 L212 50 L207 54 L209 49 L205 45 Z" fill="#D4A373" opacity="0.8" />
        <path d="M140 30 L142 25 L144 30 L149 30 L145 33 L147 38 L142 35 L137 38 L139 33 L135 30 Z" fill="#D4A373" opacity="0.9" />
        {/* Hearts */}
        <path d="M137 65 C137 65 130 59 134 54 C136 52 138 53.5 139 56 C140 53.5 142 52 144 54 C148 59 141 65 139 68 Z" fill="rgba(212,163,115,0.8)" />
        <text x="140" y="165" textAnchor="middle" fill="#D4A373" fontSize="11" fontFamily="serif" opacity="0.8">Golden Memories</text>
      </svg>
    ),
  },
  {
    id: 'purple-dreams',
    title: 'Purple Dreams',
    category: 'Best Friend',
    description: 'Dreamy purple hues with magical sparkles for your most special person.',
    popular: false,
    gradient: 'linear-gradient(135deg, #EDE9FE 0%, #F3EEFF 50%, #EDE9FE 100%)',
    accent: '#7C5CFC',
    icon: <Moon size={12} />,
    tagColor: '#7C5CFC',
    tagBg: '#EDE9FE',
    illustration: (
      <svg viewBox="0 0 280 200" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EDE9FE" />
            <stop offset="100%" stopColor="#F3EEFF" />
          </linearGradient>
        </defs>
        <rect width="280" height="200" fill="url(#g2)" />
        {/* Moon */}
        <circle cx="230" cy="40" r="25" fill="rgba(167,139,250,0.3)" />
        <circle cx="240" cy="35" r="20" fill="#F3EEFF" />
        {/* Stars scattered */}
        {[[50,30],[80,60],[200,25],[170,55],[100,20],[230,80]].map(([x,y],i) => (
          <path key={i} d={`M${x} ${y} L${x+2} ${y-4} L${x+4} ${y} L${x+8} ${y} L${x+5} ${y+3} L${x+6} ${y+7} L${x+2} ${y+4} L${x-2} ${y+7} L${x-1} ${y+3} L${x-4} ${y} Z`} fill="#A78BFA" opacity={0.4 + i * 0.08} />
        ))}
        {/* Two friends under moon */}
        <circle cx="115" cy="105" r="20" fill="#F4C09A" />
        <path d="M95 100 Q103 86 115 88 Q127 86 135 100" fill="#4A3020" />
        <rect x="103" y="125" width="26" height="40" rx="7" fill="#7C5CFC" opacity="0.85" />
        <circle cx="165" cy="105" r="20" fill="#FDDBB4" />
        <path d="M145 100 Q153 86 165 88 Q177 86 185 100" fill="#2D1F0F" />
        <rect x="153" y="125" width="26" height="40" rx="7" fill="#A78BFA" opacity="0.85" />
        {/* Hearts */}
        <path d="M138 75 C138 75 132 70 136 65 C138 63 140 64.5 140 66.5 C141 64.5 143 63 145 65 C149 70 143 75 140 78 Z" fill="rgba(124,92,252,0.7)" />
        <text x="140" y="178" textAnchor="middle" fill="#7C5CFC" fontSize="11" fontFamily="serif" opacity="0.8">Purple Dreams</text>
      </svg>
    ),
  },
  {
    id: 'blossom-love',
    title: 'Blossom & Love',
    category: 'Forever Friends',
    description: 'Floral watercolor design bursting with petals and friendship warmth.',
    popular: false,
    gradient: 'linear-gradient(135deg, #FCE7F3 0%, #FFF0F5 50%, #FDE8EE 100%)',
    accent: '#EC4899',
    icon: <Flower2 size={12} />,
    tagColor: '#EC4899',
    tagBg: '#FCE7F3',
    illustration: (
      <svg viewBox="0 0 280 200" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCE7F3" />
            <stop offset="100%" stopColor="#FDE8EE" />
          </linearGradient>
        </defs>
        <rect width="280" height="200" fill="url(#g3)" />
        {/* Flowers scattered */}
        {[[45,45],[230,40],[50,150],[230,145],[140,25]].map(([cx,cy],i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={6} fill="#FFF0A0" />
            {[0,60,120,180,240,300].map((a,j) => {
              const petCX = (cx + 9*Math.sin(a*Math.PI/180)).toFixed(2)
              const petCY = (cy - 9*Math.cos(a*Math.PI/180)).toFixed(2)
              return (
                <ellipse key={j} cx={petCX} cy={petCY} rx="4.5" ry="6.5" fill="#F9A8D4" opacity="0.7" transform={`rotate(${a} ${petCX} ${petCY})`} />
              )
            })}
          </g>
        ))}
        {/* Two friends */}
        <circle cx="115" cy="105" r="20" fill="#F4C09A" />
        <path d="M95 100 Q103 85 115 87 Q127 85 135 100" fill="#5C3D2E" opacity="0.9" />
        <rect x="103" y="125" width="26" height="40" rx="7" fill="#EC4899" opacity="0.7" />
        <circle cx="165" cy="105" r="20" fill="#FDDBB4" />
        <path d="M145 100 Q153 85 165 87 Q177 85 185 100" fill="#3D2B1F" opacity="0.9" />
        <rect x="153" y="125" width="26" height="40" rx="7" fill="#F9A8D4" opacity="0.8" />
        <path d="M138 73 C138 73 132 67 136 62 C138 60 140 61.5 140 63.5 C141 61.5 143 60 145 62 C149 67 143 73 140 76 Z" fill="rgba(236,72,153,0.7)" />
        <text x="140" y="178" textAnchor="middle" fill="#EC4899" fontSize="11" fontFamily="serif" opacity="0.8">Blossom & Love</text>
      </svg>
    ),
  },
]

function TemplateCard({ template, index }: { template: typeof templates[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.article
      className="template-card relative"
      style={{ background: template.gradient }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.15 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      aria-label={`${template.title} template — ${template.category}`}
    >
      {/* Popular badge */}
      {template.popular && (
        <div
          className="absolute top-4 left-4 z-20 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shadow-sm"
          style={{ background: template.accent, color: 'white' }}
        >
          <Star size={10} fill="white" />
          Popular
        </div>
      )}

      {/* Illustration */}
      <div className="relative h-52 overflow-hidden" aria-hidden="true">
        {template.illustration}

        {/* Hover overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center gap-3"
              style={{ background: 'rgba(0,0,0,0.08)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.button
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white shadow-lg"
                style={{ background: 'rgba(0,0,0,0.5)' }}
                initial={{ scale: 0.8, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                aria-label={`Preview ${template.title}`}
              >
                <Eye size={16} />
                Preview
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card info */}
      <div className="p-5 bg-white/80 backdrop-blur-sm">
        {/* Category tag */}
        <span
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-3"
          style={{ color: template.tagColor, background: template.tagBg }}
        >
          {template.icon} {template.category}
        </span>

        <h3 className="font-heading font-semibold text-lg text-[#2D2D2D] mb-1.5">
          {template.title}
        </h3>
        <p className="text-sm text-[#6E6E6E] leading-relaxed mb-4">
          {template.description}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:opacity-90"
            style={{ background: template.accent, color: 'white' }}
            aria-label={`Use ${template.title} template`}
          >
            Use Template
            <ArrowRight size={14} />
          </button>
          <button
            className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#6E6E6E] bg-white/80 border border-black/08 hover:text-[#2D2D2D] transition-colors"
            aria-label={`Preview ${template.title}`}
          >
            <Eye size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default function TemplatesSection() {
  return (
    <section
      id="templates"
      className="section-padding relative"
      aria-labelledby="templates-heading"
      style={{ background: 'linear-gradient(180deg, #FFF9F4 0%, #FEFCF8 100%)' }}
    >
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-12 right-8 animate-float opacity-40">
          <LavenderSprig size={55} />
        </div>
        <div className="absolute bottom-16 left-8 animate-twinkle opacity-35">
          <TinyFlower size={26} color="#D4A373" />
        </div>
        <div className="absolute top-1/2 left-4 animate-heartbeat opacity-30">
          <TinyHeart size={16} color="#EC4899" />
        </div>
        <div className="absolute top-20 left-20 animate-twinkle-2 opacity-30">
          <SparkleSmall size={18} color="#A78BFA" />
        </div>
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#7C5CFC]/40" />
            <SparkleSmall size={16} color="#7C5CFC" className="animate-twinkle" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#7C5CFC]/40" />
          </div>

          <span className="inline-block text-sm font-semibold text-[#7C5CFC] uppercase tracking-widest mb-4 font-body">
            Ready-Made Designs
          </span>

          <h2 id="templates-heading" className="text-section-title font-heading text-[#2D2D2D] mb-4">
            Choose Your{' '}
            <span className="font-script text-gradient-purple" style={{ fontSize: '115%' }}>
              Template
            </span>
          </h2>

          <p className="text-[#6E6E6E] text-lg max-w-md mx-auto leading-relaxed">
            Every template is a work of art, designed to make your friend feel truly special.
          </p>
        </motion.div>

        {/* Templates Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Template cards"
        >
          {templates.map((template, index) => (
            <TemplateCard key={template.id} template={template} index={index} />
          ))}
        </div>

        {/* View all button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <a
            href="/templates"
            className="btn-secondary inline-flex"
            aria-label="Browse all friendship card templates"
          >
            Browse All Templates
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
