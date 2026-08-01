'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { TinyHeart, TinyFlower, SparkleSmall } from '@/components/ui/Botanicals'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    cardType: 'Golden Memories',
    rating: 5,
    review:
      'I sent this card to my best friend on Friendship Day and she literally cried! The animation, the music, and the beautiful design — it felt so personal and premium. She said it was the most beautiful thing she ever received digitally. 100% going to use FriendVerse for every occasion!',
    avatar: 'PS',
    avatarBg: '#EDE9FE',
    avatarColor: '#7C5CFC',
  },
  {
    id: 2,
    name: 'Rahul Gupta',
    location: 'Delhi, India',
    cardType: 'Purple Dreams',
    rating: 5,
    review:
      'Amazing platform! The scratch card feature blew my friend\'s mind — she had no idea what was inside and when she scratched it open, confetti burst out everywhere! The music was perfect too. FriendVerse makes you look like a super thoughtful person effortlessly!',
    avatar: 'RG',
    avatarBg: '#FEF3E8',
    avatarColor: '#D4A373',
  },
  {
    id: 3,
    name: 'Anjali Patel',
    location: 'Bangalore, India',
    cardType: 'Blossom & Love',
    rating: 5,
    review:
      'The quality of these cards is unbelievable for something that\'s completely free. I shared it on WhatsApp and my friend was stunned — she kept asking which app I used. The card loaded instantly and worked perfectly on her old phone. Absolutely gorgeous design!',
    avatar: 'AP',
    avatarBg: '#FCE7F3',
    avatarColor: '#EC4899',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Pune, India',
    cardType: 'Golden Memories',
    rating: 5,
    review:
      'I was skeptical at first but WOW. Created a card in under 2 minutes and my bestie was floored. The envelope opening animation is so satisfying to watch! The QR code sharing was perfect for sharing at a party. FriendVerse is now my go-to for all celebrations!',
    avatar: 'VS',
    avatarBg: '#D1FAE5',
    avatarColor: '#059669',
  },
  {
    id: 5,
    name: 'Meera Krishnan',
    location: 'Chennai, India',
    cardType: 'Purple Dreams',
    rating: 5,
    review:
      'The most thoughtful digital gifting experience I\'ve ever seen. The card remembered my friend\'s name, played her favourite type of music, and the message area was so beautifully formatted. She screenshotted every single page and saved them forever. Pure magic!',
    avatar: 'MK',
    avatarBg: '#FEF3C7',
    avatarColor: '#F59E0B',
  },
]

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const goTo = (index: number, dir: number) => {
    setDirection(dir)
    setActiveIndex(index)
  }

  const goNext = () => {
    goTo((activeIndex + 1) % testimonials.length, 1)
  }

  const goPrev = () => {
    goTo((activeIndex - 1 + testimonials.length) % testimonials.length, -1)
  }

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(goNext, 5000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [activeIndex])

  const slide = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0, scale: 0.95 }),
  }

  return (
    <section
      id="testimonials"
      className="section-padding relative overflow-hidden"
      aria-labelledby="testimonials-heading"
      style={{ background: 'linear-gradient(180deg, #FFF9F4 0%, #FEFCF8 100%)' }}
    >
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 80% 20%, rgba(212,163,115,0.06) 0%, transparent 60%)' }}
        />
        <div className="absolute top-12 left-8 animate-float-2 opacity-40">
          <TinyFlower size={26} color="#D4A373" />
        </div>
        <div className="absolute bottom-12 right-10 animate-heartbeat opacity-35">
          <TinyHeart size={18} color="#7C5CFC" />
        </div>
        <div className="absolute top-1/3 right-6 animate-twinkle opacity-30">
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
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A373]/40" />
            <TinyHeart size={14} color="#D4A373" className="animate-heartbeat" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A373]/40" />
          </div>

          <span className="inline-block text-sm font-semibold text-[#D4A373] uppercase tracking-widest mb-4 font-body">
            Real Stories
          </span>

          <h2 id="testimonials-heading" className="text-section-title font-heading text-[#2D2D2D] mb-4">
            Friends are{' '}
            <span className="font-script text-gradient-gold" style={{ fontSize: '115%' }}>
              Talking
            </span>
          </h2>

          <p className="text-[#6E6E6E] text-lg max-w-md mx-auto leading-relaxed">
            10,000+ people have surprised their best friends with FriendVerse. Here&apos;s what they say.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          {/* Main testimonial */}
          <div className="relative overflow-hidden min-h-[300px] sm:min-h-[260px]" role="region" aria-live="polite" aria-label="Testimonials carousel">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="testimonial-card"
                  role="article"
                  aria-label={`Review by ${testimonials[activeIndex].name}`}
                >
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-4" aria-label={`${testimonials[activeIndex].rating} out of 5 stars`}>
                    {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                      <Star key={i} size={16} fill="#D4A373" stroke="none" />
                    ))}
                    <span className="ml-2 text-xs text-[#6E6E6E] font-medium">
                      {testimonials[activeIndex].cardType}
                    </span>
                  </div>

                  {/* Review text */}
                  <blockquote className="text-[#2D2D2D] leading-relaxed mb-6 font-body text-base">
                    &ldquo;{testimonials[activeIndex].review}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2 border-white shadow-sm"
                      style={{
                        background: testimonials[activeIndex].avatarBg,
                        boxShadow: `0 0 0 2px ${testimonials[activeIndex].avatarColor}30`,
                      }}
                      aria-hidden="true"
                    >
                      {testimonials[activeIndex].avatar}
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-[#2D2D2D]">
                        {testimonials[activeIndex].name}
                      </p>
                      <p className="text-sm text-[#6E6E6E]">
                        {testimonials[activeIndex].location}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            {/* Prev button */}
            <motion.button
              onClick={goPrev}
              className="w-10 h-10 rounded-xl bg-white border border-black/06 flex items-center justify-center text-[#6E6E6E] hover:text-[#7C5CFC] hover:border-[#7C5CFC]/20 shadow-sm transition-all"
              whileHover={{ scale: 1.1, x: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={i === activeIndex}
                  aria-label={`View testimonial ${i + 1}`}
                  onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === activeIndex ? 28 : 8,
                    height: 8,
                    background: i === activeIndex ? '#7C5CFC' : 'rgba(0,0,0,0.15)',
                  }}
                />
              ))}
            </div>

            {/* Next button */}
            <motion.button
              onClick={goNext}
              className="w-10 h-10 rounded-xl bg-white border border-black/06 flex items-center justify-center text-[#6E6E6E] hover:text-[#7C5CFC] hover:border-[#7C5CFC]/20 shadow-sm transition-all"
              whileHover={{ scale: 1.1, x: 2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
