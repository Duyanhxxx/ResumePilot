// src/features/ats/services/ats.service.ts
import { getGeminiClient } from '@/lib/ai/clients/gemini.client'
import { safeParseAndValidate } from '@/lib/ai/parser/safe-json'
import { atsPrompt } from '../prompts/ats.prompt'
import { ATSReviewSchema, type ATSReview } from '../schemas/ats.schema'
import { analyticsRepository } from '@/features/analytics/repositories/analytics.repository'
import { prisma } from '@/lib/database/prisma'
import { NotFoundError } from '@/lib/errors'
import { logger } from '@/lib/logger'

export class ATSService {
  async analyze(params: {
    userId: string
    resumeVersionId: string
    jobDescription: string
    company?: string
    position?: string
  }): Promise<ATSReview> {
    const version = await prisma.resumeVersion.findUnique({
      where: { id: params.resumeVersionId },
    })

    // If no specific version, get the latest
    let rawText: string
    if (!version || !version.rawText) {
      const resume = await prisma.resume.findFirst({
        where: { userId: params.userId },
        include: { versions: { orderBy: { versionNumber: 'desc' }, take: 1 } },
      })
      if (!resume?.versions[0]?.rawText) throw new NotFoundError('Resume with text')
      rawText = resume.versions[0].rawText
    } else {
      rawText = version.rawText
    }

    const prompt = atsPrompt.build(rawText, params.jobDescription)
    const start = Date.now()
    const gemini = getGeminiClient()

    const response = await gemini.generate(prompt, {
      systemInstruction: atsPrompt.systemInstruction,
      config: { responseMimeType: 'application/json' },
    })

    const review = safeParseAndValidate(ATSReviewSchema, response.text)
    const durationMs = Date.now() - start

    // Track usage
    await analyticsRepository.createAIUsageEvent({
      userId: params.userId,
      feature: 'ats',
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      durationMs,
    })

    await analyticsRepository.createReviewEvent({
      userId: params.userId,
      feature: 'ats',
      atsScore: review.matchPercent,
    })

    // Persist ATS review
    await prisma.aTSReview.upsert({
      where: { resumeVersionId: params.resumeVersionId },
      create: {
        resumeVersionId: params.resumeVersionId,
        jobDescription: params.jobDescription,
        company: params.company,
        position: params.position,
        matchPercent: review.matchPercent,
        matchedSkills: review.matchedSkills,
        missingSkills: review.missingSkills,
        requiredKeywords: review.requiredKeywords,
        priorityKeywords: review.priorityKeywords,
        gapAnalysis: review.gapAnalysis,
        suggestions: review.suggestions,
        hiringProbability: review.hiringProbability,
        promptSnapshot: prompt,
        rawAIResponse: response.text,
        inputTokens: response.inputTokens,
        outputTokens: response.outputTokens,
      },
      update: {
        jobDescription: params.jobDescription,
        matchPercent: review.matchPercent,
        matchedSkills: review.matchedSkills,
        missingSkills: review.missingSkills,
        hiringProbability: review.hiringProbability,
      },
    })

    logger.ai('ats:analyze', {
      model: 'gemini-2.5-pro',
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      durationMs,
    })

    return review
  }
}

export const atsService = new ATSService()
