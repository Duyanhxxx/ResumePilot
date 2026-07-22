// src/features/ats/schemas/ats.schema.ts
import { z } from 'zod'

export const ATSInputSchema = z.object({
  resumeVersionId: z.string(),
  jobDescription: z.string().min(50, 'Please paste the full job description (min 50 characters)'),
  company: z.string().optional(),
  position: z.string().optional(),
})

export const ATSReviewSchema = z.object({
  matchPercent: z.number().min(0).max(100),
  matchedSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
  requiredKeywords: z.array(z.string()),
  priorityKeywords: z.array(z.string()),
  gapAnalysis: z.string(),
  suggestions: z.array(z.string()),
  quickWins: z.array(z.string()),
  hiringProbability: z.enum(['Low', 'Medium', 'High']),
  sectionScores: z.record(z.string(), z.number()),
})

export type ATSInput = z.infer<typeof ATSInputSchema>
export type ATSReview = z.infer<typeof ATSReviewSchema>
