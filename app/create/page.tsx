'use client'

import { useState, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { Loader2, ArrowRight, Music, Heart, MessageSquare, Gift, CheckCircle, Copy, Share2, Facebook, MessageCircle, PlusCircle } from 'lucide-react'
import { TinyFlower, TinyHeart, SparkleSmall } from '@/components/ui/Botanicals'
import { Logo } from '@/components/ui/Logo'
import { createCard } from '@/actions/card'

function CreateCardContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const templateSlug = searchParams.get('template') || ''
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successSlug, setSuccessSlug] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    const formData = new FormData(e.currentTarget)
    try {
      const result = await createCard(formData)
      if (result.error) {
        if (result.error === 'UNAUTHENTICATED') {
          router.push('/auth')
          return
        }
        setError(result.error)
      } else if (result.slug) {
        setSuccessSlug(result.slug)
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/card/${successSlug}` : ''

  const copyToClipboard = async () => {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`I made a magical friendship card just for you! Open it here: ${shareUrl}`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  const shareX = () => {
    const text = encodeURIComponent(`I just created a beautiful friendship card on FriendVerse! Create yours too: ${shareUrl}`)
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank')
  }

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')
  }

  const shareTelegram = () => {
    const text = encodeURIComponent(`I made a magical friendship card for you!`)
    window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${text}`, '_blank')
  }

  const createAnother = () => {
    setSuccessSlug('')
    setError('')
    // Optionally clear form or keep it
  }

  return (
    <div className="min-h-screen relative pt-24 pb-20 px-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF9F4 100%)' }}>
      {/* Botanicals */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 animate-float opacity-50">
          <TinyFlower size={40} color="#D4A373" />
        </div>
        <div className="absolute top-1/4 right-10 animate-float-2 opacity-40">
          <TinyHeart size={30} color="#7C5CFC" />
        </div>
      </div>

      <div className="container-max max-w-2xl relative z-10 mx-auto">
        
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <h1 className="font-heading text-3xl md:text-4xl text-[#2D2D2D] mb-2">
            Create Your <span className="font-script text-gradient-purple" style={{ fontSize: '120%' }}>Surprise</span>
          </h1>
          <p className="text-[#6E6E6E]">Fill in the details below to generate a magical experience.</p>
        </div>

        <div className="card-premium relative rounded-[32px] p-6 md:p-10 bg-white/80 backdrop-blur-md border border-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          
          <AnimatePresence mode="wait">
            {!successSlug ? (
              <motion.form
                suppressHydrationWarning
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {error && (
                  <div className="p-4 rounded-xl bg-[#FEE2E2] text-[#DC2626] text-sm font-medium text-center break-words">
                    {error}
                  </div>
                )}

                <input type="hidden" name="template" value={templateSlug} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5 flex items-center gap-2">
                      <Heart size={16} className="text-[#7C5CFC]" /> Your Name
                    </label>
                    <input
                      suppressHydrationWarning
                      name="yourName"
                      required
                      placeholder="e.g. Alex"
                      className="input-premium"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5 flex items-center gap-2">
                      <Gift size={16} className="text-[#D4A373]" /> Friend's Name
                    </label>
                    <input
                      suppressHydrationWarning
                      name="friendName"
                      required
                      placeholder="e.g. Sam"
                      className="input-premium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Recipient Name (For Envelope)</label>
                  <input
                    suppressHydrationWarning
                    name="recipientName"
                    required
                    placeholder="e.g. To my dearest Sam"
                    className="input-premium"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5 flex items-center gap-2">
                    <MessageSquare size={16} className="text-[#A78BFA]" /> Custom Message (Optional)
                  </label>
                  <textarea
                    suppressHydrationWarning
                    name="customMessage"
                    rows={4}
                    placeholder="Write something sweet... (max 500 characters)"
                    maxLength={500}
                    className="input-premium resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5 flex items-center gap-2">
                    <SparkleSmall size={16} color="#F59E0B" /> Hidden Surprise (For Scratch Card)
                  </label>
                  <input
                    suppressHydrationWarning
                    name="hiddenMessage"
                    placeholder="e.g. Coffee is on me next time! ☕"
                    className="input-premium"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5 flex items-center gap-2">
                    <Music size={16} className="text-[#EC4899]" /> Background Music
                  </label>
                  <div className="relative">
                    <select
                      name="music"
                      className="input-premium appearance-none"
                    >
                      <option value="no_music">No Music</option>
                      <option value="coming_soon" disabled>Acoustic Guitar (Coming Soon)</option>
                      <option value="coming_soon" disabled>Soft Piano (Coming Soon)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="#6E6E6E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/5">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-magic w-full"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    ) : (
                      <>
                        Generate Magical Link
                        <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', damping: 22, stiffness: 200 }}
                className="text-center py-4 space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                  transition={{ delay: 0.2, type: 'spring', damping: 15 }}
                  className="w-20 h-20 bg-gradient-to-br from-[#7C5CFC] to-[#D4A373] rounded-full flex items-center justify-center mx-auto shadow-glow border-2 border-white/40"
                >
                  <CheckCircle size={40} className="text-white drop-shadow-md" />
                </motion.div>

                <div>
                  <h2 className="font-heading text-3xl md:text-4xl text-[#2D2D2D] mb-2">
                    Your Magical Experience is Live! 🎉
                  </h2>
                  <p className="font-serif text-[#6E6E6E] text-lg max-w-md mx-auto">
                    Share this unique link with your friend to send them on a journey.
                  </p>
                </div>

                {/* QR Code container */}
                <motion.div 
                  whileHover={{ scale: 1.03 }}
                  className="flex justify-center my-4"
                >
                  <div className="p-4 bg-white/90 backdrop-blur-md border border-black/10 rounded-2xl shadow-card inline-block relative group">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(shareUrl)}`} 
                      alt="QR Code" 
                      className="w-28 h-28 md:w-32 md:h-32 rounded-xl object-contain"
                    />
                    <span className="text-[10px] font-grotesque text-[#6E6E6E] tracking-wider block mt-2 uppercase">Scan to Open</span>
                  </div>
                </motion.div>

                {/* Copy Link Input Bar */}
                <div className="relative flex items-center p-2.5 bg-white/80 rounded-2xl border border-black/10 shadow-soft">
                  <input 
                    type="text" 
                    readOnly 
                    value={shareUrl} 
                    className="bg-transparent border-none outline-none text-xs md:text-sm text-[#2D2D2D] font-mono w-full px-3 truncate"
                  />
                  <button 
                    onClick={copyToClipboard}
                    className="btn-primary shrink-0 py-2.5 px-5 text-xs rounded-xl"
                  >
                    {copied ? (
                      <>
                        <CheckCircle size={14} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copy Link
                      </>
                    )}
                  </button>
                </div>

                {/* Social Share Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <button
                    onClick={shareWhatsApp}
                    className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold text-white transition-all shadow-sm hover:scale-105"
                    style={{ background: '#25D366' }}
                  >
                    <Share2 size={14} />
                    WhatsApp
                  </button>
                  <button
                    onClick={shareX}
                    className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold text-white transition-all shadow-sm hover:scale-105 bg-[#000000]"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    X (Twitter)
                  </button>
                  <button
                    onClick={shareFacebook}
                    className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold text-white transition-all shadow-sm hover:scale-105"
                    style={{ background: '#1877F2' }}
                  >
                    <Facebook size={14} />
                    Facebook
                  </button>
                  <button
                    onClick={shareTelegram}
                    className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold text-white transition-all shadow-sm hover:scale-105"
                    style={{ background: '#229ED9' }}
                  >
                    <MessageCircle size={14} />
                    Telegram
                  </button>
                </div>

                {/* Primary Action Buttons */}
                <div className="pt-6 border-t border-black/5 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => router.push(`/card/${successSlug}`)}
                    className="btn-magic flex-1 justify-center py-3.5 text-sm"
                  >
                    Preview Card Experience →
                  </button>
                  <button
                    onClick={createAnother}
                    className="btn-secondary flex-1 justify-center py-3.5 text-sm"
                  >
                    <PlusCircle size={16} />
                    Create Another
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  )
}

export default function CreateCardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-[#7C5CFC]" /></div>}>
      <CreateCardContent />
    </Suspense>
  )
}
