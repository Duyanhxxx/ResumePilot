'use client'

// src/features/marketing/components/FeaturesSection.tsx
import { motion } from 'framer-motion'
import {
  FileSearch,
  Target,
  FileText,
  MessageSquare,
  Users,
  BarChart3,
  Layers,
  Zap,
} from 'lucide-react'

const FEATURES = [
  {
    icon: FileSearch,
    title: 'AI Resume Review',
    description:
      'Get a detailed score across 8 dimensions: ATS compatibility, communication, formatting, grammar, and more. With specific, actionable suggestions.',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  },
  {
    icon: Target,
    title: 'ATS Match Checker',
    description:
      'Paste any job description and instantly see your match percentage, missing keywords, and gap analysis with priority fixes.',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
  },
  {
    icon: FileText,
    title: 'AI Cover Letter',
    description:
      'Generate personalized, compelling cover letters in 4 tones. Export to PDF with one click. Never sound like a template again.',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
  },
  {
    icon: MessageSquare,
    title: 'Interview Prep',
    description:
      '20 AI-generated interview questions based on your actual resume. Behavioral, technical, system design, coding, and HR — with expected answers.',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899, #db2777)',
  },
  {
    icon: Users,
    title: 'Recruiter View',
    description:
      'Simulate how a recruiter sees your resume in 30 seconds. Get a hiring recommendation with detailed reasoning and red/green flags.',
    color: '#14b8a6',
    gradient: 'linear-gradient(135deg, #14b8a6, #0891b2)',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description:
      'Track your improvement over time with score trends, ATS performance, and interview readiness charts — weekly, monthly, yearly.',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  },
  {
    icon: Layers,
    title: 'Resume Versions',
    description:
      'Keep unlimited resume versions. Compare scores, view improvement percentages, and track your career journey with a visual timeline.',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  },
  {
    icon: Zap,
    title: 'AI Chat Assistant',
    description:
      'Chat with Gemini AI about your resume. Get personalized advice, rewrite sections, discover skills to learn — with full resume context.',
    color: '#f97316',
    gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      style={{
        padding: '6rem 1.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      {/* Section header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            display: 'inline-block',
            padding: '0.25rem 0.875rem',
            borderRadius: 'var(--radius-full)',
            background: 'hsl(239 84% 67% / 0.1)',
            border: '1px solid hsl(239 84% 67% / 0.3)',
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'hsl(239, 84%, 75%)',
            marginBottom: '1.25rem',
          }}
        >
          Everything you need
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 3rem)',
            fontWeight: 800,
            color: 'hsl(var(--text-primary))',
            letterSpacing: '-0.03em',
            lineHeight: 1.2,
            marginBottom: '1rem',
          }}
        >
          One platform to{' '}
          <span className="gradient-text">accelerate your career</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: '1.0625rem',
            color: 'hsl(var(--text-secondary))',
            maxWidth: '540px',
            margin: '0 auto',
            lineHeight: 1.6,
          }}
        >
          From resume optimization to interview preparation — powered by Gemini 2.5 Pro
        </motion.p>
      </div>

      {/* Feature grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {FEATURES.map((feature) => (
          <motion.div
            key={feature.title}
            variants={item}
            className="card card-interactive"
            style={{ padding: '1.75rem' }}
          >
            {/* Icon */}
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-lg)',
                background: feature.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                boxShadow: `0 8px 16px ${feature.color}30`,
              }}
            >
              <feature.icon size={22} color="white" />
            </div>

            {/* Content */}
            <h3
              style={{
                fontWeight: 600,
                fontSize: '1rem',
                color: 'hsl(var(--text-primary))',
                marginBottom: '0.5rem',
              }}
            >
              {feature.title}
            </h3>
            <p
              style={{
                fontSize: '0.875rem',
                color: 'hsl(var(--text-secondary))',
                lineHeight: 1.6,
              }}
            >
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
