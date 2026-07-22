'use client'

// src/features/marketing/components/FAQSection.tsx
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const FAQS = [
  {
    q: 'What file formats do you support?',
    a: 'Currently we support PDF files up to 10MB. PDF is the industry standard for resumes and gives the best parsing accuracy.',
  },
  {
    q: 'How does the AI analysis work?',
    a: 'We use Google\'s Gemini 2.5 Pro model to analyze your resume. It evaluates your content across 8 dimensions and returns structured feedback with specific, actionable suggestions.',
  },
  {
    q: 'Is my resume data private?',
    a: 'Yes. Your resume data is encrypted and associated only with your account. We never share your data with third parties. You can delete your data at any time.',
  },
  {
    q: 'What is an ATS and why does it matter?',
    a: 'ATS (Applicant Tracking System) is software used by companies to filter resumes before a human sees them. Over 98% of Fortune 500 companies use ATS. Our tool ensures your resume passes these filters.',
  },
  {
    q: 'How accurate is the resume parsing?',
    a: 'Our AI parsing achieves very high accuracy with standard PDF resumes. Complex layouts or image-based PDFs may have reduced accuracy. We always show you the extracted text so you can verify.',
  },
  {
    q: 'Can I use ResumePilot for multiple jobs?',
    a: 'Absolutely. You can run ATS checks against different job descriptions and generate unique cover letters for each application. Our JD Library lets you save job descriptions for reuse.',
  },
  {
    q: 'Do you offer a free trial for Pro?',
    a: 'Yes! You can start with our Free plan immediately — no credit card required. Pro gives you unlimited access to all AI features.',
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes, cancel anytime from your settings page. You keep Pro access until the end of your billing period.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      style={{
        borderBottom: '1px solid hsl(var(--border-default))',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '1rem',
        }}
      >
        <span
          style={{
            fontWeight: 500,
            fontSize: '0.9375rem',
            color: 'hsl(var(--text-primary))',
          }}
        >
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ flexShrink: 0 }}
        >
          <ChevronDown size={18} color="hsl(var(--text-muted))" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden' }}
          >
            <p
              style={{
                paddingBottom: '1.25rem',
                fontSize: '0.9375rem',
                color: 'hsl(var(--text-secondary))',
                lineHeight: 1.7,
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQSection() {
  return (
    <section
      id="faq"
      style={{ padding: '6rem 1.5rem', maxWidth: '720px', margin: '0 auto' }}
    >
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
          Frequently Asked Questions
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        {FAQS.map((faq) => (
          <FAQItem key={faq.q} q={faq.q} a={faq.a} />
        ))}
      </motion.div>
    </section>
  )
}
