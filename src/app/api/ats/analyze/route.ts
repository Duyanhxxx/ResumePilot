// src/app/api/ats/analyze/route.ts
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { atsService } from '@/features/ats/services/ats.service'
import { ATSInputSchema } from '@/features/ats/schemas/ats.schema'
import { getRateLimiter } from '@/lib/rate-limit'
import { toApiError, ValidationError } from '@/lib/errors'

export const maxDuration = 120

export async function POST(req: Request) {
  try {
    const { userId: clerkId } = await auth()
    if (!clerkId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = await prisma.user.findUnique({
      where: { clerkId },
      include: { subscription: true },
    })
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    // Rate limit
    const limiter = getRateLimiter()
    const limitResult = await limiter.check(user.id, user.subscription?.plan ?? 'FREE')
    if (!limitResult.success) {
      return NextResponse.json({ error: 'Daily AI limit reached' }, { status: 429 })
    }

    const body = await req.json() as unknown
    const parsed = ATSInputSchema.safeParse(body)
    if (!parsed.success) {
      throw new ValidationError('Invalid input', parsed.error.flatten().fieldErrors as Record<string, string[]>)
    }

    // Get the user's latest resume version if not specified
    let resumeVersionId = parsed.data.resumeVersionId
    if (resumeVersionId === 'current') {
      const resume = await prisma.resume.findFirst({
        where: { userId: user.id },
        include: { versions: { orderBy: { versionNumber: 'desc' }, take: 1 } },
      })
      resumeVersionId = resume?.versions[0]?.id ?? 'none'
    }

    const review = await atsService.analyze({
      userId: user.id,
      resumeVersionId,
      jobDescription: parsed.data.jobDescription,
      company: parsed.data.company,
      position: parsed.data.position,
    })

    return NextResponse.json(review)
  } catch (error) {
    const apiError = toApiError(error)
    return NextResponse.json({ error: apiError.message }, { status: apiError.statusCode })
  }
}
