// src/app/(dashboard)/dashboard/jd-library/page.tsx
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'JD Library' }
export default function JDLibraryPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' }}>
      <h2 style={{ fontWeight: 700, fontSize: '1.5rem', color: 'hsl(var(--text-primary))' }}>JD Library</h2>
      <p style={{ color: 'hsl(var(--text-muted))' }}>Save job descriptions and track your applications. Coming soon!</p>
    </div>
  )
}
