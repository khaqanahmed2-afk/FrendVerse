'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { playScratchTick, playScratchReveal } from './SoundEngine'

interface ScratchCardProps {
  children: React.ReactNode
  onComplete?: () => void
  threshold?: number // percentage 0-100 to auto-complete
}

export default function ScratchCard({ children, onComplete, threshold = 70 }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isScratched, setIsScratched] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const lastPos = useRef<{ x: number; y: number } | null>(null)
  const lastSoundTime = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    // Setup canvas resolution
    const rect = container.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height

    // Fill with premium scratch texture
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, '#D4A373')
    gradient.addColorStop(0.5, '#C09265')
    gradient.addColorStop(1, '#B8863A')
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Add noise texture
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imgData.data
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 30
      data[i] = Math.min(255, Math.max(0, data[i] + noise))
      data[i+1] = Math.min(255, Math.max(0, data[i+1] + noise))
      data[i+2] = Math.min(255, Math.max(0, data[i+2] + noise))
    }
    ctx.putImageData(imgData, 0, 0)
    
    // Set composite mode for scratching
    ctx.globalCompositeOperation = 'destination-out'
  }, [])

  const checkProgress = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || isScratched) return

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imgData.data
    let transparent = 0
    // Sample every 4th pixel to save CPU
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) transparent++
    }

    const total = data.length / 16
    const percent = (transparent / total) * 100

    if (percent > threshold) {
      setIsScratched(true)
      playScratchReveal()
      
      // Haptic feedback
      if ('vibrate' in navigator) {
        navigator.vibrate([30, 50, 30])
      }
      
      if (onComplete) onComplete()
    }
  }

  const scratch = (e: React.PointerEvent | PointerEvent) => {
    if (!isDrawing || isScratched) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const rect = canvas.getBoundingClientRect()
    // Support touch and mouse via pointer events
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.beginPath()
    ctx.arc(x, y, 25, 0, Math.PI * 2)
    ctx.fill()

    if (lastPos.current) {
      ctx.lineWidth = 50
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(lastPos.current.x, lastPos.current.y)
      ctx.lineTo(x, y)
      ctx.stroke()
    }

    lastPos.current = { x, y }

    // Throttle sound
    const now = Date.now()
    if (now - lastSoundTime.current > 100) {
      playScratchTick()
      lastSoundTime.current = now
    }

    // Check progress on requestAnimationFrame to avoid lagging
    requestAnimationFrame(checkProgress)
  }

  useEffect(() => {
    const handleUp = () => {
      setIsDrawing(false)
      lastPos.current = null
    }
    window.addEventListener('pointerup', handleUp)
    return () => window.removeEventListener('pointerup', handleUp)
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-black/5"
    >
      {/* Revealed content */}
      <div className="absolute inset-0 bg-white">
        {children}
      </div>

      {/* Canvas Cover */}
      <AnimatePresence>
        {!isScratched && (
          <motion.canvas
            ref={canvasRef}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-10 scratch-canvas"
            onPointerDown={(e) => {
              setIsDrawing(true)
              scratch(e)
            }}
            onPointerMove={scratch}
            onPointerUp={() => {
              setIsDrawing(false)
              lastPos.current = null
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
