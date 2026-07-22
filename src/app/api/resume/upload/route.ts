// src/app/api/resume/upload/route.ts
// POST /api/resume/upload — handles resume file upload.

import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { resumeService } from '@/features/resume/services/resume.service'
import { toApiError } from '@/lib/errors'
import { logger } from '@/lib/logger'

export const maxDuration = 60 // 60s timeout for AI parsing

export async function POST(req: Request) {
  try {
    const { userId: clerkId } = await auth()
    if (!clerkId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({ where: { clerkId } })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const label = formData.get('label') as string | undefined

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const result = await resumeService.uploadAndParse({
      userId: user.id,
      file,
      label,
    })

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    logger.error('Resume upload failed', { error })
    const apiError = toApiError(error)
    return NextResponse.json(
      { error: apiError.message, code: apiError.code },
      { status: apiError.statusCode },
    )
  }
}
