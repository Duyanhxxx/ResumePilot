// src/app/(dashboard)/dashboard/settings/page.tsx
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Settings' }
export default function SettingsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' }}>
      <h2 style={{ fontWeight: 700, fontSize: '1.5rem', color: 'hsl(var(--text-primary))' }}>Settings</h2>
      <p style={{ color: 'hsl(var(--text-muted))' }}>Manage your account, subscription, and preferences.</p>
    </div>
  )
}
