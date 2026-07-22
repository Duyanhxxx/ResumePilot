// lib/env.ts
// Environment variable validation with Zod.
// This file runs at import time — the app will throw on startup
// if any required variable is missing or malformed.

import { z } from 'zod'

const envSchema = z.object({
  // App
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  // Database
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),

  // Clerk
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z
    .string()
    .min(1, 'Clerk publishable key is required'),
  CLERK_SECRET_KEY: z.string().min(1, 'Clerk secret key is required'),
  CLERK_WEBHOOK_SECRET: z.string().min(1, 'Clerk webhook secret is required'),

  // Gemini
  GEMINI_API_KEY: z.string().min(1, 'Gemini API key is required'),

  // Rate Limiting (optional)
  ARCJET_KEY: z.string().optional(),

  // Storage
  UPLOAD_DIR: z.string().default('./uploads'),
  MAX_FILE_SIZE_MB: z.coerce.number().default(10),
})

// Parse and validate — throws ZodError on failure
function validateEnv() {
  const parsed = envSchema.safeParse(process.env)

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    const message = Object.entries(errors)
      .map(([field, msgs]) => `  • ${field}: ${msgs?.join(', ')}`)
      .join('\n')

    throw new Error(`\n❌ Invalid environment variables:\n${message}\n`)
  }

  return parsed.data
}

// Export typed env — use this everywhere instead of process.env directly
export const env = validateEnv()

export type Env = z.infer<typeof envSchema>
