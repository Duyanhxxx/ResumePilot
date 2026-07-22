// src/features/analytics/repositories/analytics.repository.ts
import { prisma } from '@/lib/database/prisma'

export const analyticsRepository = {
  async createAIUsageEvent(data: {
    userId: string
    feature: string
    inputTokens: number
    outputTokens: number
    durationMs: number
  }) {
    return prisma.aIUsageEvent.create({ data })
  },

  async createReviewEvent(data: {
    userId: string
    resumeVersionId?: string
    feature: string
    overallScore?: number
    atsScore?: number
  }) {
    return prisma.reviewEvent.create({
      data: {
        userId: data.userId,
        feature: data.feature,
        ...(data.resumeVersionId ? { resumeVersionId: data.resumeVersionId } : {}),
        ...(data.overallScore != null ? { overallScore: data.overallScore } : {}),
        ...(data.atsScore != null ? { atsScore: data.atsScore } : {}),
      },
    })
  },

  async getUsageByUser(userId: string, days = 30) {
    const since = new Date()
    since.setDate(since.getDate() - days)

    return prisma.aIUsageEvent.findMany({
      where: { userId, createdAt: { gte: since } },
      orderBy: { createdAt: 'asc' },
    })
  },

  async getScoreTrend(userId: string) {
    return prisma.reviewEvent.findMany({
      where: { userId, overallScore: { not: null } },
      orderBy: { createdAt: 'asc' },
      take: 50,
    })
  },

  async getTotalTokensUsed(userId: string) {
    const result = await prisma.aIUsageEvent.aggregate({
      where: { userId },
      _sum: { inputTokens: true, outputTokens: true },
    })
    return {
      inputTokens: result._sum.inputTokens ?? 0,
      outputTokens: result._sum.outputTokens ?? 0,
      total: (result._sum.inputTokens ?? 0) + (result._sum.outputTokens ?? 0),
    }
  },
}
