// src/app/api/chat/route.ts
// Streaming chat endpoint using Gemini.

import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { getGeminiClient } from '@/lib/ai/clients/gemini.client'
import { chatPrompt } from '@/features/chat/prompts/chat.prompt'
import { getRateLimiter } from '@/lib/rate-limit'
import { logger } from '@/lib/logger'
import { z } from 'zod'

const ChatRequestSchema = z.object({
  message: z.string().min(1).max(4000),
  sessionId: z.string(),
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).max(20).optional(),
})

export const maxDuration = 60

export async function POST(req: Request) {
  try {
    const { userId: clerkId } = await auth()
    if (!clerkId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = await prisma.user.findUnique({
      where: { clerkId },
      include: {
        subscription: true,
        resumes: {
          include: { versions: { orderBy: { versionNumber: 'desc' }, take: 1 } },
          take: 1,
        },
      },
    })
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    // Rate limit
    const limiter = getRateLimiter()
    const limitResult = await limiter.check(`chat:${user.id}`, user.subscription?.plan ?? 'FREE')
    if (!limitResult.success) {
      return NextResponse.json({ error: 'Daily AI limit reached' }, { status: 429 })
    }

    const body = await req.json() as unknown
    const parsed = ChatRequestSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const { message, sessionId, history = [] } = parsed.data

    // Get resume context
    const resumeText = user.resumes[0]?.versions[0]?.rawText ?? undefined
    const systemInstruction = chatPrompt.buildSystem(resumeText)

    // Build conversation prompt with history
    const conversationParts = [
      ...history.map((h) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.content}`),
      `User: ${message}`,
      'Assistant:',
    ].join('\n\n')

    // Stream response
    const gemini = getGeminiClient()
    const stream = gemini.generateStream(conversationParts, {
      systemInstruction,
    })

    // Save user message to DB (async, don't await)
    void prisma.chatMessage.create({
      data: {
        userId: user.id,
        sessionId,
        role: 'USER',
        content: message,
      },
    }).catch((err: unknown) => logger.error('Failed to save user chat message', { err }))

    // Return streaming response
    const encoder = new TextEncoder()
    let fullResponse = ''

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.isDone) break
            fullResponse += chunk.text
            controller.enqueue(encoder.encode(chunk.text))
          }

          // Save assistant message to DB
          void prisma.chatMessage.create({
            data: {
              userId: user.id,
              sessionId,
              role: 'ASSISTANT',
              content: fullResponse,
            },
          }).catch((err: unknown) => logger.error('Failed to save assistant message', { err }))

          controller.close()
        } catch (error) {
          logger.error('Chat stream error', { error })
          controller.error(error)
        }
      },
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    logger.error('Chat API error', { error })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
