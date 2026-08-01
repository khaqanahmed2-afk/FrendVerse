'use client'

import { ReactNode } from 'react'

/**
 * NotebookPage — Ruled notebook paper with margin line and ring holes.
 * Used for letter pages to feel like writing in a real notebook.
 */
export default function NotebookPage({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`relative gm-notebook-ruled rounded-xl w-[90vw] md:w-full max-w-2xl mx-auto overflow-hidden shadow-gm-deep bg-gm-ivory ${className}`}
         style={{ boxShadow: '0 20px 60px -15px rgba(198, 160, 82, 0.3), 0 8px 30px rgba(92, 64, 51, 0.15)' }}>
      
      {/* Tape at top center */}
      <div 
        aria-hidden="true" 
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 gm-tape rotate-[-2deg] z-20"
      />

      {/* Subtle paper texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      {/* Red margin line */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-12 md:left-16 w-px bg-red-400/30"
      />

      {/* Ring holes */}
      <div aria-hidden="true" className="absolute top-0 bottom-0 left-2 md:left-4 flex flex-col justify-evenly py-12">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 rounded-full border border-gm-brown/20 bg-[#f0e8db] shadow-inner"
          />
        ))}
      </div>

      {/* Tiny SVG doodles (Sparkle, Heart, Leaf) */}
      <svg className="absolute top-6 right-8 w-6 h-6 text-gm-gold opacity-40 rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
      <svg className="absolute bottom-10 right-6 w-5 h-5 text-gm-gold opacity-50 -rotate-12" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
      </svg>
      
      {/* Content with margin offset and generous padding */}
      <div className="relative pl-16 md:pl-24 pr-8 md:pr-12 pt-16 pb-20 z-10">{children}</div>
    </div>
  )
}
