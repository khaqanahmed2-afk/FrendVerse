'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles } from 'lucide-react'
import { useScrollY } from '@/hooks/useParallax'
import { cn } from '@/lib/utils'

import { Logo } from '@/components/ui/Logo'

const navLinks = [
  { href: '#templates', label: 'Templates' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#features', label: 'Features' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const scrollY = useScrollY()
  const isScrolled = scrollY > 20

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-black/5 shadow-sm py-1' : 'bg-transparent py-2'
        )}
        initial={{ y: -80 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container-max">
          <nav className="flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
            {/* Logo */}
            <a href="/" className="hover:opacity-90 transition-opacity" aria-label="FriendVerse home">
              <Logo size={36} />
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1" role="menubar">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  role="menuitem"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[#6E6E6E] hover:text-[#7C5CFC] hover:bg-[#7C5CFC]/06 transition-all duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#7C5CFC] to-[#A78BFA] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full origin-left" />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#demo"
                className="text-sm font-medium text-[#6E6E6E] hover:text-[#7C5CFC] transition-colors duration-200"
              >
                Watch Demo
              </a>
              <motion.a
                href="/auth"
                className="btn-primary text-sm"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Create a free friendship card"
              >
                <Sparkles size={16} />
                Create Card
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-[#2D2D2D] hover:bg-[#7C5CFC]/08 transition-colors duration-200"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-0 right-0 h-full w-72 z-50 md:hidden"
              style={{
                background: 'linear-gradient(160deg, #FEFCF8 0%, #FFF9F4 100%)',
                borderLeft: '1px solid rgba(0,0,0,0.05)',
                boxShadow: '-20px 0 60px rgba(0,0,0,0.08)'
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <div className="flex flex-col h-full p-8 pt-24">
                {/* Close button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-5 right-5 w-10 h-10 rounded-xl flex items-center justify-center hover:bg-[#7C5CFC]/08 transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X size={22} />
                </button>

                {/* Logo in drawer */}
                <div className="flex items-center gap-2.5 mb-10">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C5CFC] to-[#A78BFA] flex items-center justify-center">
                    <Sparkles size={18} className="text-white" />
                  </div>
                  <span className="font-heading font-semibold text-xl">
                    Friend<span className="text-gradient-purple">Verse</span>
                  </span>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-1" role="menu">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-[#2D2D2D] hover:text-[#7C5CFC] hover:bg-[#7C5CFC]/06 transition-all duration-200"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                {/* Mobile CTA */}
                <div className="mt-auto flex flex-col gap-3">
                  <motion.a
                    href="#demo"
                    onClick={() => setIsOpen(false)}
                    className="btn-secondary text-center justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    Watch Demo
                  </motion.a>
                  <motion.a
                    href="/auth"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Sparkles size={16} />
                    Create Free Card
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
