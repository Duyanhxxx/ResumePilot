// src/app/(dashboard)/dashboard/interview/page.tsx
import type { Metadata } from 'next'
import { InterviewPrepClient } from '@/features/interview/components/InterviewPrepClient'
export const metadata: Metadata = { title: 'Interview Prep' }
export default function InterviewPage() { return <InterviewPrepClient /> }
