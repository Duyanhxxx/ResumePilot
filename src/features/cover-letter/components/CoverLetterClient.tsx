'use client'

// src/features/cover-letter/components/CoverLetterClient.tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CoverLetterInputSchema, type CoverLetterInput } from '../schemas/cover-letter.schema'
import { Mail, Loader2, Copy, Download, Sparkles, CheckCircle2 } from 'lucide-react'

const TONES = [
  { value: 'PROFESSIONAL', label: 'Professional', desc: 'Clear and confident' },
  { value: 'FRIENDLY', label: 'Friendly', desc: 'Warm and approachable' },
  { value: 'FORMAL', label: 'Formal', desc: 'Traditional and structured' },
  { value: 'ENTHUSIASTIC', label: 'Enthusiastic', desc: 'Energetic and passionate' },
] as const

export function CoverLetterClient() {
  const [content, setContent] = useState('')
  const [generating, setGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<CoverLetterInput>({
    resolver: zodResolver(CoverLetterInputSchema),
    defaultValues: { tone: 'PROFESSIONAL', resumeVersionId: 'current' },
  })

  const selectedTone = watch('tone')

  const onSubmit = async (data: CoverLetterInput) => {
    setGenerating(true)
    setContent('')

    try {
      const res = await fetch('/api/cover-letter/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error('Generation failed')

      // Stream the response
      const reader = res.body?.getReader()
      if (!reader) throw new Error('No stream')

      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        setContent((prev) => prev + chunk)
      }

      toast.success('Cover letter generated!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Generation failed')
    } finally {
      setGenerating(false)
    }
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '1.5rem', maxWidth: '1100px' }}>
      {/* Form */}
      <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="card" style={{ padding: '1.75rem', height: 'fit-content' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, #f59e0b, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Mail size={20} color="white" />
          </div>
          <h2 style={{ fontWeight: 600, fontSize: '1.125rem', color: 'hsl(var(--text-primary))' }}>Generate Cover Letter</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="hidden" {...register('resumeVersionId')} value="current" />

          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>Company *</label>
            <input {...register('company')} id="cl-company" placeholder="e.g. Google" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: 'var(--radius-md)', border: `1px solid ${errors.company ? '#ef4444' : 'hsl(var(--border-default))'}`, background: 'hsl(var(--bg-subtle))', color: 'hsl(var(--text-primary))', fontSize: '0.9375rem', outline: 'none' }} />
            {errors.company && <p style={{ fontSize: '0.8125rem', color: '#ef4444', marginTop: '0.25rem' }}>{errors.company.message}</p>}
          </div>

          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>Position *</label>
            <input {...register('position')} id="cl-position" placeholder="e.g. Senior Frontend Engineer" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: 'var(--radius-md)', border: `1px solid ${errors.position ? '#ef4444' : 'hsl(var(--border-default))'}`, background: 'hsl(var(--bg-subtle))', color: 'hsl(var(--text-primary))', fontSize: '0.9375rem', outline: 'none' }} />
          </div>

          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.5rem' }}>Tone</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {TONES.map((tone) => (
                <label
                  key={tone.value}
                  style={{
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${selectedTone === tone.value ? 'hsl(var(--brand-primary))' : 'hsl(var(--border-default))'}`,
                    background: selectedTone === tone.value ? 'hsl(var(--brand-primary) / 0.08)' : 'transparent',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <input type="radio" {...register('tone')} value={tone.value} style={{ display: 'none' }} />
                  <div style={{ fontWeight: 600, fontSize: '0.8125rem', color: selectedTone === tone.value ? 'hsl(var(--brand-primary))' : 'hsl(var(--text-primary))' }}>{tone.label}</div>
                  <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{tone.desc}</div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', display: 'block', marginBottom: '0.375rem' }}>Job Description (optional)</label>
            <textarea {...register('jobDescription')} id="cl-jd" placeholder="Paste job description for a more personalized letter..." rows={5} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-default))', background: 'hsl(var(--bg-subtle))', color: 'hsl(var(--text-primary))', fontSize: '0.875rem', resize: 'vertical', fontFamily: 'inherit', outline: 'none' }} />
          </div>

          <button
            type="submit"
            disabled={generating}
            id="generate-cl-btn"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: 'var(--radius-lg)', fontWeight: 600, fontSize: '0.9375rem', color: 'white', background: generating ? 'hsl(var(--text-muted))' : 'linear-gradient(135deg, #f59e0b, #d97706)', border: 'none', cursor: generating ? 'not-allowed' : 'pointer', boxShadow: generating ? 'none' : '0 0 20px #f59e0b40' }}
          >
            {generating ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />Generating...</> : <><Sparkles size={16} />Generate Cover Letter</>}
          </button>
        </form>
      </motion.div>

      {/* Output */}
      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'hsl(var(--text-primary))' }}>
            {content ? 'Your Cover Letter' : 'Preview'}
          </h3>
          {content && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={copyToClipboard}
                style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '0.5rem 0.875rem', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-default))', background: 'transparent', fontSize: '0.8125rem', fontWeight: 500, color: 'hsl(var(--text-secondary))', cursor: 'pointer' }}
              >
                {copied ? <CheckCircle2 size={14} color="#10b981" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          )}
        </div>

        {content ? (
          <div
            style={{
              padding: '1.5rem',
              borderRadius: 'var(--radius-lg)',
              background: 'hsl(var(--bg-subtle))',
              border: '1px solid hsl(var(--border-default))',
              fontSize: '0.9375rem',
              lineHeight: 1.8,
              color: 'hsl(var(--text-primary))',
              whiteSpace: 'pre-wrap',
              minHeight: '400px',
              fontFamily: 'Georgia, serif',
            }}
          >
            {content}
            {generating && (
              <span style={{ display: 'inline-block', width: '2px', height: '1em', background: 'hsl(var(--brand-primary))', marginLeft: '2px', animation: 'blink 0.8s infinite' }} />
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', color: 'hsl(var(--text-muted))', textAlign: 'center', gap: '1rem' }}>
            <Mail size={48} style={{ opacity: 0.3 }} />
            <div>
              <p style={{ fontWeight: 500, color: 'hsl(var(--text-secondary))' }}>Your cover letter will appear here</p>
              <p style={{ fontSize: '0.875rem', marginTop: '0.375rem' }}>Fill in the form and click Generate</p>
            </div>
          </div>
        )}
      </motion.div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`}</style>
    </div>
  )
}
