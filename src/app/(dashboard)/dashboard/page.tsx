// src/app/(dashboard)/dashboard/page.tsx
import type { Metadata } from 'next'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { DashboardOverview } from '@/features/analytics/components/DashboardOverview'

export const metadata: Metadata = {
  title: 'Overview',
}

export default async function DashboardPage() {
  const { userId: clerkId } = await auth()

  const user = await prisma.user.findUnique({
    where: { clerkId: clerkId! },
    include: {
      resumes: {
        include: {
          versions: {
            orderBy: { versionNumber: 'desc' },
            take: 1,
            include: { review: true },
          },
        },
        orderBy: { updatedAt: 'desc' },
        take: 1,
      },
      subscription: true,
    },
  })

  return <DashboardOverview user={user} />
}
