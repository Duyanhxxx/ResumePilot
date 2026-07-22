// src/app/(dashboard)/dashboard/resume/page.tsx
import type { Metadata } from 'next'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { ResumePageClient } from '@/features/resume/components/ResumePageClient'

export const metadata: Metadata = { title: 'My Resume' }

export default async function ResumePage() {
  const { userId: clerkId } = await auth()

  const user = await prisma.user.findUnique({
    where: { clerkId: clerkId! },
    select: { id: true },
  })

  const resumes = await prisma.resume.findMany({
    where: { userId: user!.id },
    include: {
      versions: {
        orderBy: { versionNumber: 'desc' },
        include: {
          review: true,
          atsReview: true,
        },
      },
    },
    orderBy: { updatedAt: 'desc' },
  })

  return <ResumePageClient userId={user!.id} initialResumes={resumes} />
}
