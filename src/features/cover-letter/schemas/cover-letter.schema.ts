// src/features/cover-letter/schemas/cover-letter.schema.ts
import { z } from 'zod' 

export const CoverLetterInputSchema = z.object({
  resumeVersionId: z.string(),
  company: z.string().min(1, 'Company name is required'),
  position: z.string().min(1, 'Position is required'),
  jobDescription: z.string().optional(),
  tone: z.enum(['PROFESSIONAL', 'FRIENDLY', 'FORMAL', 'ENTHUSIASTIC']),
  additionalContext: z.string().optional(),
})

export type CoverLetterInput = z.infer<typeof CoverLetterInputSchema>
