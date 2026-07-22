// src/app/(dashboard)/dashboard/history/page.tsx
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'History' }
export default function HistoryPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' }}>
      <h2 style={{ fontWeight: 700, fontSize: '1.5rem', color: 'hsl(var(--text-primary))' }}>Resume History</h2>
      <p style={{ color: 'hsl(var(--text-muted))' }}>All your resume versions and review history will appear here.</p>
    </div>
  )
}
