'use client'

// src/features/chat/components/AIChatClient.tsx
// Full streaming chat interface with resume context awareness.

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const SUGGESTED_PROMPTS = [
  "How can I improve my resume summary?",
  "What skills should I add for a Senior React role?",
  "Rewrite my experience bullet points to be more impactful",
  "What backend projects can I build to boost my resume?",
  "How do I negotiate a higher salary?",
]

export function AIChatClient() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: "Hi! I'm **ResumePilot AI**, your career assistant. I can help you optimize your resume, suggest skills, improve your interview answers, and more.\n\nWhat would you like to work on today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [sessionId] = useState(() => crypto.randomUUID())
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || streaming) return

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setStreaming(true)

    // Add placeholder assistant message
    const assistantId = crypto.randomUUID()
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: 'assistant', content: '', timestamp: new Date() },
    ])

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.content,
          sessionId,
          history: messages.slice(-10).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      if (!res.ok || !res.body) throw new Error('Chat failed')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        accumulated += chunk

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: accumulated } : m,
          ),
        )
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: "I'm sorry, I encountered an error. Please try again." }
            : m,
        ),
      )
    } finally {
      setStreaming(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void sendMessage()
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 64px - 4rem)',
        maxWidth: '800px',
        margin: '0 auto',
      }}
    >
      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflow: 'auto',
          paddingBottom: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'flex',
                gap: '0.875rem',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              {msg.role === 'assistant' && (
                <div
                  style={{
                    flexShrink: 0,
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--gradient-brand)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-glow)',
                  }}
                >
                  <Bot size={18} color="white" />
                </div>
              )}

              <div
                style={{
                  maxWidth: '75%',
                  padding: '0.875rem 1.125rem',
                  borderRadius:
                    msg.role === 'user'
                      ? 'var(--radius-xl) var(--radius-xl) var(--radius-sm) var(--radius-xl)'
                      : 'var(--radius-xl) var(--radius-xl) var(--radius-xl) var(--radius-sm)',
                  background:
                    msg.role === 'user'
                      ? 'var(--gradient-brand)'
                      : 'hsl(var(--bg-card))',
                  border:
                    msg.role === 'user'
                      ? 'none'
                      : '1px solid hsl(var(--border-default))',
                  fontSize: '0.9375rem',
                  lineHeight: 1.7,
                  color:
                    msg.role === 'user' ? 'white' : 'hsl(var(--text-primary))',
                }}
              >
                {msg.content ? (
                  <div className="markdown-content">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '4px 0' }}>
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.2 }}
                        style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'hsl(var(--text-muted))' }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div
                  style={{
                    flexShrink: 0,
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'hsl(var(--bg-muted))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid hsl(var(--border-default))',
                  }}
                >
                  <User size={18} color="hsl(var(--text-secondary))" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Suggested prompts */}
      {messages.length <= 1 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '1rem',
          }}
        >
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => { setInput(prompt); inputRef.current?.focus() }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
                padding: '0.4rem 0.875rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid hsl(var(--border-default))',
                background: 'hsl(var(--bg-card))',
                fontSize: '0.8125rem',
                color: 'hsl(var(--text-secondary))',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              <Sparkles size={12} color="hsl(var(--brand-primary))" />
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div
        className="card"
        style={{
          padding: '0.875rem',
          display: 'flex',
          alignItems: 'flex-end',
          gap: '0.75rem',
        }}
      >
        <textarea
          ref={inputRef}
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything about your career..."
          rows={1}
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            outline: 'none',
            fontSize: '0.9375rem',
            color: 'hsl(var(--text-primary))',
            fontFamily: 'inherit',
            lineHeight: 1.5,
            resize: 'none',
            maxHeight: '120px',
            overflow: 'auto',
          }}
          onInput={(e) => {
            const el = e.currentTarget
            el.style.height = 'auto'
            el.style.height = `${el.scrollHeight}px`
          }}
        />
        <button
          onClick={() => void sendMessage()}
          disabled={!input.trim() || streaming}
          id="chat-send-btn"
          style={{
            flexShrink: 0,
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            background:
              input.trim() && !streaming
                ? 'var(--gradient-brand)'
                : 'hsl(var(--bg-muted))',
            border: 'none',
            cursor: input.trim() && !streaming ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow:
              input.trim() && !streaming ? 'var(--shadow-glow)' : 'none',
            transition: 'all var(--transition-fast)',
          }}
        >
          {streaming ? (
            <Loader2 size={18} color="white" style={{ animation: 'spin 1s linear infinite' }} />
          ) : (
            <Send size={18} color="white" />
          )}
        </button>
      </div>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .markdown-content p { margin: 0 0 0.5rem; }
        .markdown-content p:last-child { margin: 0; }
        .markdown-content ul, .markdown-content ol { padding-left: 1.25rem; margin: 0.5rem 0; }
        .markdown-content li { margin-bottom: 0.25rem; }
        .markdown-content strong { font-weight: 700; }
        .markdown-content code { font-family: 'JetBrains Mono', monospace; font-size: 0.875em; background: hsl(var(--bg-muted)); padding: 0.1em 0.35em; border-radius: 3px; }
      `}</style>
    </div>
  )
}
