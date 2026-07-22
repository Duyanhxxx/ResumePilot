'use client'

// src/features/ats/components/ATSCheckerClient.tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { Target, Loader2, CheckCircle2, XCircle, AlertCircle, Zap } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ATSInputSchema, type ATSInput } from '../schemas/ats.schema'
import type { ATSReview } from '../schemas/ats.schema'

export function ATSCheckerClient() {
  const [result, setResult] = useState<ATSReview | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ATSInput>({
    resolver: zodResolver(ATSInputSchema),
  })

  const onSubmit = async (data: ATSInput) => {
    setLoading(true)
    try {
      const res = await fetch('/api/ats/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json() as { error?: string }
        throw new Error(err.error ?? 'Analysis failed')
      }

      const review = await res.json() as ATSReview
      setResult(review)
      toast.success('ATS analysis complete!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  const hiringColors = {
    Low: { bg: '#ef444418', border: '#ef444440', text: '#ef4444' },
    Medium: { bg: '#f59e0b18', border: '#f59e0b40', text: '#f59e0b' },
    High: { bg: '#10b98118', border: '#10b98140', text: '#10b981' },
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px' }}>
      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{ padding: '1.75rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Target size={20} color="white" />
          </div>
          <div>
            <h2 style={{ fontWeight: 600, fontSize: '1.125rem', color: 'hsl(var(--text-primary))' }}>ATS Match Checker</h2>
            <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>Paste a job description to see how well your resume matches</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="hidden" {...register('resumeVersionId')} value="current" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>
                Company (optional)
              </label>
              <input
                {...register('company')}
                id="ats-company"
                placeholder="e.g. Google"
                style={{
                  width: '100%',
                  padding: '0.625rem 0.875rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid hsl(var(--border-default))',
                  background: 'hsl(var(--bg-subtle))',
                  color: 'hsl(var(--text-primary))',
                  fontSize: '0.9375rem',
                  outline: 'none',
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>
                Position (optional)
              </label>
              <input
                {...register('position')}
                id="ats-position"
                placeholder="e.g. Senior Frontend Engineer"
                style={{
                  width: '100%',
                  padding: '0.625rem 0.875rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid hsl(var(--border-default))',
                  background: 'hsl(var(--bg-subtle))',
                  color: 'hsl(var(--text-primary))',
                  fontSize: '0.9375rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>
              Job Description *
            </label>
            <textarea
              {...register('jobDescription')}
              id="ats-job-description"
              placeholder="Paste the full job description here..."
              rows={10}
              style={{
                width: '100%',
                padding: '0.875rem',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${errors.jobDescription ? '#ef4444' : 'hsl(var(--border-default))'}`,
                background: 'hsl(var(--bg-subtle))',
                color: 'hsl(var(--text-primary))',
                fontSize: '0.9375rem',
                resize: 'vertical',
                fontFamily: 'inherit',
                lineHeight: 1.6,
                outline: 'none',
              }}
            />
            {errors.jobDescription && (
              <p style={{ fontSize: '0.8125rem', color: '#ef4444', marginTop: '0.25rem' }}>
                {errors.jobDescription.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            id="ats-analyze-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.875rem',
              borderRadius: 'var(--radius-lg)',
              fontWeight: 600,
              fontSize: '0.9375rem',
              color: 'white',
              background: loading ? 'hsl(var(--text-muted))' : 'linear-gradient(135deg, #10b981, #059669)',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 0 20px #10b98140',
            }}
          >
            {loading ? (
              <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />Analyzing with Gemini...</>
            ) : (
              <><Zap size={16} />Analyze ATS Match</>
            )}
          </button>
        </form>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {/* Match gauge */}
            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.5rem 1.5rem',
                  borderRadius: 'var(--radius-full)',
                  background: hiringColors[result.hiringProbability as keyof typeof hiringColors]?.bg,
                  border: `1px solid ${hiringColors[result.hiringProbability as keyof typeof hiringColors]?.border}`,
                  marginBottom: '1.25rem',
                }}
              >
                <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: hiringColors[result.hiringProbability as keyof typeof hiringColors]?.text }}>
                  HIRING PROBABILITY: {result.hiringProbability.toUpperCase()}
                </span>
              </div>
              <div
                className="font-display gradient-text"
                style={{ fontSize: '4rem', fontWeight: 900, lineHeight: 1, marginBottom: '0.5rem' }}
              >
                {result.matchPercent}%
              </div>
              <p style={{ fontSize: '0.9375rem', color: 'hsl(var(--text-muted))' }}>ATS Match Score</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
                {Object.entries(result.sectionScores).map(([key, val]) => (
                  <div key={key} style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'hsl(var(--text-primary))' }}>{val}</div>
                    <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'capitalize' }}>{key}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills comparison */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <h3 style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'hsl(var(--text-primary))' }}>
                    Matched Skills ({result.matchedSkills.length})
                  </h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {result.matchedSkills.map((s) => (
                    <span key={s} style={{ padding: '0.2rem 0.625rem', borderRadius: 'var(--radius-full)', background: '#10b98118', border: '1px solid #10b98140', fontSize: '0.8125rem', color: '#10b981', fontFamily: 'JetBrains Mono, monospace' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
                  <XCircle size={16} color="#ef4444" />
                  <h3 style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'hsl(var(--text-primary))' }}>
                    Missing Skills ({result.missingSkills.length})
                  </h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {result.missingSkills.map((s) => (
                    <span key={s} style={{ padding: '0.2rem 0.625rem', borderRadius: 'var(--radius-full)', background: '#ef444418', border: '1px solid #ef444440', fontSize: '0.8125rem', color: '#ef4444', fontFamily: 'JetBrains Mono, monospace' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick wins */}
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
                <AlertCircle size={16} color="#f59e0b" />
                <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))' }}>Quick Wins</h3>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {result.quickWins.map((win, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9375rem', color: 'hsl(var(--text-secondary))' }}>
                    <span style={{ color: '#f59e0b' }}>→</span> {win}
                  </li>
                ))}
              </ul>
            </div>

            {/* Gap Analysis */}
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))', marginBottom: '0.875rem' }}>Gap Analysis</h3>
              <p style={{ fontSize: '0.9375rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.7 }}>{result.gapAnalysis}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
