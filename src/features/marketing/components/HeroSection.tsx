'use client'

// src/features/marketing/components/HeroSection.tsx
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, Star, Upload, Brain, Target } from 'lucide-react'
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs'

const STATS = [
  { value: '94%', label: 'ATS Pass Rate' },
  { value: '3.2×', label: 'More Interviews' },
  { value: '50K+', label: 'Resumes Analyzed' },
]

const FLOATING_BADGES = [
  { icon: Brain, label: 'Gemini 2.5 Pro', color: '#6366f1', delay: 0 },
  { icon: Target, label: 'ATS Optimized', color: '#10b981', delay: 0.2 },
  { icon: Star, label: '94% Match Rate', color: '#f59e0b', delay: 0.4 },
]

export function HeroSection() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8rem 1.5rem 4rem',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient orbs */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
        aria-hidden
      >
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            left: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, hsl(239 84% 67% / 0.15) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '10%',
            right: '-15%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, hsl(280 87% 65% / 0.12) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-10%',
            left: '30%',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, hsl(217 91% 60% / 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        {/* Grid pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(hsl(var(--border-default)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border-default)) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            opacity: 0.3,
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)',
          }}
        />
      </div>

      {/* Announcement badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '1.5rem' }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.375rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'hsl(239 84% 67% / 0.1)',
            border: '1px solid hsl(239 84% 67% / 0.3)',
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'hsl(239, 84%, 75%)',
          }}
        >
          <Sparkles size={13} />
          Powered by Gemini 2.5 Pro
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display"
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 800,
          textAlign: 'center',
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          color: 'hsl(var(--text-primary))',
          maxWidth: '900px',
          marginBottom: '1.5rem',
        }}
      >
        Your AI-Powered{' '}
        <span className="gradient-text">Career Copilot</span>
        <br />
        That Gets You Hired
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: 'hsl(var(--text-secondary))',
          textAlign: 'center',
          maxWidth: '600px',
          lineHeight: 1.6,
          marginBottom: '2.5rem',
        }}
      >
        Optimize your resume for ATS, generate personalized cover letters, 
        simulate recruiter reviews, and prep for interviews — all in one place.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          justifyContent: 'center',
          marginBottom: '4rem',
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
                fontWeight: 600,
                fontSize: '1rem',
                color: 'white',
                background: 'var(--gradient-brand)',
                border: 'none',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-glow)',
                transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 0 40px hsl(239 84% 67% / 0.5)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'var(--shadow-glow)'
              }}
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
              fontWeight: 600,
              fontSize: '1rem',
              color: 'white',
              background: 'var(--gradient-brand)',
              textDecoration: 'none',
              boxShadow: 'var(--shadow-glow)',
            }}
          >
            Go to Dashboard <ArrowRight size={16} />
          </Link>
        </SignedIn>

        <a
          href="#how-it-works"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.875rem 2rem',
            borderRadius: 'var(--radius-lg)',
            fontWeight: 600,
            fontSize: '1rem',
            color: 'hsl(var(--text-primary))',
            background: 'hsl(var(--bg-card))',
            border: '1px solid hsl(var(--border-default))',
            textDecoration: 'none',
            transition: 'border-color var(--transition-fast)',
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.borderColor = 'hsl(var(--border-strong))')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.borderColor = 'hsl(var(--border-default))')
          }
        >
          See how it works
        </a>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '3rem',
          justifyContent: 'center',
        }}
      >
        {STATS.map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div
              className="font-display gradient-text"
              style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontSize: '0.875rem',
                color: 'hsl(var(--text-muted))',
                marginTop: '0.25rem',
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Floating badges */}
      {FLOATING_BADGES.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + badge.delay }}
          style={{
            position: 'absolute',
            display: 'none', // Hidden on mobile, shown with media query
          }}
          className="hidden lg:flex"
        >
          {/* These would be absolutely positioned */}
        </motion.div>
      ))}
    </section>
  )
}
