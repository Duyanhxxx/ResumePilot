'use client'

// src/features/marketing/components/CTASection.tsx
import { motion } from 'framer-motion'
import { ArrowRight, Upload } from 'lucide-react'
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs'
import Link from 'next/link'

export function CTASection() {
  return (
    <section style={{ padding: '6rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
          padding: '4rem 3rem',
          borderRadius: 'var(--radius-2xl)',
          background: 'var(--gradient-brand)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-glow)',
        }}
      >
        {/* Background noise */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
            borderRadius: 'inherit',
          }}
        />

        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: 800,
            color: 'white',
            letterSpacing: '-0.03em',
            lineHeight: 1.2,
            marginBottom: '1rem',
            position: 'relative',
          }}
        >
          Ready to land your dream job?
        </h2>
        <p
          style={{
            fontSize: '1.125rem',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '2.5rem',
            position: 'relative',
          }}
        >
          Join 50,000+ professionals who optimized their resumes with ResumePilot AI.
          Get started for free — no credit card required.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <SignedOut>
            <SignUpButton mode="modal">
              <button
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.875rem 2rem',
                  borderRadius: 'var(--radius-lg)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: '#6366f1',
                  background: 'white',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                  transition: 'transform var(--transition-fast)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <Upload size={18} />
                Upload Resume Free
                <ArrowRight size={16} />
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.875rem 2rem',
                borderRadius: 'var(--radius-lg)',
                fontWeight: 700,
                fontSize: '1rem',
                color: '#6366f1',
                background: 'white',
                textDecoration: 'none',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              }}
            >
              Go to Dashboard <ArrowRight size={16} />
            </Link>
          </SignedIn>
        </div>
      </motion.div>
    </section>
  )
}
