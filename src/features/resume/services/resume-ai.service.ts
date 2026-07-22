// src/features/resume/services/resume-ai.service.ts
// Orchestrates all AI interactions for the resume feature.
// Injects: Gemini client, AI parser, prompt templates, analytics.

import { getGeminiClient } from '@/lib/ai/clients/gemini.client'
import { safeParseAndValidate } from '@/lib/ai/parser/safe-json'
import { resumeReviewPrompt } from '../prompts/resume-review.prompt'
import { resumeParsePrompt } from '../prompts/resume-parse.prompt'
import { ResumeReviewSchema, ParsedResumeSchema } from '../schemas/resume.schema'
import type { ResumeReview, ParsedResume } from '../schemas/resume.schema'
import { analyticsRepository } from '@/features/analytics/repositories/analytics.repository'
import { reviewRepository } from '../repositories/review.repository'
import { logger } from '@/lib/logger'

export class ResumeAIService {
  private get gemini() {
    return getGeminiClient()
  }

  /**
   * Parse raw resume text into structured data.
   */
  async parseResume(rawText: string) {
    const prompt = resumeParsePrompt.build(rawText)
    const start = Date.now()

    const response = await this.gemini.generate(prompt, {
      systemInstruction: resumeParsePrompt.systemInstruction,
      config: { responseMimeType: 'application/json' },
    })

    const parsed = safeParseAndValidate(ParsedResumeSchema, response.text)

    logger.ai('resume:parse', {
      model: 'gemini-2.5-pro',
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      durationMs: Date.now() - start,
    })

    return parsed
  }

  /**
   * Generate a full AI review for a resume.
   * Stores snapshot for debugging and audit trail.
   */
  async reviewResume(params: {
    userId: string
    resumeVersionId: string
    rawText: string
  }): Promise<ResumeReview> {
    const { userId, resumeVersionId, rawText } = params
    const prompt = resumeReviewPrompt.build(rawText)
    const start = Date.now()

    const response = await this.gemini.generate(prompt, {
      systemInstruction: resumeReviewPrompt.systemInstruction,
      config: { responseMimeType: 'application/json' },
    })

    const review = safeParseAndValidate(ResumeReviewSchema, response.text)
    const durationMs = Date.now() - start

    // Store snapshot for every review
    await reviewRepository.createSnapshot({
      resumeVersion: { connect: { id: resumeVersionId } },
      feature: 'resume_review',
      promptSent: prompt,
      rawResponse: response.text,
      parsedResult: review as any,
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
    })

    // Track AI usage event
    await analyticsRepository.createAIUsageEvent({
      userId,
      feature: 'resume_review',
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      durationMs,
    })

    // Track review event
    await analyticsRepository.createReviewEvent({
      userId,
      resumeVersionId,
      feature: 'resume_review',
      overallScore: review.overallScore,
      atsScore: review.atsScore,
    })

    logger.ai('resume:review', {
      model: 'gemini-2.5-pro',
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      durationMs,
    })

    return review
  }
}

export const resumeAIService = new ResumeAIService()
