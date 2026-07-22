// src/features/marketing/components/MarketingFooter.tsx
import Link from 'next/link'
import { Zap, Github, Twitter, Linkedin } from 'lucide-react'

const FOOTER_LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'FAQ', href: '#faq' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
}

export function MarketingFooter() {
  return (
    <footer
      style={{
        borderTop: '1px solid hsl(var(--border-default))',
        padding: '3rem 1.5rem',
        background: 'hsl(var(--bg-subtle))',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr repeat(2, auto)',
          gap: '3rem',
          flexWrap: 'wrap',
        }}
      >
        {/* Brand */}
        <div>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '0.75rem' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--gradient-brand)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Zap size={15} color="white" />
            </div>
            <span className="font-display" style={{ fontWeight: 700, fontSize: '1rem', color: 'hsl(var(--text-primary))' }}>
              ResumePilot
            </span>
          </Link>
          <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-muted))', lineHeight: 1.6, maxWidth: '240px', marginBottom: '1.25rem' }}>
            Your AI career assistant. Land your dream job with Gemini-powered resume optimization.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[Github, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-md)',
                  background: 'hsl(var(--bg-card))',
                  border: '1px solid hsl(var(--border-default))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'hsl(var(--text-muted))',
                  textDecoration: 'none',
                  transition: 'color var(--transition-fast)',
                }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <div key={group}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: 'hsl(var(--text-muted))',
                marginBottom: '1rem',
                textTransform: 'uppercase',
              }}
            >
              {group}
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    style={{
                      fontSize: '0.875rem',
                      color: 'hsl(var(--text-secondary))',
                      textDecoration: 'none',
                      transition: 'color var(--transition-fast)',
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        style={{
          maxWidth: '1200px',
          margin: '2rem auto 0',
          paddingTop: '2rem',
          borderTop: '1px solid hsl(var(--border-default))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>
          © {new Date().getFullYear()} ResumePilot AI. All rights reserved.
        </p>
        <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>
          Powered by{' '}
          <span className="gradient-text" style={{ fontWeight: 600 }}>
            Gemini 2.5 Pro
          </span>
        </p>
      </div>
    </footer>
  )
}
