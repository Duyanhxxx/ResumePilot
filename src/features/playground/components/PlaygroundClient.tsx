'use client'
// src/features/playground/components/PlaygroundClient.tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { FlaskConical, Loader2, Play, Copy } from 'lucide-react'

export function PlaygroundClient() {
  const [systemPrompt, setSystemPrompt] = useState('You are a helpful career assistant.')
  const [userPrompt, setUserPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [temperature, setTemperature] = useState(0.7)

  const run = async () => {
    if (!userPrompt.trim()) return
    setLoading(true)
    setResponse('')

    try {
      const res = await fetch('/api/playground/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemPrompt, userPrompt, temperature }),
      })
      if (!res.ok) throw new Error('Run failed')
      const reader = res.body?.getReader()
      if (!reader) throw new Error('No stream')
      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        setResponse((prev) => prev + decoder.decode(value, { stream: true }))
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Run failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px' }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <FlaskConical size={20} color="white" />
        </div>
        <div>
          <h2 style={{ fontWeight: 600, fontSize: '1.125rem', color: 'hsl(var(--text-primary))' }}>AI Prompt Playground</h2>
          <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>Test Gemini prompts with live streaming output</p>
        </div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1.25rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>System Prompt</label>
            <textarea value={systemPrompt} onChange={(e) => setSystemPrompt(e.target.value)} rows={4} style={{ width: '100%', background: 'hsl(var(--bg-subtle))', border: '1px solid hsl(var(--border-default))', borderRadius: 'var(--radius-md)', padding: '0.75rem', fontSize: '0.875rem', color: 'hsl(var(--text-primary))', fontFamily: 'JetBrains Mono, monospace', resize: 'vertical', outline: 'none', lineHeight: 1.5 }} />
          </div>

          <div className="card" style={{ padding: '1.25rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>User Prompt</label>
            <textarea id="playground-user-prompt" value={userPrompt} onChange={(e) => setUserPrompt(e.target.value)} rows={6} placeholder="Enter your prompt..." style={{ width: '100%', background: 'hsl(var(--bg-subtle))', border: '1px solid hsl(var(--border-default))', borderRadius: 'var(--radius-md)', padding: '0.75rem', fontSize: '0.875rem', color: 'hsl(var(--text-primary))', fontFamily: 'JetBrains Mono, monospace', resize: 'vertical', outline: 'none', lineHeight: 1.5 }} />
          </div>

          <div className="card" style={{ padding: '1.25rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>Temperature: {temperature}</label>
            <input type="range" min={0} max={1} step={0.1} value={temperature} onChange={(e) => setTemperature(parseFloat(e.target.value))} style={{ width: '100%', accentColor: 'hsl(var(--brand-primary))' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'hsl(var(--text-muted))', marginTop: '0.25rem' }}>
              <span>Precise</span><span>Creative</span>
            </div>
          </div>

          <button onClick={run} disabled={loading || !userPrompt.trim()} id="playground-run-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: 'var(--radius-lg)', fontWeight: 600, fontSize: '0.9375rem', color: 'white', background: loading ? 'hsl(var(--text-muted))' : 'linear-gradient(135deg, #8b5cf6, #7c3aed)', border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />Running...</> : <><Play size={16} />Run Prompt</>}
          </button>
        </div>

        <div className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'hsl(var(--text-muted))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Output</label>
            {response && (
              <button onClick={() => { void navigator.clipboard.writeText(response); toast.success('Copied!') }} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '0.375rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--border-default))', background: 'transparent', fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', cursor: 'pointer' }}>
                <Copy size={12} />Copy
              </button>
            )}
          </div>
          <pre style={{ flex: 1, whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontSize: '0.875rem', lineHeight: 1.6, color: 'hsl(var(--text-primary))', fontFamily: 'JetBrains Mono, monospace', minHeight: '300px', background: 'hsl(var(--bg-subtle))', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-default))', overflow: 'auto' }}>
            {response || <span style={{ color: 'hsl(var(--text-muted))' }}>Output will appear here...</span>}
            {loading && <span style={{ display: 'inline-block', width: '2px', height: '1em', background: '#8b5cf6', marginLeft: '2px', animation: 'blink 0.8s infinite' }} />}
          </pre>
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } @keyframes blink { 0%,100%{opacity:1}50%{opacity:0} }`}</style>
    </div>
  )
}
