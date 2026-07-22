// src/app/(marketing)/page.tsx
// Landing page — server component for SEO, client islands for animations.

import type { Metadata } from 'next'
import { HeroSection } from '@/features/marketing/components/HeroSection'
import { FeaturesSection } from '@/features/marketing/components/FeaturesSection'
import { HowItWorksSection } from '@/features/marketing/components/HowItWorksSection'
import { PricingSection } from '@/features/marketing/components/PricingSection'
import { TestimonialsSection } from '@/features/marketing/components/TestimonialsSection'
import { FAQSection } from '@/features/marketing/components/FAQSection'
import { CTASection } from '@/features/marketing/components/CTASection'
import { MarketingHeader } from '@/features/marketing/components/MarketingHeader'
import { MarketingFooter } from '@/features/marketing/components/MarketingFooter'

export const metadata: Metadata = {
  title: 'ResumePilot AI — Land Your Dream Job with AI',
  description:
    'AI-powered resume optimization, ATS matching, cover letter generation, and interview prep. Get hired faster with ResumePilot.',
}

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <MarketingHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <MarketingFooter />
    </div>
  )
}
