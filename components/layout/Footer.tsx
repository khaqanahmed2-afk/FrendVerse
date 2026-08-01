'use client'

import { motion } from 'framer-motion'
import { Instagram, Twitter, Github, Heart } from 'lucide-react'
import { LavenderSprig, TinyHeart, TinyFlower } from '@/components/ui/Botanicals'
import { Logo } from '@/components/ui/Logo'

const footerLinks = {
  product: [
    { label: 'Templates', href: '#templates' },
    { label: 'Features', href: '#features' },
    { label: 'How it Works', href: '#how-it-works' },
  ],
  resources: [
    { label: 'FAQ', href: '#faq' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Support', href: '#' },
  ],
  company: [
    { label: 'About', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'GitHub', href: 'https://github.com/khaqanahmed2-afk' },
  ]
}

const socialLinks = [
  { Icon: Instagram, href: 'https://instagram.com/khaqanlife', label: 'Instagram' },
  { Icon: Twitter, href: 'https://x.com/KhaqanAhmadx', label: 'X (Twitter)' },
  { Icon: Github, href: 'https://github.com/khaqanahmed2-afk', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer
      className="relative pt-16 pb-8 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFF9F4 0%, #FEF3E8 100%)' }}
      role="contentinfo"
    >
      {/* Decorative top elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-sm h-px bg-gradient-to-r from-transparent via-[#D4A373]/30 to-transparent" />

      {/* Botanicals */}
      <div className="absolute top-10 left-10 opacity-40 animate-float-2">
        <LavenderSprig size={50} />
      </div>
      <div className="absolute top-16 right-16 opacity-30 animate-float-3">
        <TinyFlower size={30} color="#D4A373" />
      </div>
      <div className="absolute bottom-24 left-20 opacity-25 animate-twinkle">
        <TinyHeart size={18} color="#7C5CFC" />
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand & Social (Spans 4 columns on desktop) */}
          <div className="md:col-span-4">
            <a href="/" className="inline-block mb-6 hover:opacity-90 transition-opacity" aria-label="FriendVerse">
              <Logo size={36} />
            </a>
            <p className="font-serif text-[#6E6E6E] text-lg italic leading-relaxed mb-8 max-w-xs">
              Celebrate Friendships.<br />
              Create Beautiful Digital Memories.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4" role="list" aria-label="Social media links">
              {socialLinks.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  role="listitem"
                  className="w-10 h-10 rounded-xl bg-white/80 border border-black/5 flex items-center justify-center text-[#6E6E6E] hover:text-[#7C5CFC] hover:border-[#7C5CFC]/20 hover:bg-white transition-all duration-300 shadow-sm"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Grid (Spans 8 columns) */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Product Links */}
            <div>
              <h3 className="font-body font-semibold text-sm text-[#2D2D2D] uppercase tracking-wider mb-5">
                Product
              </h3>
              <ul className="flex flex-col gap-4" role="list">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-[#6E6E6E] hover:text-[#7C5CFC] transition-colors duration-200 relative group"
                    >
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#7C5CFC]/50 transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h3 className="font-body font-semibold text-sm text-[#2D2D2D] uppercase tracking-wider mb-5">
                Resources
              </h3>
              <ul className="flex flex-col gap-4" role="list">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-[#6E6E6E] hover:text-[#7C5CFC] transition-colors duration-200 relative group"
                    >
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#7C5CFC]/50 transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-body font-semibold text-sm text-[#2D2D2D] uppercase tracking-wider mb-5">
                Company
              </h3>
              <ul className="flex flex-col gap-4" role="list">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-[#6E6E6E] hover:text-[#7C5CFC] transition-colors duration-200 relative group"
                    >
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#7C5CFC]/50 transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#6E6E6E] flex items-center gap-2">
            Made with{' '}
            <Heart size={14} className="text-rose-400 fill-rose-400" aria-label="love" />
            {' '}by{' '}
            <a href="https://github.com/khaqanahmed2-afk" target="_blank" rel="noopener noreferrer" className="text-[#7C5CFC] hover:underline">
              Khaqan
            </a>
          </p>
          <p className="text-sm font-medium text-[#6E6E6E]">
            © {new Date().getFullYear()} FriendVerse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
