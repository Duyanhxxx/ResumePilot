// src/features/resume/prompts/resume-review.prompt.ts
export const resumeReviewPrompt = {
  systemInstruction: `You are a senior technical recruiter and career coach with 15+ years of experience at FAANG companies. You provide brutally honest, specific, and actionable resume feedback. Always return valid JSON.`,

  build: (rawText: string): string => `
Provide a comprehensive AI review of this resume. Be specific and actionable.

RESUME:
${rawText}

Return JSON with this EXACT structure:
{
  "overallScore": <0-100 integer>,
  "atsScore": <0-100>,
  "communicationScore": <0-100>,
  "technicalScore": <0-100>,
  "formattingScore": <0-100>,
  "grammarScore": <0-100>,
  "professionalismScore": <0-100>,
  "achievementsScore": <0-100>,
  "strengths": ["<specific strength>"],
  "weaknesses": ["<specific weakness>"],
  "missingKeywords": ["<keyword missing from resume>"],
  "suggestions": [
    {
      "priority": "high|medium|low",
      "category": "<category>",
      "text": "<specific actionable suggestion>",
      "impact": "<why this matters>"
    }
  ],
  "priorityFixes": ["<top 3-5 most critical fixes>"],
  "overallFeedback": "<3-4 paragraph comprehensive review>"
}

Be specific: cite actual content from the resume. Don't be generic.
`,
}
