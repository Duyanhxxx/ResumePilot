// src/app/api/recruiter/simulate/route.ts
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { getGeminiClient } from '@/lib/ai/clients/gemini.client'
import { safeParseAndValidate } from '@/lib/ai/parser/safe-json'
import { getRateLimiter } from '@/lib/rate-limit'
import { analyticsRepository } from '@/features/analytics/repositories/analytics.repository'
import { toApiError } from '@/lib/errors'
import { z } from 'zod'

const InputSchema = z.object({
  company: z.string().optional(),
  position: z.string().optional(),
})

const RecruiterReviewSchema = z.object({
  firstImpressionScore: z.number().min(0).max(100),
  hiringRecommendation: z.enum(['STRONG_YES', 'YES', 'MAYBE', 'NO']),
  thirtySecondSummary: z.string(),
  redFlags: z.array(z.string()),
  greenFlags: z.array(z.string()),
  standoutFactors: z.array(z.string()),
  improvementAreas: z.array(z.string()),
  competitiveness: z.string(),
  overallAssessment: z.string(),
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
        resumes: { include: { versions: { orderBy: { versionNumber: 'desc' }, take: 1 } }, take: 1 },
      },
    })
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const limiter = getRateLimiter()
    const limitResult = await limiter.check(user.id, user.subscription?.plan ?? 'FREE')
    if (!limitResult.success) return NextResponse.json({ error: 'Daily AI limit reached' }, { status: 429 })

    const body = InputSchema.parse(await req.json())
    const rawText = user.resumes[0]?.versions[0]?.rawText ?? ''

    const prompt = `You are a senior technical recruiter. Review this resume in 30 seconds as you would in real screening.

RESUME:
${rawText}

${body.company ? `COMPANY: ${body.company}` : ''}
${body.position ? `ROLE: ${body.position}` : ''}

Return JSON:
{
  "firstImpressionScore": <0-100>,
  "hiringRecommendation": "STRONG_YES|YES|MAYBE|NO",
  "thirtySecondSummary": "<your quick take as a recruiter>",
  "redFlags": ["<specific red flag>"],
  "greenFlags": ["<specific green flag>"],
  "standoutFactors": ["<what makes this candidate stand out>"],
  "improvementAreas": ["<specific area to improve>"],
  "competitiveness": "<how competitive is this candidate>",
  "overallAssessment": "<2 paragraph honest assessment>"
}`

    const start = Date.now()
    const gemini = getGeminiClient()
    const response = await gemini.generate(prompt, {
      systemInstruction: 'You are a senior technical recruiter. Be honest and specific. Return valid JSON.',
      config: { responseMimeType: 'application/json' },
    })

    const result = safeParseAndValidate(RecruiterReviewSchema, response.text)

    await analyticsRepository.createAIUsageEvent({
      userId: user.id,
      feature: 'recruiter',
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
