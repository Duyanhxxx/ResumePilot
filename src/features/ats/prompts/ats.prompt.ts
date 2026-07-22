// src/features/ats/prompts/ats.prompt.ts
export const atsPrompt = {
  systemInstruction: `You are an expert ATS (Applicant Tracking System) and recruiting specialist with 15+ years of experience. You analyze resumes against job descriptions with high precision. Always return valid JSON.`,

  build: (resumeText: string, jobDescription: string): string => `
Analyze how well this resume matches the job description and return a detailed ATS analysis.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Return JSON with this EXACT structure:
{
  "matchPercent": <number 0-100>,
  "matchedSkills": [<skills found in BOTH resume and JD>],
  "missingSkills": [<skills in JD not in resume>],
  "requiredKeywords": [<all important keywords from JD>],
  "priorityKeywords": [<top 5 most critical missing keywords>],
  "gapAnalysis": "<paragraph analysis of the gaps>",
  "suggestions": ["<specific suggestion to improve match>"],
  "quickWins": ["<quick fix to immediately improve ATS score>"],
  "hiringProbability": "Low|Medium|High",
  "sectionScores": {
    "skills": <0-100>,
    "experience": <0-100>,
    "education": <0-100>,
    "keywords": <0-100>
  }
}
`,
}
