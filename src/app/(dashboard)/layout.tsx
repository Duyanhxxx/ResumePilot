// src/app/(dashboard)/layout.tsx
// Protected dashboard layout — sidebar + main content.

import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { DashboardSidebar } from '@/shared/components/layout/DashboardSidebar'
import { DashboardHeader } from '@/shared/components/layout/DashboardHeader'
import { CommandPalette } from '@/shared/components/command-palette/CommandPalette'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100dvh',
        background: 'hsl(var(--bg-base))',
      }}
    >
      <DashboardSidebar />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
      >
        <DashboardHeader />
        <main
          style={{
            flex: 1,
            padding: '2rem',
            width: '100%',
            maxWidth: '100%',
          }}
        >
          {children}
        </main>
      </div>

      <CommandPalette />
    </div>
  )
}
