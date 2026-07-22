// src/app/api/resume/route.ts
// GET /api/resume — returns all resumes for the authenticated user.

import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { toApiError } from '@/lib/errors'

export async function GET() {
  try {
    const { userId: clerkId } = await auth()
    if (!clerkId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({ where: { clerkId } })
    if (!user) return NextResponse.json([], { status: 200 })

    const resumes = await prisma.resume.findMany({
      where: { userId: user.id },
      include: {
        versions: {
          orderBy: { versionNumber: 'desc' },
          include: { review: true, atsReview: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    })

    return NextResponse.json(resumes)
  } catch (error) {
    const apiError = toApiError(error)
    return NextResponse.json({ error: apiError.message }, { status: apiError.statusCode })
  }
}
