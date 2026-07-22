'use client'

// src/shared/components/layout/DashboardSidebar.tsx
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  FileText,
  Target,
  Mail,
  MessageSquare,
  Users,
  History,
  BarChart3,
  MessageCircle,
  BookOpen,
  FlaskConical,
  DollarSign,
  Settings,
  Zap,
  ChevronLeft,
} from 'lucide-react'
import { useState } from 'react'

const NAV_SECTIONS = [
  {
    label: null,
    items: [
      { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Resume',
    items: [
      { label: 'My Resume', href: '/dashboard/resume', icon: FileText },
      { label: 'ATS Checker', href: '/dashboard/ats', icon: Target },
      { label: 'History', href: '/dashboard/history', icon: History },
    ],
  },
  {
    label: 'AI Tools',
    items: [
      { label: 'Cover Letter', href: '/dashboard/cover-letter', icon: Mail },
      { label: 'Interview Prep', href: '/dashboard/interview', icon: MessageSquare },
      { label: 'Recruiter View', href: '/dashboard/recruiter', icon: Users },
      { label: 'AI Chat', href: '/dashboard/chat', icon: MessageCircle },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
      { label: 'JD Library', href: '/dashboard/jd-library', icon: BookOpen },
    ],
  },
  {
    label: 'Developer',
    items: [
      { label: 'AI Playground', href: '/dashboard/playground', icon: FlaskConical },
      { label: 'AI Costs', href: '/dashboard/costs', icon: DollarSign },
    ],
  },
  {
    label: null,
    items: [
      { label: 'Settings', href: '/dashboard/settings', icon: Settings },
    ],
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 260 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'sticky',
        top: 0,
        height: '100dvh',
        zIndex: 'var(--z-sidebar)' as string,
        background: 'hsl(var(--bg-card))',
        borderRight: '1px solid hsl(var(--border-default))',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <div
        style={{
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          padding: collapsed ? '0 1rem' : '0 1.25rem',
          borderBottom: '1px solid hsl(var(--border-default))',
          flexShrink: 0,
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            textDecoration: 'none',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              flexShrink: 0,
              width: '32px',
              height: '32px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--gradient-brand)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Zap size={17} color="white" />
          </div>
          {!collapsed && (
            <motion.span
              initial={false}
              animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -10 : 0 }}
              className="font-display"
              style={{
                fontWeight: 700,
                fontSize: '1rem',
                color: 'hsl(var(--text-primary))',
                whiteSpace: 'nowrap',
                letterSpacing: '-0.02em',
              }}
            >
              ResumePilot
            </motion.span>
          )}
        </Link>

        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            style={{
              padding: '0.25rem',
              borderRadius: 'var(--radius-sm)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'hsl(var(--text-muted))',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Collapsed expand button */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          style={{
            padding: '0.5rem',
            borderRadius: 'var(--radius-sm)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'hsl(var(--text-muted))',
            margin: '0.5rem auto',
            display: 'flex',
          }}
        >
          <ChevronLeft size={16} style={{ transform: 'rotate(180deg)' }} />
        </button>
      )}

      {/* Navigation */}
      <nav
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '0.5rem 0.75rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem',
        }}
      >
        {NAV_SECTIONS.map((section, si) => (
          <div key={si} style={{ marginBottom: '0.5rem' }}>
            {section.label && !collapsed && (
              <div
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'hsl(var(--text-muted))',
                  padding: '0.75rem 0.625rem 0.375rem',
                }}
              >
                {section.label}
              </div>
            )}
            {section.items.map((item) => {
              const isActive =
                item.href === '/dashboard'
                  ? pathname === '/dashboard'
                  : pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.625rem',
                    padding: collapsed ? '0.625rem' : '0.625rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 400,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    color: isActive
                      ? 'hsl(var(--brand-primary))'
                      : 'hsl(var(--text-secondary))',
                    background: isActive
                      ? 'hsl(var(--brand-primary) / 0.1)'
                      : 'transparent',
                    transition: 'all var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'hsl(var(--bg-muted))'
                      e.currentTarget.style.color = 'hsl(var(--text-primary))'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = 'hsl(var(--text-secondary))'
                    }
                  }}
                >
                  <item.icon size={17} style={{ flexShrink: 0 }} />
                  {!collapsed && (
                    <motion.span
                      initial={false}
                      animate={{ opacity: collapsed ? 0 : 1 }}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
    </motion.aside>
  )
}
