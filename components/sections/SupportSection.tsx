'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Coffee, Heart } from 'lucide-react'
import { LavenderSprig, TinyHeart, TinyFlower } from '@/components/ui/Botanicals'
import Image from 'next/image'

export default function SupportSection() {
  const [copied, setCopied] = useState(false)
  const upiId = '9555954854@fam'

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="support"
      className="section-padding relative overflow-hidden"
      aria-labelledby="support-heading"
      style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF9F4 100%)' }}
    >
      {/* Decorative Botanicals */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-10 animate-float opacity-40">
          <LavenderSprig size={55} />
        </div>
        <div className="absolute bottom-16 right-10 animate-float-3 opacity-30">
          <TinyFlower size={30} color="#D4A373" />
        </div>
        <div className="absolute top-1/4 right-1/4 animate-heartbeat opacity-20">
          <TinyHeart size={20} color="#7C5CFC" />
        </div>
      </div>

      <div className="container-max relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#EC4899]/40" />
            <Heart size={14} className="text-[#EC4899] fill-[#EC4899] animate-heartbeat" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#EC4899]/40" />
          </div>
          
          <h2 id="support-heading" className="text-section-title font-heading text-[#2D2D2D] mb-4">
            Support the <span className="font-script text-gradient-purple" style={{ fontSize: '115%' }}>Magic</span>
          </h2>
          <p className="text-[#6E6E6E] text-lg max-w-xl mx-auto leading-relaxed">
            FriendVerse is 100% free and open-source. If this project brought a smile to your friend's face, consider buying me a coffee to keep the servers running.
          </p>
        </motion.div>

        <motion.div
          className="max-w-md mx-auto relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 20, delay: 0.1 }}
        >
          {/* Card glow behind */}
          <div 
            className="absolute -inset-1 rounded-[32px] opacity-40 blur-xl"
            style={{ background: 'linear-gradient(135deg, #7C5CFC, #D4A373)' }}
          />

          <div className="card-premium relative rounded-[32px] p-8 md:p-10 text-center bg-white/80 backdrop-blur-md">
            {/* QR Code Container */}
            <div className="mx-auto w-48 h-48 mb-8 rounded-2xl bg-white shadow-sm border border-black/5 p-4 flex items-center justify-center relative group">
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#7C5CFC]/30 rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#7C5CFC]/30 rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#7C5CFC]/30 rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#7C5CFC]/30 rounded-br-xl" />
              
              {/* QR Image Placeholder */}
              {/* QR Code Image */}
<div className="relative w-full h-full overflow-hidden rounded-xl border border-black/5 bg-white">
  <Image
    src="/images/upi-qr.png"
    alt="UPI QR Code"
    fill
    className="object-contain p-2"
    priority
  />
</div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                <span className="text-sm font-medium text-[#6E6E6E]">UPI ID:</span>
                <span className="font-semibold tracking-wide text-[#2D2D2D]">{upiId}</span>
              </div>
              
              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-medium text-[#6E6E6E] bg-[#FAFAFA] border border-black/5 hover:border-[#7C5CFC]/20 hover:text-[#7C5CFC] transition-colors relative"
              >
                {copied ? <Check size={16} className="text-[#059669]" /> : <Copy size={16} />}
                {copied ? 'Copied to clipboard!' : 'Copy UPI ID'}
              </button>

              <div className="relative py-2 flex items-center">
                <div className="flex-grow border-t border-black/5"></div>
                <span className="flex-shrink-0 mx-4 text-xs text-[#6E6E6E]">or</span>
                <div className="flex-grow border-t border-black/5"></div>
              </div>

              <a
                href="https://buymeacoffee.com/khaqanahmed2-afk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold text-white shadow-md hover:shadow-lg transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #7C5CFC, #A78BFA)' }}
              >
                <Coffee size={18} />
                Buy Me A Coffee
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
