'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Heart } from 'lucide-react'
import { TinyHeart, SparkleSmall, TinyFlower } from '@/components/ui/Botanicals'

// Floating hearts in the CTA background
function FloatingHeart({ x, y, size, delay, color }: { x: string; y: string; size: number; delay: number; color: string }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{
        y: [0, -20, 0],
        opacity: [0.4, 0.8, 0.4],
        scale: [1, 1.2, 1],
        rotate: [0, 10, -10, 0],
      }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <TinyHeart size={size} color={color} />
    </motion.div>
  )
}

function FloatingSparkle({ x, y, size, delay }: { x: string; y: string; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{
        y: [0, -12, 0],
        opacity: [0.3, 0.7, 0.3],
        rotate: [0, 180, 360],
      }}
      transition={{ duration: 3 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <SparkleSmall size={size} color="rgba(255,255,255,0.7)" />
    </motion.div>
  )
}

export default function CTABanner() {
  return (
    <section
      className="section-padding relative"
      aria-labelledby="cta-heading"
      style={{ background: 'linear-gradient(180deg, #FFF9F4 0%, #FEFCF8 100%)' }}
    >
      <div className="container-max">
        <motion.div
          className="cta-banner relative px-8 py-16 md:py-24 text-center overflow-hidden"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
          role="region"
          aria-labelledby="cta-heading"
        >
          {/* Floating decorations in banner */}
          <FloatingHeart x="5%" y="20%" size={20} delay={0} color="rgba(255,255,255,0.4)" />
          <FloatingHeart x="8%" y="60%" size={14} delay={1} color="rgba(212,163,115,0.6)" />
          <FloatingHeart x="92%" y="25%" size={18} delay={0.5} color="rgba(255,255,255,0.4)" />
          <FloatingHeart x="88%" y="65%" size={12} delay={1.5} color="rgba(212,163,115,0.5)" />
          <FloatingHeart x="50%" y="10%" size={16} delay={0.8} color="rgba(255,255,255,0.3)" />
          <FloatingHeart x="30%" y="80%" size={10} delay={2} color="rgba(255,255,255,0.3)" />
          <FloatingHeart x="70%" y="75%" size={12} delay={1.2} color="rgba(212,163,115,0.4)" />

          <FloatingSparkle x="15%" y="30%" size={16} delay={0.2} />
          <FloatingSparkle x="80%" y="40%" size={14} delay={0.8} />
          <FloatingSparkle x="45%" y="85%" size={12} delay={1.4} />

          {/* Decorative flowers */}
          <motion.div
            className="absolute left-8 bottom-8 opacity-30"
            animate={{ rotate: [0, 10, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <TinyFlower size={40} color="rgba(255,255,255,0.7)" />
          </motion.div>
          <motion.div
            className="absolute right-10 top-10 opacity-25"
            animate={{ rotate: [0, -8, 5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            aria-hidden="true"
          >
            <TinyFlower size={32} color="rgba(212,163,115,0.8)" />
          </motion.div>

          {/* Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Top badge */}
            <motion.div
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5, ease: 'backOut' }}
            >
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}
              >
                <Heart size={14} fill="white" stroke="none" />
                Free Forever • No Signup
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              id="cta-heading"
              className="font-heading text-white mb-4"
              style={{ fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', lineHeight: 1.15 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, type: 'spring', stiffness: 90, damping: 20 }}
            >
              Ready to Surprise Your{' '}
              <span
                className="font-script"
                style={{ fontSize: '110%', color: 'rgba(255, 240, 180, 0.95)' }}
              >
                Best Friend?
              </span>
            </motion.h2>

            {/* Sub */}
            <motion.p
              className="text-white/80 text-lg mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
            >
              Create a beautiful digital friendship card right now and make their day extra special.
              Takes less than 60 seconds.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.6, ease: 'backOut' }}
            >
              <motion.a
                href="/auth"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold font-body transition-all duration-300"
                style={{
                  background: 'white',
                  color: '#7C5CFC',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                }}
                whileTap={{ scale: 0.97 }}
                aria-label="Create your free friendship card now"
              >
                <Sparkles size={20} />
                Create Your Card Now
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight size={18} />
                </motion.span>
              </motion.a>
            </motion.div>

            {/* Trust note */}
            <motion.p
              className="text-white/60 text-sm mt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              Joined by 10,000+ happy users • No credit card needed
            </motion.p>
          </div>

          {/* Inner glow */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[32px]"
            style={{
              background: 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 60%)',
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}
