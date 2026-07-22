// src/app/(dashboard)/dashboard/playground/page.tsx
import type { Metadata } from 'next'
import { PlaygroundClient } from '@/features/playground/components/PlaygroundClient'
export const metadata: Metadata = { title: 'AI Playground' }
export default function PlaygroundPage() { return <PlaygroundClient /> }
