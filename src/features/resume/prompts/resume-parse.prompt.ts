// src/features/resume/prompts/resume-parse.prompt.ts
export const resumeParsePrompt = {
  systemInstruction: `You are a precise resume parser. Extract structured data from resume text. Always return valid JSON. If information is not found, use null or empty arrays.`,

  build: (rawText: string): string => `
Parse this resume text and extract structured information.

RESUME TEXT:
${rawText}

Return JSON with this structure:
{
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "location": "string",
  "summary": "string",
  "skills": ["string"],
  "experience": [
    {
      "company": "string",
      "title": "string",
      "startDate": "string",
      "endDate": "string",
      "description": "string",
      "achievements": ["string"]
    }
  ],
  "education": [
    {
      "school": "string",
      "degree": "string",
      "field": "string",
      "graduationYear": "string"
    }
  ],
  "certifications": ["string"],
  "languages": ["string"],
  "links": {
    "linkedin": "string",
    "github": "string",
    "portfolio": "string"
  }
}
`,
}
