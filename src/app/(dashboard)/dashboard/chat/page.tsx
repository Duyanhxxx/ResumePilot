// src/app/(dashboard)/dashboard/chat/page.tsx
import type { Metadata } from 'next'
import { AIChatClient } from '@/features/chat/components/AIChatClient'

export const metadata: Metadata = { title: 'AI Chat' }
export default function ChatPage() {
  return <AIChatClient />
}
