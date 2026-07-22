// src/features/interview/prompts/interview.prompt.ts
export const interviewPrompt = {
  systemInstruction: `You are a senior technical interviewer and career coach with experience at FAANG companies. Generate realistic, specific interview questions based on the candidate's actual background. Always return valid JSON.`,

  build: (params: {
    resumeText: string
    company?: string
    position?: string
    jobDescription?: string
  }): string => `
Generate 20 personalized interview questions for this candidate.

RESUME:
${params.resumeText}

${params.company ? `TARGET COMPANY: ${params.company}` : ''}
${params.position ? `TARGET ROLE: ${params.position}` : ''}
${params.jobDescription ? `JOB DESCRIPTION:\n${params.jobDescription}` : ''}

Generate a mix of question types (BEHAVIORAL, TECHNICAL, SYSTEM_DESIGN, CODING, HR, COMPANY_SPECIFIC).
Reference SPECIFIC items from their resume.

Return JSON:
{
  "questions": [
    {
      "id": <1-20>,
      "category": "BEHAVIORAL|TECHNICAL|SYSTEM_DESIGN|CODING|HR|COMPANY_SPECIFIC",
      "difficulty": "EASY|MEDIUM|HARD",
      "question": "<specific interview question>",
      "expectedAnswer": "<what a great answer looks like>",
      "tips": ["<specific tip for answering this well>"],
      "followUps": ["<likely follow-up question>"]
    }
  ]
}
`,
}
