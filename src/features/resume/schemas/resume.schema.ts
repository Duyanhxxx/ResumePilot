// src/features/resume/schemas/resume.schema.ts
import { z } from 'zod'

export const ResumeReviewSchema = z.object({
  overallScore: z.number().min(0).max(100),
  atsScore: z.number().min(0).max(100),
  communicationScore: z.number().min(0).max(100),
  technicalScore: z.number().min(0).max(100),
  formattingScore: z.number().min(0).max(100),
  grammarScore: z.number().min(0).max(100),
  professionalismScore: z.number().min(0).max(100),
  achievementsScore: z.number().min(0).max(100),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  missingKeywords: z.array(z.string()),
  suggestions: z.array(z.object({
    priority: z.enum(['high', 'medium', 'low']),
    category: z.string(),
    text: z.string(),
    impact: z.string(),
  })),
  priorityFixes: z.array(z.string()),
  overallFeedback: z.string(),
})

export const ParsedResumeSchema = z.object({
  fullName: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  location: z.string().optional(),
  summary: z.string().optional(),
  skills: z.array(z.string()).default([]),
  experience: z.array(z.object({
    company: z.string(),
    title: z.string(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    description: z.string().optional(),
    achievements: z.array(z.string()).default([]),
  })).default([]),
  education: z.array(z.object({
    school: z.string(),
    degree: z.string().optional(),
    field: z.string().optional(),
    graduationYear: z.string().optional(),
  })).default([]),
  certifications: z.array(z.string()).default([]),
  languages: z.array(z.string()).default([]),
  links: z.object({
    linkedin: z.string().optional(),
    github: z.string().optional(),
    portfolio: z.string().optional(),
  }).optional(),
})

export type ResumeReview = z.infer<typeof ResumeReviewSchema>
export type ParsedResume = z.infer<typeof ParsedResumeSchema>
