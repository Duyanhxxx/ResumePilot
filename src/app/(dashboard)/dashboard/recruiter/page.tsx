// src/app/(dashboard)/dashboard/recruiter/page.tsx
import type { Metadata } from 'next'
import { RecruiterViewClient } from '@/features/recruiter/components/RecruiterViewClient'
export const metadata: Metadata = { title: 'Recruiter View' }
export default function RecruiterPage() { return <RecruiterViewClient /> }
