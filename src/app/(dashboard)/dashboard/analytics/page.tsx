// src/app/(dashboard)/dashboard/analytics/page.tsx
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Analytics' }
export default function AnalyticsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' }}>
      <h2 style={{ fontWeight: 700, fontSize: '1.5rem', color: 'hsl(var(--text-primary))' }}>Analytics Dashboard</h2>
      <p style={{ color: 'hsl(var(--text-muted))' }}>Upload your resume and run reviews to see score trends and improvement over time.</p>
    </div>
  )
}
