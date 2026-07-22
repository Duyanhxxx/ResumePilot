'use client'

// src/features/marketing/components/PricingSection.tsx
import { motion } from 'framer-motion'
import { Check, Zap, Crown, Building2 } from 'lucide-react'
import { SignUpButton } from '@clerk/nextjs'

const PLANS = [
  {
    name: 'Free',
    icon: Zap,
    price: '$0',
    period: 'forever',
    description: 'Perfect to get started and test the platform.',
    color: '#6366f1',
    features: [
      '5 resume reviews / month',
      '5 ATS checks / month',
      '2 cover letters / month',
      'Interview prep (10 questions)',
      'Basic analytics',
      'Resume version history',
    ],
    cta: 'Start for Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    icon: Crown,
    price: '$19',
    period: 'per month',
    description: 'For serious job seekers who want to maximize results.',
    color: '#8b5cf6',
    features: [
      'Unlimited resume reviews',
      'Unlimited ATS checks',
      'Unlimited cover letters',
      'Full interview prep (20 questions)',
      'Recruiter view simulation',
      'AI Chat with resume context',
      'Advanced analytics & trends',
      'AI Cost Dashboard',
      'AI Prompt Playground',
      'PDF export reports',
      'JD Library',
      'Priority support',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: 'Custom',
    period: 'per team',
    description: 'For teams, bootcamps, and career coaches.',
    color: '#10b981',
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'Admin dashboard',
      'Custom AI prompts',
      'White-label option',
      'Dedicated account manager',
      'SLA guarantee',
      'SSO / SAML',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section
      id="pricing"
      style={{ padding: '6rem 1.5rem', maxWidth: '1200px', margin: '0 auto' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 3rem)',
            fontWeight: 800,
            color: 'hsl(var(--text-primary))',
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
          }}
        >
          Simple, Transparent Pricing
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: '1.0625rem', color: 'hsl(var(--text-secondary))' }}
        >
          No hidden fees. Cancel anytime.
        </motion.p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{
              position: 'relative',
              padding: '2rem',
              borderRadius: 'var(--radius-2xl)',
              background: plan.highlighted
                ? 'var(--gradient-brand)'
                : 'hsl(var(--bg-card))',
              border: plan.highlighted
                ? 'none'
                : '1px solid hsl(var(--border-default))',
              boxShadow: plan.highlighted ? 'var(--shadow-glow)' : 'var(--shadow-md)',
              transform: plan.highlighted ? 'scale(1.03)' : 'scale(1)',
            }}
          >
            {plan.highlighted && (
              <div
                style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '0.25rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'white',
                  color: '#6366f1',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  whiteSpace: 'nowrap',
                }}
              >
                ✨ MOST POPULAR
              </div>
            )}

            {/* Plan header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--radius-md)',
                  background: plan.highlighted ? 'rgba(255,255,255,0.2)' : `${plan.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <plan.icon size={20} color={plan.highlighted ? 'white' : plan.color} />
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: '1.125rem',
                    color: plan.highlighted ? 'white' : 'hsl(var(--text-primary))',
                  }}
                >
                  {plan.name}
                </div>
              </div>
            </div>

            {/* Price */}
            <div style={{ marginBottom: '1rem' }}>
              <span
                className="font-display"
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: plan.highlighted ? 'white' : 'hsl(var(--text-primary))',
                  lineHeight: 1,
                }}
              >
                {plan.price}
              </span>
              <span
                style={{
                  fontSize: '0.875rem',
                  color: plan.highlighted ? 'rgba(255,255,255,0.7)' : 'hsl(var(--text-muted))',
                  marginLeft: '0.25rem',
                }}
              >
                / {plan.period}
              </span>
            </div>

            <p
              style={{
                fontSize: '0.875rem',
                color: plan.highlighted ? 'rgba(255,255,255,0.8)' : 'hsl(var(--text-secondary))',
                marginBottom: '1.5rem',
                lineHeight: 1.5,
              }}
            >
              {plan.description}
            </p>

            {/* CTA */}
            <SignUpButton mode="modal">
              <button
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: 600,
                  fontSize: '0.9375rem',
                  cursor: 'pointer',
                  border: plan.highlighted ? 'none' : '1px solid hsl(var(--border-default))',
                  background: plan.highlighted ? 'white' : 'transparent',
                  color: plan.highlighted ? '#6366f1' : 'hsl(var(--text-primary))',
                  marginBottom: '1.5rem',
                  transition: 'opacity var(--transition-fast)',
                }}
              >
                {plan.cta}
              </button>
            </SignUpButton>

            {/* Features */}
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.625rem',
                    fontSize: '0.875rem',
                    color: plan.highlighted ? 'rgba(255,255,255,0.85)' : 'hsl(var(--text-secondary))',
                  }}
                >
                  <Check
                    size={15}
                    style={{ flexShrink: 0, marginTop: '2px' }}
                    color={plan.highlighted ? 'rgba(255,255,255,0.9)' : plan.color}
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
