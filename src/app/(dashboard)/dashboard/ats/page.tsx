// src/app/(dashboard)/dashboard/ats/page.tsx
import type { Metadata } from 'next'
import { ATSCheckerClient } from '@/features/ats/components/ATSCheckerClient'

export const metadata: Metadata = { title: 'ATS Checker' }

export default function ATSPage() {
  return <ATSCheckerClient />
}
