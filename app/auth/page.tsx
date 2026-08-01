'use client'

import { useState, Suspense, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Loader2, ArrowRight } from 'lucide-react'
import { TinyHeart, TinyFlower, SparkleSmall } from '@/components/ui/Botanicals'
import { Logo } from '@/components/ui/Logo'
import { createClient } from '@/lib/supabase/client'
import { getSiteURL } from '@/lib/utils'

// Google Icon SVG
function GoogleIcon() {
  return (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

function AuthContent() {
  const searchParams = useSearchParams()
  const nextParam = searchParams?.get('next') || '/templates'
  
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'initial' | 'email' | 'success' | 'error'>('initial')
  const [errorMessage, setErrorMessage] = useState('')
  
  // Display any error from URL
  useEffect(() => {
    const errorParam = searchParams?.get('error')
    if (errorParam) {
      setErrorMessage(errorParam)
      setStep('error')
    }
  }, [searchParams])

  const getRedirectOrigin = () => {
    if (typeof window !== 'undefined' && window.location.origin) {
      return window.location.origin
    }
    return getSiteURL()
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    const supabase = createClient()
    const origin = getRedirectOrigin()
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(nextParam)}`,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    })
    
    if (error) {
      setErrorMessage(error.message)
      setStep('error')
    }
    setLoading(false)
  }

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const supabase = createClient()
    const origin = getRedirectOrigin()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(nextParam)}`,
      },
    })

    if (error) {
      setErrorMessage(error.message)
      setStep('error')
    } else {
      setStep('success')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #FEFCF8 0%, #FFF9F4 100%)' }}>
      
      {/* Decorative Botanicals */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 animate-float opacity-50">
          <TinyFlower size={40} color="#D4A373" />
        </div>
        <div className="absolute bottom-20 right-10 animate-float-2 opacity-40">
          <TinyHeart size={30} color="#7C5CFC" />
        </div>
        <div className="absolute top-1/3 right-1/4 animate-twinkle opacity-30">
          <SparkleSmall size={24} color="#A78BFA" />
        </div>
      </div>

      <motion.div 
        className="w-full max-w-md z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <h1 className="font-heading text-3xl text-[#2D2D2D] mb-2">Welcome to FriendVerse</h1>
          <p className="text-[#6E6E6E]">Sign in to create your magical friendship card</p>
        </div>

        <div className="card-premium relative rounded-[32px] p-8 md:p-10 bg-white/80 backdrop-blur-md border border-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          {step === 'initial' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-sm font-medium text-[#2D2D2D] bg-white border border-black/10 shadow-sm hover:bg-[#FAFAFA] transition-all duration-300 disabled:opacity-70"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2 text-[#7C5CFC]" /> : <GoogleIcon />}
                Continue with Google
              </button>
              
              <div className="relative py-2 flex items-center">
                <div className="flex-grow border-t border-black/5"></div>
                <span className="flex-shrink-0 mx-4 text-xs text-[#6E6E6E]">or</span>
                <div className="flex-grow border-t border-black/5"></div>
              </div>

              <button
                onClick={() => setStep('email')}
                disabled={loading}
                className="w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-sm font-medium text-white shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-70"
                style={{ background: 'linear-gradient(135deg, #7C5CFC, #A78BFA)' }}
              >
                <Mail size={18} className="mr-2" />
                Continue with Email
              </button>
            </motion.div>
          )}

          {step === 'email' && (
            <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Email address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#7C5CFC]/30 focus:border-[#7C5CFC] transition-all text-sm placeholder:text-black/30 text-[#2D2D2D]"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !email}
                className="w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-sm font-medium text-white shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-70"
                style={{ background: 'linear-gradient(135deg, #7C5CFC, #A78BFA)' }}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : 'Send Magic Link'}
                {!loading && <ArrowRight size={16} className="ml-2" />}
              </button>
              
              <button
                type="button"
                onClick={() => setStep('initial')}
                className="w-full text-center text-sm font-medium text-[#6E6E6E] hover:text-[#2D2D2D] transition-colors mt-4"
              >
                Back to all login options
              </button>
            </motion.form>
          )}

          {step === 'success' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-6">
              <div className="w-16 h-16 bg-[#D1FAE5] text-[#059669] rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={24} />
              </div>
              <h3 className="font-heading text-xl text-[#2D2D2D] mb-2">Check your email</h3>
              <p className="text-[#6E6E6E] text-sm mb-6">
                We've sent a magic link to <span className="font-semibold text-[#2D2D2D]">{email}</span>. Click it to sign in.
              </p>
              <button
                onClick={() => setStep('initial')}
                className="text-sm font-medium text-[#7C5CFC] hover:text-[#A78BFA] transition-colors"
              >
                Back to login
              </button>
            </motion.div>
          )}

          {step === 'error' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-6">
              <div className="w-16 h-16 bg-[#FEE2E2] text-[#DC2626] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">!</span>
              </div>
              <h3 className="font-heading text-xl text-[#2D2D2D] mb-2">Something went wrong</h3>
              <p className="text-[#6E6E6E] text-sm mb-6">{errorMessage}</p>
              <button
                onClick={() => setStep('initial')}
                className="text-sm font-medium text-[#7C5CFC] hover:text-[#A78BFA] transition-colors"
              >
                Try again
              </button>
            </motion.div>
          )}

          <div className="mt-8 text-center text-xs text-[#6E6E6E]">
            By continuing, you agree to our{' '}
            <a href="/terms" className="underline hover:text-[#7C5CFC] transition-colors">Terms of Service</a>
            {' '}and{' '}
            <a href="/privacy" className="underline hover:text-[#7C5CFC] transition-colors">Privacy Policy</a>.
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-[#7C5CFC]" /></div>}>
      <AuthContent />
    </Suspense>
  )
}
