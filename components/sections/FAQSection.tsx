'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { TinyHeart, SparkleSmall } from '@/components/ui/Botanicals'

const faqs = [
  {
    id: 'free',
    question: 'Is FriendVerse completely free to use?',
    answer:
      'Yes! FriendVerse is 100% free. You can create beautiful, animated digital friendship cards with music, confetti, and all features without paying anything. We believe friendship should be celebrated freely!',
  },
  {
    id: 'edit',
    question: 'Can I edit my card after creating it?',
    answer:
      'Absolutely! You can edit your card at any time before sharing it. After sharing, the card link remains live — just come back to your card and make changes whenever you want.',
  },
  {
    id: 'share',
    question: 'How can I share the card with my friend?',
    answer:
      "You can share your card via WhatsApp, Instagram, Telegram, email, or any messaging app. We generate a unique shareable link AND a QR code — perfect for sharing digitally or printing to reveal at a physical surprise!",
  },
  {
    id: 'music',
    question: 'Can I add music to my card?',
    answer:
      'Yes! You can add background music that plays automatically when your friend opens the card. Choose from our curated library of warm, emotional songs or upload your own track.',
  },
  {
    id: 'account',
    question: 'Do I need to create an account?',
    answer:
      "No account needed! Create and share your card instantly — no signup, no email, no passwords. We believe in frictionless joy. Your card gets a unique link that works forever.",
  },
  {
    id: 'device',
    question: 'Will it work on my friend\'s phone?',
    answer:
      'FriendVerse works perfectly on all devices — iPhones, Android phones, tablets, and desktops. The card is fully responsive and loads instantly on any screen size, even on slow connections.',
  },
]

function FAQItem({ faq, isOpen, onToggle }: {
  faq: typeof faqs[0]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <motion.div
      className="faq-item"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-${faq.id}`}
        id={`faq-btn-${faq.id}`}
      >
        <span className="font-heading font-semibold text-[#2D2D2D] text-base pr-4 group-hover:text-[#7C5CFC] transition-colors duration-200">
          {faq.question}
        </span>
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
          style={{
            background: isOpen
              ? 'linear-gradient(135deg, #7C5CFC, #A78BFA)'
              : 'rgba(0,0,0,0.04)',
          }}
          aria-hidden="true"
        >
          {isOpen
            ? <Minus size={14} className="text-white" />
            : <Plus size={14} className="text-[#6E6E6E]" />
          }
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={`faq-${faq.id}`}
            role="region"
            aria-labelledby={`faq-btn-${faq.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p className="text-[#6E6E6E] leading-relaxed pb-5 text-sm font-body">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>('free')

  const toggle = (id: string) => {
    setOpenId(prev => prev === id ? null : id)
  }

  return (
    <section
      id="faq"
      className="section-padding relative overflow-hidden"
      aria-labelledby="faq-heading"
      style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF9F4 100%)' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute top-10 right-10 animate-float opacity-35">
          <TinyHeart size={20} color="#D4A373" />
        </div>
        <div className="absolute bottom-16 left-8 animate-twinkle opacity-30">
          <SparkleSmall size={18} color="#7C5CFC" />
        </div>
        <div
          className="absolute left-0 bottom-0 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #D4A373, transparent)', filter: 'blur(50px)' }}
        />
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Header */}
          <motion.div
            className="lg:sticky lg:top-28"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#7C5CFC]/40" />
              <TinyHeart size={14} color="#7C5CFC" className="animate-heartbeat" />
            </div>

            <span className="inline-block text-sm font-semibold text-[#7C5CFC] uppercase tracking-widest mb-4 font-body">
              Common Questions
            </span>

            <h2 id="faq-heading" className="text-section-title font-heading text-[#2D2D2D] mb-6">
              Frequently{' '}
              <span className="font-script text-gradient-purple" style={{ fontSize: '115%' }}>
                Asked
              </span>
            </h2>

            <p className="text-[#6E6E6E] text-lg leading-relaxed mb-8 max-w-sm">
              Have a question? We&apos;ve got answers. If you can&apos;t find what you&apos;re looking for,
              feel free to reach out to us.
            </p>

            {/* Decorative card */}
            <motion.div
              className="rounded-2xl p-6 max-w-xs"
              style={{
                background: 'linear-gradient(135deg, rgba(124,92,252,0.06) 0%, rgba(212,163,115,0.06) 100%)',
                border: '1px solid rgba(124,92,252,0.1)',
              }}
              whileHover={{ scale: 1.02 }}
            >
              <p className="font-script text-[#7C5CFC] text-xl mb-2">Still have questions?</p>
              <p className="text-sm text-[#6E6E6E] mb-4">
                Our team is always happy to help you create the perfect card.
              </p>
              <a
                href="mailto:hello@friendverse.in"
                className="text-sm font-semibold text-[#7C5CFC] hover:text-[#6D4EE8] transition-colors flex items-center gap-1"
                aria-label="Email FriendVerse support"
              >
                hello@friendverse.in →
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Accordion */}
          <div
            className="flex flex-col divide-y-0"
            role="list"
            aria-label="FAQ accordion"
          >
            {faqs.map(faq => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
