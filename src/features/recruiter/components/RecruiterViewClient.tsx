'use client'
// src/features/recruiter/components/RecruiterViewClient.tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Users, Loader2, Brain, ThumbsUp, ThumbsDown, Minus } from 'lucide-react'

interface RecruiterReview {
  firstImpressionScore: number
  hiringRecommendation: 'STRONG_YES' | 'YES' | 'MAYBE' | 'NO'
  thirtySecondSummary: string
  redFlags: string[]
  greenFlags: string[]
  standoutFactors: string[]
  improvementAreas: string[]
  competitiveness: string
  overallAssessment: string
}

const RECS = {
  STRONG_YES: { label: 'Strong Yes', color: '#10b981', icon: ThumbsUp },
  YES: { label: 'Yes', color: '#6366f1', icon: ThumbsUp },
  MAYBE: { label: 'Maybe', color: '#f59e0b', icon: Minus },
  NO: { label: 'No', color: '#ef4444', icon: ThumbsDown },
}

export function RecruiterViewClient() {
  const [result, setResult] = useState<RecruiterReview | null>(null)
  const [loading, setLoading] = useState(false)
  const [company, setCompany] = useState('')
  const [position, setPosition] = useState('')

  const simulate = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/recruiter/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company, position }),
      })
      if (!res.ok) throw new Error('Simulation failed')
      const data = await res.json() as RecruiterReview
      setResult(data)
      toast.success('Recruiter simulation complete!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Simulation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, #14b8a6, #0891b2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={20} color="white" />
          </div>
          <div>
            <h2 style={{ fontWeight: 600, fontSize: '1.125rem', color: 'hsl(var(--text-primary))' }}>Recruiter View Simulator</h2>
            <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>See your resume through a recruiter's eyes in 30 seconds</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>Company Context</label>
            <input id="rec-company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Google" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-default))', background: 'hsl(var(--bg-subtle))', color: 'hsl(var(--text-primary))', fontSize: '0.9375rem', outline: 'none' }} />
          </div>
          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>Role Context</label>
            <input id="rec-position" value={position} onChange={(e) => setPosition(e.target.value)} placeholder="e.g. Senior Engineer" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-default))', background: 'hsl(var(--bg-subtle))', color: 'hsl(var(--text-primary))', fontSize: '0.9375rem', outline: 'none' }} />
          </div>
        </div>

        <button onClick={simulate} disabled={loading} id="simulate-recruiter-btn" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: 'var(--radius-lg)', fontWeight: 600, fontSize: '0.9375rem', color: 'white', background: loading ? 'hsl(var(--text-muted))' : 'linear-gradient(135deg, #14b8a6, #0891b2)', border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />Simulating Recruiter Review...</> : <><Brain size={16} />Simulate Recruiter Review</>}
        </button>
      </motion.div>

      {result && (() => {
        const rec = RECS[result.hiringRecommendation]
        return (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 2rem', borderRadius: 'var(--radius-full)', background: `${rec.color}18`, border: `2px solid ${rec.color}40`, marginBottom: '1.25rem' }}>
                <rec.icon size={20} color={rec.color} />
                <span style={{ fontWeight: 700, fontSize: '1.125rem', color: rec.color }}>Hiring Recommendation: {rec.label}</span>
              </div>
              <div className="font-display" style={{ fontSize: '3.5rem', fontWeight: 900, lineHeight: 1, color: rec.color, marginBottom: '0.5rem' }}>{result.firstImpressionScore}/100</div>
              <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-muted))' }}>First Impression Score</p>
              <p style={{ marginTop: '1.25rem', fontSize: '0.9375rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.7, fontStyle: 'italic', maxWidth: '600px', margin: '1.25rem auto 0' }}>"{result.thirtySecondSummary}"</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 600, color: '#10b981', marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ThumbsUp size={16} />Green Flags</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {result.greenFlags.map((f, i) => <li key={i} style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))', display: 'flex', gap: '0.5rem' }}><span style={{ color: '#10b981' }}>✓</span>{f}</li>)}
                </ul>
              </div>
              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 600, color: '#ef4444', marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ThumbsDown size={16} />Red Flags</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {result.redFlags.map((f, i) => <li key={i} style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))', display: 'flex', gap: '0.5rem' }}><span style={{ color: '#ef4444' }}>✗</span>{f}</li>)}
                </ul>
              </div>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))', marginBottom: '0.875rem' }}>Competitiveness Assessment</h3>
              <p style={{ fontSize: '0.9375rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.7 }}>{result.competitiveness}</p>
            </div>
          </motion.div>
        )
      })()}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
