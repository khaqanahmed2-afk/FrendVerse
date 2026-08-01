'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Gift, Users, Smartphone, Star } from 'lucide-react'
import { useCounter } from '@/hooks/useCounter'
import { TinyHeart, SparkleSmall } from '@/components/ui/Botanicals'

const stats = [
  { end: 10000, suffix: '+', label: 'Cards Created', icon: <Gift size={28} className="text-[#7C5CFC]" />, color: '#7C5CFC', bg: '#EDE9FE' },
  { end: 5000, suffix: '+', label: 'Happy Users', icon: <Users size={28} className="text-[#D4A373]" />, color: '#D4A373', bg: '#FEF3E8' },
  { end: 95, suffix: '%', label: 'Shared on WhatsApp', icon: <Smartphone size={28} className="text-[#059669]" />, color: '#059669', bg: '#D1FAE5' },
  { end: 49, suffix: '★', label: 'Average Rating', icon: <Star size={28} className="text-[#F59E0B]" />, color: '#F59E0B', bg: '#FEF3C7', divisor: 10 },
]

function StatCounter({
  end, suffix, label, icon, color, bg, divisor, enabled,
}: {
  end: number; suffix: string; label: string; icon: React.ReactNode; color: string; bg: string; divisor?: number; enabled: boolean
}) {
  const count = useCounter({ end, duration: 2000, enabled })
  const display = divisor ? (count / divisor).toFixed(1) : count.toLocaleString()

  return (
    <motion.div
      className="stat-card"
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      role="article"
      aria-label={`${display}${suffix} ${label}`}
    >
      <motion.div
        className="text-3xl mb-3 mx-auto w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{ background: bg }}
        animate={{ rotate: [0, -3, 3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        {icon}
      </motion.div>

      <div
        className="font-heading text-4xl font-bold mb-1 tabular-nums"
        style={{ color }}
        aria-live="polite"
      >
        {display}{suffix}
      </div>

      <p className="text-sm font-medium text-[#6E6E6E]">{label}</p>
    </motion.div>
  )
}

export default function StatsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="stats"
      className="section-padding relative overflow-hidden"
      aria-labelledby="stats-heading"
      style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF5EC 50%, #FEFCF8 100%)' }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(124,92,252,0.05) 0%, transparent 70%)',
          }}
        />
        <div className="absolute top-8 right-16 animate-twinkle opacity-35">
          <SparkleSmall size={20} color="#D4A373" />
        </div>
        <div className="absolute bottom-8 left-12 animate-heartbeat opacity-30">
          <TinyHeart size={16} color="#7C5CFC" />
        </div>
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A373]/40" />
            <SparkleSmall size={16} color="#D4A373" className="animate-twinkle" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A373]/40" />
          </div>

          <span className="inline-block text-sm font-semibold text-[#D4A373] uppercase tracking-widest mb-4 font-body">
            Numbers that Matter
          </span>

          <h2 id="stats-heading" className="text-section-title font-heading text-[#2D2D2D] mb-4">
            Spreading{' '}
            <span className="font-script text-gradient-gold" style={{ fontSize: '115%' }}>
              Joy
            </span>{' '}
            Everywhere
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          role="list"
          aria-label="Platform statistics"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              role="listitem"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.1 }}
            >
              <StatCounter {...stat} enabled={isInView} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
