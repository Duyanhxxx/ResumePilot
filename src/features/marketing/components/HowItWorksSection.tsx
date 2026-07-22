'use client'

// src/features/marketing/components/HowItWorksSection.tsx
import { motion } from 'framer-motion'
import { Upload, Brain, TrendingUp, Rocket } from 'lucide-react'

const STEPS = [
  {
    step: '01',
    icon: Upload,
    title: 'Upload Your Resume',
    description: 'Drag and drop your PDF resume. We extract and parse every detail with high accuracy.',
    color: '#6366f1',
  },
  {
    step: '02',
    icon: Brain,
    title: 'AI Analyzes Everything',
    description: 'Gemini 2.5 Pro reviews your resume across 8 dimensions and generates a detailed score with insights.',
    color: '#ec4899',
  },
  {
    step: '03',
    icon: TrendingUp,
    title: 'Get Actionable Fixes',
    description: 'Receive prioritized suggestions, ATS match scores, and tailored cover letters.',
    color: '#10b981',
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Land More Interviews',
    description: 'Apply with confidence. Prep with 20 AI-generated interview questions based on your profile.',
    color: '#f59e0b',
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      style={{
        padding: '6rem 1.5rem',
        background: 'var(--gradient-subtle)',
        borderTop: '1px solid hsl(var(--border-default))',
        borderBottom: '1px solid hsl(var(--border-default))',
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Section header */}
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
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{
              fontSize: '1.0625rem',
              color: 'hsl(var(--text-secondary))',
            }}
          >
            Go from upload to interview-ready in minutes
          </motion.p>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
          {/* Connecting line */}
          <div
            style={{
              position: 'absolute',
              left: '36px',
              top: '56px',
              bottom: '56px',
              width: '2px',
              background: 'hsl(var(--border-default))',
            }}
          />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.5rem',
              }}
            >
              {/* Icon circle */}
              <div
                style={{
                  flexShrink: 0,
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: `${step.color}15`,
                  border: `2px solid ${step.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 1,
                  boxShadow: `0 0 20px ${step.color}20`,
                }}
              >
                <step.icon size={28} color={step.color} />
              </div>

              {/* Content */}
              <div className="card" style={{ flex: 1, padding: '1.5rem' }}>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: step.color,
                    marginBottom: '0.5rem',
                    letterSpacing: '0.08em',
                  }}
                >
                  STEP {step.step}
                </div>
                <h3
                  style={{
                    fontWeight: 600,
                    fontSize: '1.125rem',
                    color: 'hsl(var(--text-primary))',
                    marginBottom: '0.5rem',
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.6 }}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
