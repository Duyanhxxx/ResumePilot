'use client'

// src/features/analytics/components/DashboardOverview.tsx
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  FileText, Target, TrendingUp, Star,
  ArrowRight, Upload, Brain, Zap,
} from 'lucide-react'

interface Props {
  user: {
    name: string | null
    resumes: Array<{
      versions: Array<{
        review: { overallScore: number; atsScore: number } | null
      }>
    }>
    subscription: { plan: string } | null
  } | null
}

export function DashboardOverview({ user }: Props) {
  const latestReview = user?.resumes[0]?.versions[0]?.review
  const hasResume = (user?.resumes.length ?? 0) > 0
  const firstName = user?.name?.split(' ')[0] ?? 'there'

  const QUICK_ACTIONS = [
    {
      id: 'upload',
      label: hasResume ? 'Update Resume' : 'Upload Resume',
      description: hasResume ? 'Add a new version' : 'Get started with AI analysis',
      href: '/dashboard/resume',
      icon: Upload,
      color: '#6366f1',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    },
    {
      id: 'ats',
      label: 'ATS Check',
      description: 'Match against a job description',
      href: '/dashboard/ats',
      icon: Target,
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
    },
    {
      id: 'cover-letter',
      label: 'Cover Letter',
      description: 'Generate for your target role',
      href: '/dashboard/cover-letter',
      icon: FileText,
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    },
    {
      id: 'chat',
      label: 'AI Chat',
      description: 'Ask me anything about your career',
      href: '/dashboard/chat',
      icon: Brain,
      color: '#ec4899',
      gradient: 'linear-gradient(135deg, #ec4899, #db2777)',
    },
  ]

  const STATS = [
    {
      label: 'Resume Score',
      value: latestReview ? `${latestReview.overallScore}` : '—',
      unit: latestReview ? '/100' : '',
      icon: Star,
      color: '#f59e0b',
      trend: null,
    },
    {
      label: 'ATS Score',
      value: latestReview ? `${latestReview.atsScore}` : '—',
      unit: latestReview ? '/100' : '',
      icon: Target,
      color: '#10b981',
      trend: null,
    },
    {
      label: 'Plan',
      value: user?.subscription?.plan ?? 'Free',
      unit: '',
      icon: Zap,
      color: '#6366f1',
      trend: null,
    },
    {
      label: 'Versions',
      value: `${user?.resumes[0]?.versions.length ?? 0}`,
      unit: '',
      icon: TrendingUp,
      color: '#8b5cf6',
      trend: null,
    },
  ]

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}
    >
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2
          className="font-display"
          style={{
            fontSize: '1.75rem',
            fontWeight: 700,
            color: 'hsl(var(--text-primary))',
            letterSpacing: '-0.03em',
            marginBottom: '0.375rem',
          }}
        >
          Welcome back, {firstName} 👋
        </h2>
        <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9375rem' }}>
          {hasResume
            ? "Here's your career snapshot."
            : "Upload your resume to get started with AI analysis."}
        </p>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
        }}
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="card"
            style={{ padding: '1.5rem' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                marginBottom: '0.875rem',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--radius-md)',
                  background: `${stat.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <stat.icon size={18} color={stat.color} />
              </div>
            </div>
            <div
              className="font-display"
              style={{
                fontSize: '1.875rem',
                fontWeight: 800,
                color: 'hsl(var(--text-primary))',
                lineHeight: 1,
                marginBottom: '0.25rem',
              }}
            >
              {stat.value}
              <span style={{ fontSize: '0.875rem', color: 'hsl(var(--text-muted))', fontWeight: 400 }}>
                {stat.unit}
              </span>
            </div>
            <div style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* No resume prompt */}
      {!hasResume && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            padding: '3rem',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--gradient-brand)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '1rem',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Upload size={28} color="white" />
          </div>
          <div>
            <h3
              className="font-display"
              style={{ fontWeight: 700, fontSize: '1.25rem', color: 'white', marginBottom: '0.5rem' }}
            >
              Upload your first resume
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9375rem' }}>
              Get a detailed AI review with scores, suggestions, and ATS analysis
            </p>
          </div>
          <Link
            href="/dashboard/resume"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.75rem',
              borderRadius: 'var(--radius-lg)',
              fontWeight: 600,
              fontSize: '0.9375rem',
              color: '#6366f1',
              background: 'white',
              textDecoration: 'none',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            }}
          >
            Upload Resume <ArrowRight size={16} />
          </Link>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <h3
          style={{
            fontWeight: 600,
            fontSize: '1rem',
            color: 'hsl(var(--text-primary))',
            marginBottom: '1rem',
          }}
        >
          Quick Actions
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
          }}
        >
          {QUICK_ACTIONS.map((action, i) => (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <Link
                href={action.href}
                className="card card-interactive"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1.25rem',
                  textDecoration: 'none',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-lg)',
                    background: action.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: `0 4px 12px ${action.color}30`,
                  }}
                >
                  <action.icon size={20} color="white" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: '0.9375rem',
                      color: 'hsl(var(--text-primary))',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {action.label}
                  </div>
                  <div
                    style={{
                      fontSize: '0.8125rem',
                      color: 'hsl(var(--text-muted))',
                      lineHeight: 1.4,
                    }}
                  >
                    {action.description}
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  style={{ flexShrink: 0, color: 'hsl(var(--text-muted))' }}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
