'use client'

import { motion } from 'framer-motion'

/**
 * PolaroidFrame — Classic polaroid photo with depth, tape, rotation.
 * Optional developing effect (starts blurry, becomes clear).
 */
export default function PolaroidFrame({
  src,
  caption = '',
  rotate = 0,
  developing = false,
  className = '',
}: {
  src?: string
  caption?: string
  rotate?: number
  developing?: boolean
  className?: string
}) {
  return (
    <motion.div
      style={{ rotate }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      className={`inline-block bg-[#FFFCF5] p-2.5 pb-10 rounded-sm shadow-gm-paper ${className}`}
    >
      {/* Photo area */}
      <div className="relative aspect-square overflow-hidden bg-gm-champagne">
        {src ? (
          <motion.img
            src={src}
            alt={caption || 'Memory photo'}
            className="w-full h-full object-cover"
            initial={developing ? { filter: 'blur(12px) brightness(1.4) saturate(0.3)' } : undefined}
            animate={developing ? { filter: 'blur(0px) brightness(1) saturate(1)' } : undefined}
            transition={developing ? { duration: 2.5, ease: 'easeOut' } : undefined}
          />
        ) : (
          /* Placeholder when no image */
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 48 48" className="w-12 h-12 opacity-20" aria-hidden="true">
              <rect x="6" y="10" width="36" height="28" rx="3" fill="none" stroke="#A08070" strokeWidth="2" />
              <circle cx="18" cy="22" r="4" fill="none" stroke="#A08070" strokeWidth="2" />
              <path d="M6 32l10-8 6 5 8-10 12 13" fill="none" stroke="#A08070" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
        )}

        {/* Warm filter overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-amber-100/10 to-transparent" />
      </div>

      {/* Tape decoration */}
      <span
        aria-hidden="true"
        className="gm-tape gm-tape-gold absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-1 w-14 h-5"
      />

      {/* Caption */}
      {caption && (
        <p className="mt-2 text-center font-hand text-sm text-gm-dusty truncate px-1">
          {caption}
        </p>
      )}
    </motion.div>
  )
}
