// src/app/api/cover-letter/generate/route.ts
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { getGeminiClient } from '@/lib/ai/clients/gemini.client'
import { coverLetterPrompt } from '@/features/cover-letter/prompts/cover-letter.prompt'
import { CoverLetterInputSchema } from '@/features/cover-letter/schemas/cover-letter.schema'
import { getRateLimiter } from '@/lib/rate-limit'
import { analyticsRepository } from '@/features/analytics/repositories/analytics.repository'
import { toApiError } from '@/lib/errors'
import { logger } from '@/lib/logger'

export const maxDuration = 120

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

    const limiter = getRateLimiter()
    const limitResult = await limiter.check(user.id, user.subscription?.plan ?? 'FREE')
    if (!limitResult.success) return NextResponse.json({ error: 'Daily AI limit reached' }, { status: 429 })

    const body = await req.json() as unknown
    const parsed = CoverLetterInputSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

    const resumeText = user.resumes[0]?.versions[0]?.rawText ?? ''
    const prompt = coverLetterPrompt.build({
      resumeText,
      company: parsed.data.company,
      position: parsed.data.position,
      tone: parsed.data.tone,
      jobDescription: parsed.data.jobDescription,
    })

    const gemini = getGeminiClient()
    const start = Date.now()
    const stream = gemini.generateStream(prompt, {
      systemInstruction: coverLetterPrompt.systemInstruction,
    })

    const encoder = new TextEncoder()
    let inputTokens = 0, outputTokens = 0

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.isDone) {
              inputTokens = chunk.inputTokens ?? 0
              outputTokens = chunk.outputTokens ?? 0
              break
            }
            controller.enqueue(encoder.encode(chunk.text))
          }

          await analyticsRepository.createAIUsageEvent({
            userId: user.id,
            feature: 'cover_letter',
            inputTokens,
            outputTokens,
            durationMs: Date.now() - start,
          })

          controller.close()
        } catch (error) {
          logger.error('Cover letter stream error', { error })
          controller.error(error)
        }
      },
    })

    return new Response(readable, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Transfer-Encoding': 'chunked' },
    })
  } catch (error) {
    const apiError = toApiError(error)
    return NextResponse.json({ error: apiError.message }, { status: apiError.statusCode })
  }
}
