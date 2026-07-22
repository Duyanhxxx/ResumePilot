'use client'

// src/shared/components/layout/DashboardHeader.tsx
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { Search, Bell, Sun, Moon, Command } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useCommandPaletteStore } from '@/store/command-palette.store'

const ROUTE_TITLES: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/resume': 'My Resume',
  '/dashboard/ats': 'ATS Checker',
  '/dashboard/cover-letter': 'Cover Letter',
  '/dashboard/interview': 'Interview Prep',
  '/dashboard/recruiter': 'Recruiter View',
  '/dashboard/history': 'History',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/chat': 'AI Chat',
  '/dashboard/jd-library': 'JD Library',
  '/dashboard/playground': 'AI Playground',
  '/dashboard/costs': 'AI Costs',
  '/dashboard/settings': 'Settings',
}

export function DashboardHeader() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const { open: openPalette } = useCommandPaletteStore()

  const title = ROUTE_TITLES[pathname] ?? 'Dashboard'

  return (
    <header
      style={{
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        borderBottom: '1px solid hsl(var(--border-default))',
        background: 'hsl(var(--bg-card) / 0.8)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 'var(--z-header)' as string,
      }}
    >
      {/* Page title */}
      <h1
        className="font-display"
        style={{
          fontWeight: 600,
          fontSize: '1.125rem',
          color: 'hsl(var(--text-primary))',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h1>

      {/* Right actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {/* Search / Command Palette trigger */}
        <button
          onClick={openPalette}
          id="command-palette-trigger"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 0.875rem',
            borderRadius: 'var(--radius-md)',
            background: 'hsl(var(--bg-muted))',
            border: '1px solid hsl(var(--border-default))',
            cursor: 'pointer',
            fontSize: '0.8125rem',
            color: 'hsl(var(--text-muted))',
            transition: 'border-color var(--transition-fast)',
          }}
        >
          <Search size={14} />
          <span className="hidden sm:inline">Search...</span>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2px',
              padding: '1px 4px',
              borderRadius: '4px',
              background: 'hsl(var(--bg-card))',
              border: '1px solid hsl(var(--border-default))',
              fontSize: '0.6875rem',
              fontWeight: 500,
            }}
          >
            <Command size={9} />K
          </div>
        </button>

        {/* Notifications */}
        <button
          id="notifications-bell"
          style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: '1px solid hsl(var(--border-default))',
            cursor: 'pointer',
            color: 'hsl(var(--text-secondary))',
            position: 'relative',
          }}
        >
          <Bell size={16} />
          <span
            style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'hsl(var(--brand-primary))',
            }}
          />
        </button>

        {/* Theme toggle */}
        <button
          id="theme-toggle"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: '1px solid hsl(var(--border-default))',
            cursor: 'pointer',
            color: 'hsl(var(--text-secondary))',
          }}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* User avatar */}
        <UserButton
          afterSignOutUrl="/"
          appearance={{
            elements: {
              avatarBox: { width: '36px', height: '36px' },
            },
          }}
        />
      </div>
    </header>
  )
}
