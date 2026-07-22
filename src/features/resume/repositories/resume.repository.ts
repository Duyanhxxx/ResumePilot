// src/features/resume/repositories/resume.repository.ts
// All Prisma calls for the Resume domain.

import { prisma } from '@/lib/database/prisma'
import type { Resume, ResumeVersion, Prisma } from '@prisma/client'
import { NotFoundError } from '@/lib/errors'

export class ResumeRepository {
  async findById(id: string): Promise<Resume | null> {
    return prisma.resume.findUnique({ where: { id } })
  }

  async findByIdWithVersions(id: string) {
    return prisma.resume.findUnique({
      where: { id },
      include: {
        versions: {
          orderBy: { versionNumber: 'desc' },
          include: {
            review: true,
            atsReview: true,
            recruiterReview: true,
          },
        },
      },
    })
  }

  async findAllByUserId(userId: string) {
    return prisma.resume.findMany({
      where: { userId },
      include: {
        versions: {
          orderBy: { versionNumber: 'desc' },
          take: 1,
          include: { review: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    })
  }

  async create(data: Prisma.ResumeCreateInput): Promise<Resume> {
    return prisma.resume.create({ data })
  }

  async update(id: string, data: Prisma.ResumeUpdateInput): Promise<Resume> {
    return prisma.resume.update({ where: { id }, data })
  }

  async delete(id: string): Promise<void> {
    await prisma.resume.delete({ where: { id } })
  }

  async createVersion(
    resumeId: string,
    data: Omit<Prisma.ResumeVersionCreateInput, 'resume' | 'versionNumber'>,
  ): Promise<ResumeVersion> {
    const lastVersion = await prisma.resumeVersion.findFirst({
      where: { resumeId },
      orderBy: { versionNumber: 'desc' },
    })

    return prisma.resumeVersion.create({
      data: {
        ...data,
        versionNumber: (lastVersion?.versionNumber ?? 0) + 1,
        resume: { connect: { id: resumeId } },
      },
    })
  }

  async findVersionById(versionId: string) {
    return prisma.resumeVersion.findUnique({
      where: { id: versionId },
      include: {
        review: true,
        atsReview: true,
        recruiterReview: true,
        interviewSet: true,
        coverLetters: true,
      },
    })
  }

  async findVersionsByResumeId(resumeId: string) {
    return prisma.resumeVersion.findMany({
      where: { resumeId },
      include: { review: true, atsReview: true },
      orderBy: { versionNumber: 'desc' },
    })
  }

  async getOrThrow(id: string): Promise<Resume> {
    const resume = await this.findById(id)
    if (!resume) throw new NotFoundError('Resume')
    return resume
  }
}

// Singleton
export const resumeRepository = new ResumeRepository()
