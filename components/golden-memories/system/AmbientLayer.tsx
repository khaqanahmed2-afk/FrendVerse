'use client'

import { useEffect, useRef, useCallback } from 'react'

/**
 * AmbientLayer — Persistent ambient canvas that renders behind all pages.
 * Floating warm dust particles + subtle sunlight gradient.
 * GPU-accelerated via canvas, adapts to device performance.
 */
export default function AmbientLayer({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const animFrame = useRef<number>(0)
  const sunAngle = useRef(0)

  interface Particle {
    x: number
    y: number
    size: number
    speedX: number
    speedY: number
    opacity: number
    opacityDir: number
  }

  const initParticles = useCallback((w: number, h: number) => {
    // Fewer particles on small screens (mobile perf)
    const count = w < 600 ? 18 : 30
    particles.current = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 0.8 + Math.random() * 1.5,
      speedX: (Math.random() - 0.5) * 0.15,
      speedY: -0.08 - Math.random() * 0.12,
      opacity: 0.15 + Math.random() * 0.35,
      opacityDir: Math.random() > 0.5 ? 1 : -1,
    }))
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.scale(dpr, dpr)
      initParticles(window.innerWidth, window.innerHeight)
    }

    resize()
    window.addEventListener('resize', resize)

    const w = () => window.innerWidth
    const h = () => window.innerHeight

    const draw = () => {
      ctx.clearRect(0, 0, w(), h())

      // Warm sunlight glow
      sunAngle.current += 0.001
      const sx = w() * 0.3 + Math.sin(sunAngle.current) * w() * 0.05
      const sy = h() * 0.2 + Math.cos(sunAngle.current * 0.7) * h() * 0.03
      const sunGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, w() * 0.5)
      sunGrad.addColorStop(0, 'rgba(253, 235, 208, 0.06)')
      sunGrad.addColorStop(0.5, 'rgba(253, 235, 208, 0.02)')
      sunGrad.addColorStop(1, 'transparent')
      ctx.fillStyle = sunGrad
      ctx.fillRect(0, 0, w(), h())

      // Dust particles
      for (const p of particles.current) {
        p.x += p.speedX
        p.y += p.speedY
        p.opacity += p.opacityDir * 0.003
        if (p.opacity > 0.5 || p.opacity < 0.1) p.opacityDir *= -1

        // Wrap around
        if (p.y < -5) { p.y = h() + 5; p.x = Math.random() * w() }
        if (p.x < -5) p.x = w() + 5
        if (p.x > w() + 5) p.x = -5

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 184, 118, ${p.opacity})`
        ctx.fill()
      }

      animFrame.current = requestAnimationFrame(draw)
    }

    animFrame.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animFrame.current)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion, initParticles])

  if (reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{ willChange: 'transform' }}
    />
  )
}
