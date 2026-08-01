'use client'

import dynamic from 'next/dynamic'

const InteractiveDemoSection = dynamic(
  () => import('@/components/sections/InteractiveDemoSection'),
  { ssr: false }
)

export default function InteractiveDemoWrapper() {
  return <InteractiveDemoSection />
}
