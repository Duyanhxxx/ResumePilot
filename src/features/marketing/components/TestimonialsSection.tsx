'use client'

// src/features/marketing/components/TestimonialsSection.tsx
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Anh Nguyen',
    role: 'Frontend Engineer @ Google',
    avatar: 'AN',
    color: '#6366f1',
    rating: 5,
    text: 'ResumePilot helped me go from a 61 ATS score to 89 in one afternoon. I got a callback from Google within a week of updating my resume using the suggestions.',
  },
  {
    name: 'David Kim',
    role: 'Full Stack Dev → Senior @ Meta',
    avatar: 'DK',
    color: '#10b981',
    rating: 5,
    text: 'The recruiter simulation was eye-opening. I had no idea how many red flags my resume had. After following the priority fixes, I landed 3 interviews in 2 weeks.',
  },
  {
    name: 'Priya Sharma',
    role: 'ML Engineer @ Stripe',
    avatar: 'PS',
    color: '#ec4899',
    rating: 5,
    text: 'The ATS checker is phenomenal. I used to apply to 50 jobs with 0 responses. After optimizing with ResumePilot, my response rate jumped to 40%. Life-changing.',
  },
  {
    name: 'Carlos Mendez',
    role: 'Backend Dev @ Netflix',
    avatar: 'CM',
    color: '#f59e0b',
    rating: 5,
    text: 'The interview prep feature generated questions that were almost identical to what Netflix actually asked. I was more prepared than any previous interview.',
  },
  {
    name: 'Sophie Chen',
    role: 'DevOps → Cloud Architect',
    avatar: 'SC',
    color: '#14b8a6',
    rating: 5,
    text: 'The cover letter generator is incredible. It actually sounds like me, not a template. Three companies said my cover letter was the best they received.',
  },
  {
    name: 'James Wilson',
    role: 'Junior → Mid React Dev',
    avatar: 'JW',
    color: '#8b5cf6',
    rating: 5,
    text: 'As a junior dev, I didn\'t know what I was doing wrong. ResumePilot showed me exactly what keywords I was missing and how to quantify my achievements.',
  },
]

export function TestimonialsSection() {
  return (
    <section
      style={{
        padding: '6rem 1.5rem',
        background: 'var(--gradient-subtle)',
        borderTop: '1px solid hsl(var(--border-default))',
        borderBottom: '1px solid hsl(var(--border-default))',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 3rem)',
              fontWeight: 800,
              color: 'hsl(var(--text-primary))',
              letterSpacing: '-0.03em',
              marginBottom: '1rem',
            }}
          >
            Loved by job seekers worldwide
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ color: 'hsl(var(--text-secondary))' }}
          >
            Real results from real people
          </motion.p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card"
              style={{ padding: '1.75rem' }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: '2px', marginBottom: '1rem' }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  fontSize: '0.9375rem',
                  color: 'hsl(var(--text-primary))',
                  lineHeight: 1.7,
                  marginBottom: '1.25rem',
                  fontStyle: 'italic',
                }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: `${t.color}20`,
                    border: `2px solid ${t.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: t.color,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      color: 'hsl(var(--text-primary))',
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.8125rem',
                      color: 'hsl(var(--text-muted))',
                    }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
