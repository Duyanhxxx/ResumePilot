// src/features/cover-letter/prompts/cover-letter.prompt.ts
export const coverLetterPrompt = {
  systemInstruction: `You are an expert career coach and copywriter who specializes in writing compelling, personalized cover letters that sound authentic and get responses. Write in plain text, not markdown.`,

  build: (params: {
    resumeText: string
    company: string
    position: string
    tone: string
    jobDescription?: string
    additionalContext?: string
  }): string => `
Write a compelling, personalized cover letter.

CANDIDATE RESUME:
${params.resumeText}

TARGET COMPANY: ${params.company}
TARGET POSITION: ${params.position}
TONE: ${params.tone}
${params.jobDescription ? `JOB DESCRIPTION:\n${params.jobDescription}` : ''}
${params.additionalContext ? `ADDITIONAL CONTEXT: ${params.additionalContext}` : ''}

Requirements:
- Write in ${params.tone} tone
- Sound like a real person, not a template
- Reference specific details from the resume
- Connect the candidate's experience to the role
- 3-4 paragraphs, 300-400 words
- Include a strong opening hook
- End with a clear call to action
- Use plain text (no markdown)

Write ONLY the cover letter body, starting with "Dear Hiring Team," or similar.
`,
}
