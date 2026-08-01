'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Music, VolumeX } from 'lucide-react'
import { enableSound, disableSound, isSoundEnabled, initSoundFromStorage, playButtonTap } from './SoundEngine'

interface MusicButtonProps {
  trackUrl?: string
}

export default function MusicButton({ trackUrl }: MusicButtonProps) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Initialize from storage on mount
  useEffect(() => {
    initSoundFromStorage()
    setPlaying(isSoundEnabled())
  }, [])

  // Create audio element lazily
  useEffect(() => {
    if (trackUrl && !audioRef.current) {
      const audio = new Audio(trackUrl)
      audio.loop = true
      audio.volume = 0 // Start muted, we fade it in
      audioRef.current = audio
    }
  }, [trackUrl])

  // Sync audio playback with state
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let fadeInterval: NodeJS.Timeout

    if (playing) {
      audio.play().catch(() => {
        // Autoplay blocked
        setPlaying(false)
        disableSound()
      })
      
      // Fade in over 500ms
      let vol = audio.volume
      fadeInterval = setInterval(() => {
        vol = Math.min(0.5, vol + 0.05)
        audio.volume = vol
        if (vol >= 0.5) clearInterval(fadeInterval)
      }, 50)
      
    } else {
      // Fade out over 500ms before pausing
      let vol = audio.volume
      fadeInterval = setInterval(() => {
        vol = Math.max(0, vol - 0.05)
        audio.volume = vol
        if (vol <= 0) {
          clearInterval(fadeInterval)
          audio.pause()
        }
      }, 50)
    }

    return () => {
      if (fadeInterval) clearInterval(fadeInterval)
    }
  }, [playing])

  const toggle = () => {
    playButtonTap()
    const next = !playing
    setPlaying(next)
    if (next) enableSound()
    else disableSound()
  }

  return (
    <button
      onClick={toggle}
      className="fixed top-6 right-6 z-50 p-3 glass-white rounded-full text-white shadow-soft hover:scale-105 transition-transform"
      aria-label={playing ? "Mute music" : "Play music"}
    >
      {playing ? (
        <div className="relative w-5 h-5 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#A78BFA] rounded-full blur-[8px]"
          />
          <Music size={18} className="relative z-10" />
        </div>
      ) : (
        <VolumeX size={18} />
      )}
    </button>
  )
}
