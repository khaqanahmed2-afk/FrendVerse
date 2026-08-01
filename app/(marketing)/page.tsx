import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'

// Lazy load sections below the fold for performance
const FeaturesSection = dynamic(() => import('@/components/sections/FeaturesSection'))
const HowItWorksSection = dynamic(() => import('@/components/sections/HowItWorksSection'))
const TemplatesSection = dynamic(() => import('@/components/sections/TemplatesSection'))
const InteractiveDemoWrapper = dynamic(() => import('@/components/sections/InteractiveDemoWrapper'))
const WhyFriendVerseSection = dynamic(() => import('@/components/sections/WhyFriendVerseSection'))
const StatsSection = dynamic(() => import('@/components/sections/StatsSection'))
const TestimonialsSection = dynamic(() => import('@/components/sections/TestimonialsSection'))
const FAQSection = dynamic(() => import('@/components/sections/FAQSection'))
const CTABanner = dynamic(() => import('@/components/sections/CTABanner'))
const SupportSection = dynamic(() => import('@/components/sections/SupportSection'))
import { Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <>
      {/* Skip to content link for accessibility */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-[#7C5CFC] focus:rounded-lg focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main id="main-content">
        {/* Hero — above the fold, SSR */}
        <HeroSection />

        {/* Below the fold — lazy loaded */}
        <FeaturesSection />
        <HowItWorksSection />
        <TemplatesSection />
        <InteractiveDemoWrapper />
        <WhyFriendVerseSection />
        <StatsSection />
        <TestimonialsSection />
        <FAQSection />
        <SupportSection />
        <CTABanner />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile sticky CTA */}
      <div
        className="mobile-cta md:hidden"
        role="complementary"
        aria-label="Quick create card button"
      >
        <a
          href="/auth"
          className="btn-primary w-full justify-center text-base py-4 flex items-center gap-2"
          aria-label="Create your free friendship card"
        >
          <Sparkles size={18} /> Create Free Card
        </a>
      </div>
    </>
  )
}
