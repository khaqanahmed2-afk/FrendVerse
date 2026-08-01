'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'

/**
 * MusicCard — Glassmorphism music player card. Apple Music inspired.
 * Integrates with the existing MusicButton audio system.
 */
export default function MusicCard({
  trackUrl,
  songName = 'Warm Memories',
  artist = 'FriendVerse',
}: {
  trackUrl?: string
  songName?: string
  artist?: string
}) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (trackUrl && !audioRef.current) {
      const audio = new Audio(trackUrl)
      audio.loop = true
      audio.volume = 0.4
      audioRef.current = audio
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [trackUrl])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      if (intervalRef.current) clearInterval(intervalRef.current)
    } else {
      audio.play().catch(() => setPlaying(false))
      intervalRef.current = setInterval(() => {
        if (audio.duration) {
          setProgress((audio.currentTime / audio.duration) * 100)
        }
      }, 200)
    }
    setPlaying(!playing)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="w-full max-w-xs mx-auto rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(255, 252, 245, 0.7)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(198, 160, 82, 0.15)',
        boxShadow: '0 8px 32px rgba(92, 64, 51, 0.08)',
      }}
    >
      <div className="flex items-center gap-3 p-3.5">
        {/* Album art placeholder */}
        <div
          className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #F7E7CE, #FDDCB5)' }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gm-gold" aria-hidden="true">
            <path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="18" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-serif-elegant font-semibold text-gm-brown truncate">{songName}</p>
          <p className="text-xs text-gm-dusty truncate">{artist}</p>
          {/* Progress bar */}
          <div className="mt-1.5 h-1 rounded-full bg-gm-brown/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #C6A052, #D4B876)' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>

        {/* Play/Pause */}
        <button
          onClick={toggle}
          disabled={!trackUrl}
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors disabled:opacity-30"
          style={{ background: 'linear-gradient(135deg, #C6A052, #D4B876)' }}
          aria-label={playing ? 'Pause music' : 'Play music'}
        >
          {playing ? (
            <Pause size={16} className="text-white" />
          ) : (
            <Play size={16} className="text-white ml-0.5" />
          )}
        </button>
      </div>
    </motion.div>
  )
}
