'use client'

// src/shared/components/command-palette/CommandPalette.tsx
// ⌘K command palette using cmdk library.

import { Command } from 'cmdk'
import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useCommandPaletteStore } from '@/store/command-palette.store'
import {
  LayoutDashboard, FileText, Target, Mail, MessageSquare,
  Users, BarChart3, MessageCircle, BookOpen, FlaskConical,
  Settings, LogOut, Sun, Moon, Search,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { useClerk } from '@clerk/nextjs'

interface CommandItem {
  id: string
  label: string
  description?: string
  icon: React.ElementType
  action: () => void
  group: string
}

export function CommandPalette() {
  const { isOpen, close } = useCommandPaletteStore()
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const { signOut } = useClerk()

  // ⌘K shortcut
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        useCommandPaletteStore.getState().toggle()
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const navigate = useCallback(
    (path: string) => {
      router.push(path)
      close()
    },
    [router, close],
  )

  const COMMANDS: CommandItem[] = [
    { id: 'overview', label: 'Go to Overview', icon: LayoutDashboard, action: () => navigate('/dashboard'), group: 'Navigation' },
    { id: 'resume', label: 'Go to Resume', icon: FileText, action: () => navigate('/dashboard/resume'), group: 'Navigation' },
    { id: 'ats', label: 'ATS Checker', icon: Target, action: () => navigate('/dashboard/ats'), group: 'Navigation' },
    { id: 'cover-letter', label: 'Cover Letter', icon: Mail, action: () => navigate('/dashboard/cover-letter'), group: 'Navigation' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, action: () => navigate('/dashboard/interview'), group: 'Navigation' },
    { id: 'recruiter', label: 'Recruiter View', icon: Users, action: () => navigate('/dashboard/recruiter'), group: 'Navigation' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, action: () => navigate('/dashboard/analytics'), group: 'Navigation' },
    { id: 'chat', label: 'AI Chat', icon: MessageCircle, action: () => navigate('/dashboard/chat'), group: 'Navigation' },
    { id: 'jd-library', label: 'JD Library', icon: BookOpen, action: () => navigate('/dashboard/jd-library'), group: 'Navigation' },
    { id: 'playground', label: 'AI Playground', icon: FlaskConical, action: () => navigate('/dashboard/playground'), group: 'Navigation' },
    { id: 'settings', label: 'Settings', icon: Settings, action: () => navigate('/dashboard/settings'), group: 'Navigation' },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => { setTheme(theme === 'dark' ? 'light' : 'dark'); close() },
      group: 'Preferences',
    },
    {
      id: 'sign-out',
      label: 'Sign Out',
      icon: LogOut,
      action: () => signOut(() => router.push('/')),
      group: 'Account',
    },
  ]

  const groupedCommands = COMMANDS.reduce<Record<string, CommandItem[]>>(
    (acc, cmd) => {
      if (!acc[cmd.group]) acc[cmd.group] = []
      acc[cmd.group]!.push(cmd)
      return acc
    },
    {},
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'hsl(var(--bg-overlay) / 0.7)',
              backdropFilter: 'blur(4px)',
              zIndex: 'var(--z-command)' as string,
            }}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: 'fixed',
              top: '20%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'min(600px, 90vw)',
              zIndex: 'var(--z-command)' as string,
            }}
          >
            <Command
              label="Command Palette"
              style={{
                background: 'hsl(var(--bg-card))',
                border: '1px solid hsl(var(--border-default))',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-xl)',
              }}
            >
              {/* Search input */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0 1.25rem',
                  borderBottom: '1px solid hsl(var(--border-default))',
                }}
              >
                <Search size={16} color="hsl(var(--text-muted))" />
                <Command.Input
                  placeholder="Search commands..."
                  style={{
                    flex: 1,
                    height: '52px',
                    background: 'none',
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.9375rem',
                    color: 'hsl(var(--text-primary))',
                    fontFamily: 'inherit',
                  }}
                />
                <kbd
                  onClick={close}
                  style={{
                    padding: '2px 6px',
                    borderRadius: '4px',
                    border: '1px solid hsl(var(--border-default))',
                    fontSize: '0.6875rem',
                    color: 'hsl(var(--text-muted))',
                    cursor: 'pointer',
                    background: 'hsl(var(--bg-muted))',
                  }}
                >
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <Command.List
                style={{
                  maxHeight: '400px',
                  overflow: 'auto',
                  padding: '0.5rem',
                }}
              >
                <Command.Empty
                  style={{
                    padding: '2rem',
                    textAlign: 'center',
                    fontSize: '0.875rem',
                    color: 'hsl(var(--text-muted))',
                  }}
                >
                  No results found
                </Command.Empty>

                {Object.entries(groupedCommands).map(([group, items]) => (
                  <Command.Group
                    key={group}
                    heading={group}
                    style={{
                      padding: '0',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'hsl(var(--text-muted))',
                        padding: '0.625rem 0.75rem 0.375rem',
                      }}
                    >
                      {group}
                    </div>
                    {items.map((cmd) => (
                      <Command.Item
                        key={cmd.id}
                        value={cmd.label}
                        onSelect={cmd.action}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.625rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          color: 'hsl(var(--text-primary))',
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = 'hsl(var(--bg-muted))')
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = 'transparent')
                        }
                      >
                        <cmd.icon
                          size={16}
                          style={{ color: 'hsl(var(--text-secondary))' }}
                        />
                        {cmd.label}
                      </Command.Item>
                    ))}
                  </Command.Group>
                ))}
              </Command.List>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
