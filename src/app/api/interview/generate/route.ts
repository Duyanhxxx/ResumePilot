// src/app/api/interview/generate/route.ts
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { getGeminiClient } from '@/lib/ai/clients/gemini.client'
import { safeParseAndValidate } from '@/lib/ai/parser/safe-json'
import { interviewPrompt } from '@/features/interview/prompts/interview.prompt'
import { getRateLimiter } from '@/lib/rate-limit'
import { analyticsRepository } from '@/features/analytics/repositories/analytics.repository'
import { toApiError } from '@/lib/errors'
import { z } from 'zod'

const InputSchema = z.object({
  company: z.string().optional(),
  position: z.string().optional(),
  jobDescription: z.string().optional(),
})

const QuestionsSchema = z.object({
  questions: z.array(z.object({
    id: z.number(),
    category: z.string(),
    difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']),
    question: z.string(),
    expectedAnswer: z.string(),
    tips: z.array(z.string()),
    followUps: z.array(z.string()),
  })),
})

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

    const body = InputSchema.parse(await req.json())
    const rawText = user.resumes[0]?.versions[0]?.rawText ?? ''

    const prompt = interviewPrompt.build({ resumeText: rawText, ...body })
    const start = Date.now()
    const gemini = getGeminiClient()

    const response = await gemini.generate(prompt, {
      systemInstruction: interviewPrompt.systemInstruction,
      config: { responseMimeType: 'application/json' },
    })

    const result = safeParseAndValidate(QuestionsSchema, response.text)

    await analyticsRepository.createAIUsageEvent({
      userId: user.id,
      feature: 'interview',
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      durationMs: Date.now() - start,
    })

    return NextResponse.json(result)
  } catch (error) {
    const apiError = toApiError(error)
    return NextResponse.json({ error: apiError.message }, { status: apiError.statusCode })
  }
}
