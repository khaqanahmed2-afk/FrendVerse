'use client'

import { useEffect, useState } from 'react'

export function useMouseParallax(strength: number = 20) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let rafId: number
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      targetX = ((e.clientX - innerWidth / 2) / innerWidth) * strength
      targetY = ((e.clientY - innerHeight / 2) / innerHeight) * strength
    }

    const animate = () => {
      const dx = targetX - currentX
      const dy = targetY - currentY
      if (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01) {
        currentX += dx * 0.08
        currentY += dy * 0.08
        setPosition({ x: currentX, y: currentY })
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [strength])

  return position
}

export function useScrollY() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollY
}
