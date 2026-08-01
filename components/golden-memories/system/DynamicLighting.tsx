'use client'

import { useEffect, useRef } from 'react'

/**
 * DynamicLighting — Mouse/gyroscope reactive radial gradient.
 * Paper subtly "responds" to being held/moved like an Apple product page.
 * Falls back gracefully when gyroscope is unavailable.
 */
export default function DynamicLighting({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 50, y: 50 })
  const target = useRef({ x: 50, y: 50 })
  const animFrame = useRef<number>(0)

  useEffect(() => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    // Mouse tracking
    const onMouse = (e: MouseEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      }
    }

    // Gyroscope tracking (mobile)
    const onOrientation = (e: DeviceOrientationEvent) => {
      const gamma = e.gamma || 0 // left-right tilt (-90 to 90)
      const beta = e.beta || 0   // front-back tilt (-180 to 180)
      target.current = {
        x: 50 + (gamma / 90) * 30,
        y: 50 + (Math.min(Math.max(beta, -45), 45) / 45) * 30,
      }
    }

    // Smooth interpolation loop
    const animate = () => {
      pos.current.x = lerp(pos.current.x, target.current.x, 0.04)
      pos.current.y = lerp(pos.current.y, target.current.y, 0.04)
      el.style.background = `radial-gradient(ellipse at ${pos.current.x}% ${pos.current.y}%, rgba(253, 235, 208, 0.08) 0%, transparent 60%)`
      animFrame.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouse, { passive: true })

    // Try gyroscope (requires permission on iOS)
    if (typeof DeviceOrientationEvent !== 'undefined') {
      window.addEventListener('deviceorientation', onOrientation, { passive: true })
    }

    animFrame.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animFrame.current)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('deviceorientation', onOrientation)
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
      style={{ willChange: 'background' }}
    />
  )
}
