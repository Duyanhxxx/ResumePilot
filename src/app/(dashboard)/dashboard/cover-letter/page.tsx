// src/app/(dashboard)/dashboard/cover-letter/page.tsx
import type { Metadata } from 'next'
import { CoverLetterClient } from '@/features/cover-letter/components/CoverLetterClient'
export const metadata: Metadata = { title: 'Cover Letter' }
export default function CoverLetterPage() { return <CoverLetterClient /> }
