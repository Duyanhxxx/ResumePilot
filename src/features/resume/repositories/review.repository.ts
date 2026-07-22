// src/features/resume/repositories/review.repository.ts
import { prisma } from '@/lib/database/prisma'
import type { Prisma } from '@prisma/client'

export const reviewRepository = {
  async createSnapshot(data: {
    resumeVersion: { connect: { id: string } }
    feature: string
    promptSent: string
    rawResponse: string
    parsedResult: Prisma.InputJsonValue
    inputTokens: number
    outputTokens: number
  }) {
    return prisma.resumeSnapshot.create({ data })
  },

  async upsertResumeReview(
    resumeVersionId: string,
    data: {
      overallScore: number
      atsScore: number
      communicationScore: number
      technicalScore: number
      formattingScore: number
      grammarScore: number
      professionalismScore: number
      achievementsScore: number
      strengths: string[]
      weaknesses: string[]
      missingKeywords: string[]
      suggestions: Prisma.InputJsonValue
      priorityFixes: string[]
      overallFeedback: string
      promptSnapshot: string
      rawAIResponse: string
    },
  ) {
    return prisma.resumeReview.upsert({
      where: { resumeVersionId },
      create: { resumeVersionId, ...data },
      update: data,
    })
  },

  async findByVersionId(resumeVersionId: string) {
    return prisma.resumeReview.findUnique({ where: { resumeVersionId } })
  },
}
