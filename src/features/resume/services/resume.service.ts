// src/features/resume/services/resume.service.ts
// Business logic for resume upload, storage, versioning, and retrieval.

import { getStorage } from '@/lib/storage'
import { resumeRepository } from '../repositories/resume.repository'
import { reviewRepository } from '../repositories/review.repository'
import { resumeAIService } from './resume-ai.service'
import type { ResumeReview } from '../schemas/resume.schema'
import { FileTooLargeError, InvalidFileTypeError, NotFoundError } from '@/lib/errors'
import { logger } from '@/lib/logger'

const ALLOWED_TYPES = ['application/pdf']
const MAX_SIZE_MB = 10

export class ResumeService {
  /**
   * Upload a PDF, extract text, parse with AI, and store.
   */
  async uploadAndParse(params: {
    userId: string
    file: File
    label?: string
  }) {
    const { userId, file, label } = params

    // Validate
    if (!ALLOWED_TYPES.includes(file.type)) {
      throw new InvalidFileTypeError(['PDF'])
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      throw new FileTooLargeError(MAX_SIZE_MB)
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    // Upload to storage
    const storage = getStorage()
    const uploaded = await storage.upload(buffer, {
      fileName: file.name,
      mimeType: file.type,
      folder: `resumes/${userId}`,
    })

    // Extract text from PDF
    const rawText = await this.extractTextFromPDF(buffer)

    // Parse with AI
    const parsedData = await resumeAIService.parseResume(rawText)

    // Check if user already has a resume
    const existingResumes = await resumeRepository.findAllByUserId(userId)
    let resumeId: string

    if (existingResumes.length === 0) {
      // Create new resume record
      const resume = await resumeRepository.create({
        user: { connect: { id: userId } },
        fileName: file.name,
        fileUrl: uploaded.url,
        fileSize: file.size,
        mimeType: file.type,
        rawText,
        parsedData: parsedData as any,
      })
      resumeId = resume.id
    } else {
      resumeId = existingResumes[0]!.id
    }

    // Create version
    const version = await resumeRepository.createVersion(resumeId, {
      fileName: file.name,
      fileUrl: uploaded.url,
      fileSize: file.size,
      rawText,
      parsedData: parsedData as any,
      label,
    })

    // Update currentVersionId
    await resumeRepository.update(resumeId, {
      currentVersionId: version.id,
      fileUrl: uploaded.url,
      rawText,
      parsedData: parsedData as any,
    })

    logger.info('Resume uploaded and parsed', {
      resumeId,
      versionId: version.id,
      userId,
    })

    return { resume: { id: resumeId }, version, parsedData }
  }

  /**
   * Run AI review on a resume version.
   */
  async reviewVersion(params: {
    userId: string
    resumeVersionId: string
  }): Promise<ResumeReview> {
    const version = await resumeRepository.findVersionById(params.resumeVersionId)
    if (!version) throw new NotFoundError('Resume version')
    if (!version.rawText) throw new Error('Resume has no extracted text')

    const review = await resumeAIService.reviewResume({
      userId: params.userId,
      resumeVersionId: params.resumeVersionId,
      rawText: version.rawText,
    })

    // Persist review
    await reviewRepository.upsertResumeReview(params.resumeVersionId, {
      overallScore: review.overallScore,
      atsScore: review.atsScore,
      communicationScore: review.communicationScore,
      technicalScore: review.technicalScore,
      formattingScore: review.formattingScore,
      grammarScore: review.grammarScore,
      professionalismScore: review.professionalismScore,
      achievementsScore: review.achievementsScore,
      strengths: review.strengths,
      weaknesses: review.weaknesses,
      missingKeywords: review.missingKeywords,
      suggestions: review.suggestions as any,
      priorityFixes: review.priorityFixes,
      overallFeedback: review.overallFeedback,
      promptSnapshot: '',  // set by AI service snapshot
      rawAIResponse: '',   // set by AI service snapshot
    })

    return review
  }

  /**
   * Extract text from a PDF buffer using pdfjs-dist.
   */
  private async extractTextFromPDF(buffer: Buffer): Promise<string> {
    try {
      // Dynamic import to avoid edge runtime issues
      const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs')
      
      const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) })
      const pdf = await loadingTask.promise
      
      const textParts: string[] = []
      
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        const pageText = content.items
          .map((item) => ('str' in item ? item.str : ''))
          .join(' ')
        textParts.push(pageText)
      }
      
      return textParts.join('\n\n')
    } catch (error) {
      logger.error('PDF text extraction failed', { error })
      throw new Error('Failed to extract text from PDF. Please ensure the PDF is not password-protected.')
    }
  }

  async getResumesByUserId(userId: string) {
    return resumeRepository.findAllByUserId(userId)
  }

  async getVersions(resumeId: string) {
    return resumeRepository.findVersionsByResumeId(resumeId)
  }
}

export const resumeService = new ResumeService()
