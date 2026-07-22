// src/app/api/resume/[versionId]/review/route.ts
// POST /api/resume/[versionId]/review — runs AI review on a resume version.

import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { resumeService } from '@/features/resume/services/resume.service'
import { getRateLimiter } from '@/lib/rate-limit'
import { toApiError, RateLimitError } from '@/lib/errors'
import { logger } from '@/lib/logger'

export const maxDuration = 120

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ versionId: string }> },
) {
  const { versionId } = await params

  try {
    const { userId: clerkId } = await auth()
    if (!clerkId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { clerkId },
      include: { subscription: true },
    })
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    // Rate limit check
    const limiter = getRateLimiter()
    const limitResult = await limiter.check(user.id, user.subscription?.plan ?? 'FREE')
    if (!limitResult.success) {
      throw new RateLimitError(
        `Daily AI limit reached. Resets at ${limitResult.reset.toLocaleTimeString()}`,
      )
    }

    const review = await resumeService.reviewVersion({
      userId: user.id,
      resumeVersionId: versionId,
    })

    return NextResponse.json(review)
  } catch (error) {
    logger.error('Resume review failed', { error, versionId })
    const apiError = toApiError(error)
    return NextResponse.json(
      { error: apiError.message, code: apiError.code },
      { status: apiError.statusCode },
    )
  }
}
