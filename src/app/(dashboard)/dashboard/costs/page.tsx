// src/app/(dashboard)/dashboard/costs/page.tsx
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'AI Costs' }
export default function CostsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' }}>
      <h2 style={{ fontWeight: 700, fontSize: '1.5rem', color: 'hsl(var(--text-primary))' }}>AI Cost Dashboard</h2>
      <p style={{ color: 'hsl(var(--text-muted))' }}>Track your Gemini API usage, token consumption, and estimated costs by feature.</p>
    </div>
  )
}
