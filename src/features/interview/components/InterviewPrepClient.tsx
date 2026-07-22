'use client'

// src/features/interview/components/InterviewPrepClient.tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { MessageSquare, Loader2, ChevronDown, ChevronUp, Brain, Star } from 'lucide-react'

interface Question {
  id: number
  category: string
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  question: string
  expectedAnswer: string
  tips: string[]
  followUps: string[]
}

const CATEGORY_COLORS: Record<string, string> = {
  BEHAVIORAL: '#6366f1',
  TECHNICAL: '#10b981',
  SYSTEM_DESIGN: '#f59e0b',
  CODING: '#ec4899',
  HR: '#14b8a6',
  COMPANY_SPECIFIC: '#8b5cf6',
}

const DIFFICULTY_COLORS = {
  EASY: { bg: '#10b98118', text: '#10b981' },
  MEDIUM: { bg: '#f59e0b18', text: '#f59e0b' },
  HARD: { bg: '#ef444418', text: '#ef4444' },
}

function QuestionCard({ q, index }: { q: Question; index: number }) {
  const [open, setOpen] = useState(false)
  const catColor = CATEGORY_COLORS[q.category] ?? '#6366f1'
  const diffColors = DIFFICULTY_COLORS[q.difficulty]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="card"
      style={{ overflow: 'hidden' }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <div
          style={{
            flexShrink: 0,
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-md)',
            background: `${catColor}18`,
            border: `1px solid ${catColor}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: catColor,
          }}
        >
          {index + 1}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.375rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: catColor, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {q.category.replace('_', ' ')}
            </span>
            <span style={{
              padding: '0.1rem 0.5rem',
              borderRadius: 'var(--radius-sm)',
              background: diffColors.bg,
              fontSize: '0.6875rem',
              fontWeight: 700,
              color: diffColors.text,
            }}>
              {q.difficulty}
            </span>
          </div>
          <p style={{ fontWeight: 500, fontSize: '0.9375rem', color: 'hsl(var(--text-primary))', lineHeight: 1.5 }}>
            {q.question}
          </p>
        </div>

        <div style={{ flexShrink: 0, color: 'hsl(var(--text-muted))' }}>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-lg)',
                  background: 'hsl(var(--bg-subtle))',
                  border: '1px solid hsl(var(--border-default))',
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--text-muted))', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Expected Answer
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.6 }}>
                  {q.expectedAnswer}
                </p>
              </div>

              {q.tips.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--text-muted))', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Tips
                  </div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                    {q.tips.map((tip, i) => (
                      <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
                        <Star size={13} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {q.followUps.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--text-muted))', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Likely Follow-ups
                  </div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                    {q.followUps.map((fq, i) => (
                      <li key={i} style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))', paddingLeft: '1rem', borderLeft: '2px solid hsl(var(--border-default))' }}>
                        {fq}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function InterviewPrepClient() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(false)
  const [company, setCompany] = useState('')
  const [position, setPosition] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const generate = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/interview/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company, position }),
      })
      if (!res.ok) throw new Error('Generation failed')
      const data = await res.json() as { questions: Question[] }
      setQuestions(data.questions)
      toast.success(`${data.questions.length} interview questions generated!`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to generate questions')
    } finally {
      setLoading(false)
    }
  }

  const categories = [...new Set(questions.map((q) => q.category))]
  const filtered = activeCategory
    ? questions.filter((q) => q.category === activeCategory)
    : questions

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px' }}>
      {/* Header card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, #ec4899, #db2777)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MessageSquare size={20} color="white" />
          </div>
          <div>
            <h2 style={{ fontWeight: 600, fontSize: '1.125rem', color: 'hsl(var(--text-primary))' }}>AI Interview Prep</h2>
            <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>20 personalized questions based on your resume</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>Target Company</label>
            <input
              id="interview-company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Google"
              style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-default))', background: 'hsl(var(--bg-subtle))', color: 'hsl(var(--text-primary))', fontSize: '0.9375rem', outline: 'none' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>Target Role</label>
            <input
              id="interview-position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="e.g. Senior Engineer"
              style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-default))', background: 'hsl(var(--bg-subtle))', color: 'hsl(var(--text-primary))', fontSize: '0.9375rem', outline: 'none' }}
            />
          </div>
        </div>

        <button
          onClick={generate}
          disabled={loading}
          id="generate-interview-btn"
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: 'var(--radius-lg)', fontWeight: 600, fontSize: '0.9375rem', color: 'white', background: loading ? 'hsl(var(--text-muted))' : 'linear-gradient(135deg, #ec4899, #db2777)', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: loading ? 'none' : '0 0 20px #ec489940' }}
        >
          {loading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />Generating Questions...</> : <><Brain size={16} />Generate 20 Questions</>}
        </button>
      </motion.div>

      {/* Category filter */}
      {questions.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button onClick={() => setActiveCategory(null)} style={{ padding: '0.375rem 1rem', borderRadius: 'var(--radius-full)', border: `1px solid ${!activeCategory ? 'hsl(var(--brand-primary))' : 'hsl(var(--border-default))'}`, background: !activeCategory ? 'hsl(var(--brand-primary) / 0.1)' : 'transparent', fontSize: '0.8125rem', fontWeight: 500, color: !activeCategory ? 'hsl(var(--brand-primary))' : 'hsl(var(--text-secondary))', cursor: 'pointer' }}>
            All ({questions.length})
          </button>
          {categories.map((cat) => {
            const count = questions.filter((q) => q.category === cat).length
            const color = CATEGORY_COLORS[cat] ?? '#6366f1'
            const isActive = activeCategory === cat
            return (
              <button key={cat} onClick={() => setActiveCategory(isActive ? null : cat)} style={{ padding: '0.375rem 1rem', borderRadius: 'var(--radius-full)', border: `1px solid ${isActive ? color : 'hsl(var(--border-default))'}`, background: isActive ? `${color}18` : 'transparent', fontSize: '0.8125rem', fontWeight: 500, color: isActive ? color : 'hsl(var(--text-secondary))', cursor: 'pointer' }}>
                {cat.replace('_', ' ')} ({count})
              </button>
            )
          })}
        </div>
      )}

      {/* Questions */}
      {filtered.map((q, i) => (
        <QuestionCard key={q.id} q={q} index={i} />
      ))}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
