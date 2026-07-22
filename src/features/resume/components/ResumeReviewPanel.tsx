'use client'

// src/features/resume/components/ResumeReviewPanel.tsx
// AI review results with animated score cards, strengths, weaknesses, suggestions.

import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, Loader2, AlertCircle, CheckCircle2,
  XCircle, TrendingUp, ArrowRight, ChevronDown,
} from 'lucide-react'
import { useState } from 'react'

interface Suggestion {
  priority: 'high' | 'medium' | 'low'
  category: string
  text: string
  impact: string
}

interface ReviewData {
  overallScore: number
  atsScore: number
  communicationScore: number
  technicalScore: number
  formattingScore: number
  grammarScore: number
  professionalismScore: number
  achievementsScore: number
  strengths: string[]
  weaknesses: string[]
  missingKeywords: string[]
  suggestions: Suggestion[]
  priorityFixes: string[]
  overallFeedback: string
}

interface Props {
  selectedVersionId: string | null
  hasResume: boolean
  onReview: () => void
  isReviewing: boolean
  reviewData: unknown
}

function ScoreRing({ score, label, size = 80 }: { score: number; label: string; size?: number }) {
  const circumference = 2 * Math.PI * 38
  const offset = circumference - (score / 100) * circumference
  const color =
    score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size * 0.475}
            fill="none"
            stroke="hsl(var(--bg-muted))"
            strokeWidth={size * 0.08}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={size * 0.475}
            fill="none"
            stroke={color}
            strokeWidth={size * 0.08}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: size * 0.24,
            color,
            fontFamily: 'Outfit, Inter, sans-serif',
          }}
        >
          {score}
        </div>
      </div>
      <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textAlign: 'center', fontWeight: 500 }}>
        {label}
      </div>
    </div>
  )
}

const PRIORITY_COLORS = {
  high: { bg: '#ef444418', border: '#ef444440', text: '#ef4444' },
  medium: { bg: '#f59e0b18', border: '#f59e0b40', text: '#f59e0b' },
  low: { bg: '#10b98118', border: '#10b98140', text: '#10b981' },
}

export function ResumeReviewPanel({ selectedVersionId, hasResume, onReview, isReviewing, reviewData }: Props) {
  const [showAllSuggestions, setShowAllSuggestions] = useState(false)
  const review = reviewData as ReviewData | null

  if (!hasResume) {
    return (
      <div
        style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          borderRadius: 'var(--radius-xl)',
          border: '1px dashed hsl(var(--border-default))',
          color: 'hsl(var(--text-muted))',
        }}
      >
        <Brain size={48} style={{ marginBottom: '1rem', opacity: 0.4 }} />
        <p style={{ fontSize: '1rem', fontWeight: 500, color: 'hsl(var(--text-secondary))' }}>
          Upload your resume first
        </p>
        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
          Then AI will analyze it across 8 dimensions
        </p>
      </div>
    )
  }

  if (!review) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', padding: '3rem 1.5rem' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'var(--gradient-brand)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <Brain size={36} color="white" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h3 className="font-display" style={{ fontWeight: 700, fontSize: '1.25rem', color: 'hsl(var(--text-primary))', marginBottom: '0.5rem' }}>
            Ready for AI Review
          </h3>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9375rem' }}>
            Gemini 2.5 Pro will analyze your resume across 8 dimensions
          </p>
        </div>
        <button
          onClick={onReview}
          disabled={isReviewing || !selectedVersionId}
          id="start-ai-review-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.875rem 2rem',
            borderRadius: 'var(--radius-lg)',
            fontWeight: 600,
            fontSize: '0.9375rem',
            color: 'white',
            background: isReviewing ? 'hsl(var(--text-muted))' : 'var(--gradient-brand)',
            border: 'none',
            cursor: isReviewing ? 'not-allowed' : 'pointer',
            boxShadow: isReviewing ? 'none' : 'var(--shadow-glow)',
          }}
        >
          {isReviewing ? (
            <>
              <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
              Analyzing with Gemini...
            </>
          ) : (
            <>
              <Brain size={16} />
              Start AI Review
              <ArrowRight size={14} />
            </>
          )}
        </button>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  const scoreItems = [
    { label: 'ATS', score: review.atsScore },
    { label: 'Communication', score: review.communicationScore },
    { label: 'Technical', score: review.technicalScore },
    { label: 'Formatting', score: review.formattingScore },
    { label: 'Grammar', score: review.grammarScore },
    { label: 'Professionalism', score: review.professionalismScore },
    { label: 'Achievements', score: review.achievementsScore },
  ]

  const displayedSuggestions = showAllSuggestions
    ? review.suggestions
    : review.suggestions.slice(0, 4)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
      >
        {/* Overall score + ring */}
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <h3 style={{ fontWeight: 600, fontSize: '0.875rem', color: 'hsl(var(--text-muted))', marginBottom: '1.5rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Overall Score
          </h3>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <ScoreRing score={review.overallScore} label="Overall" size={120} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }}>
            {scoreItems.map((item) => (
              <ScoreRing key={item.label} score={item.score} label={item.label} size={72} />
            ))}
          </div>
        </div>

        {/* Priority Fixes */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <AlertCircle size={18} color="#ef4444" />
            <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))' }}>
              Priority Fixes
            </h3>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            {review.priorityFixes.map((fix, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.625rem',
                  fontSize: '0.9375rem',
                  color: 'hsl(var(--text-primary))',
                }}
              >
                <XCircle size={15} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                {fix}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Strengths & Weaknesses */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
              <CheckCircle2 size={17} color="#10b981" />
              <h3 style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'hsl(var(--text-primary))' }}>
                Strengths
              </h3>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {review.strengths.map((s, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                  <span style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }}>✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
              <XCircle size={17} color="#ef4444" />
              <h3 style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'hsl(var(--text-primary))' }}>
                Weaknesses
              </h3>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {review.weaknesses.map((w, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                  <span style={{ color: '#ef4444', marginTop: '2px', flexShrink: 0 }}>✗</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Suggestions */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <TrendingUp size={18} color="#6366f1" />
            <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))' }}>
              Suggestions ({review.suggestions.length})
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {displayedSuggestions.map((sug, i) => {
              const colors = PRIORITY_COLORS[sug.priority]
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-lg)',
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.375rem' }}>
                    <span
                      style={{
                        padding: '0.15rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        background: colors.bg,
                        border: `1px solid ${colors.border}`,
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        color: colors.text,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {sug.priority}
                    </span>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-muted))' }}>
                      {sug.category}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-primary))', lineHeight: 1.5, marginBottom: '0.25rem' }}>
                    {sug.text}
                  </p>
                  <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>
                    Impact: {sug.impact}
                  </p>
                </motion.div>
              )
            })}
          </div>
          {review.suggestions.length > 4 && (
            <button
              onClick={() => setShowAllSuggestions(!showAllSuggestions)}
              style={{
                marginTop: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.875rem',
                color: 'hsl(var(--brand-primary))',
                fontWeight: 500,
              }}
            >
              {showAllSuggestions ? 'Show less' : `Show ${review.suggestions.length - 4} more`}
              <ChevronDown size={14} style={{ transform: showAllSuggestions ? 'rotate(180deg)' : 'none' }} />
            </button>
          )}
        </div>

        {/* Overall Feedback */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))', marginBottom: '0.875rem' }}>
            Overall Feedback
          </h3>
          <p style={{ fontSize: '0.9375rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.75, whiteSpace: 'pre-line' }}>
            {review.overallFeedback}
          </p>
        </div>

        {/* Missing Keywords */}
        {review.missingKeywords.length > 0 && (
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))', marginBottom: '0.875rem' }}>
              Missing Keywords
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {review.missingKeywords.map((kw) => (
                <span
                  key={kw}
                  style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'hsl(var(--bg-muted))',
                    border: '1px solid hsl(var(--border-default))',
                    fontSize: '0.8125rem',
                    color: 'hsl(var(--text-secondary))',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
