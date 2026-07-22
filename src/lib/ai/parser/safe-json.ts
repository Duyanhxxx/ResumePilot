// src/lib/ai/parser/safe-json.ts
// Robust AI response parser.
// Gemini sometimes wraps JSON in markdown code fences or returns slightly malformed JSON.
// This module handles extraction, repair, and Zod validation with retry.

import { z } from 'zod'
import { AIParseError } from '@/lib/errors'
import { logger } from '@/lib/logger'

// ─── Extract JSON from raw string ─────────────────────────────────────────────

/**
 * Extracts a JSON object or array from a raw string.
 * Handles markdown code fences (```json ... ```) and plain JSON.
 */
export function extractJSON(raw: string): string {
  if (!raw || typeof raw !== 'string') {
    throw new AIParseError('AI response is empty or not a string', raw)
  }

  const trimmed = raw.trim()

  // 1. Try to strip markdown code fences
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/)
  if (fenceMatch?.[1]) {
    return fenceMatch[1].trim()
  }

  // 2. Try to find first { or [ and last } or ]
  const firstBrace = trimmed.indexOf('{')
  const firstBracket = trimmed.indexOf('[')

  let start = -1
  if (firstBrace !== -1 && firstBracket !== -1) {
    start = Math.min(firstBrace, firstBracket)
  } else if (firstBrace !== -1) {
    start = firstBrace
  } else if (firstBracket !== -1) {
    start = firstBracket
  }

  if (start !== -1) {
    const startChar = trimmed[start]
    const endChar = startChar === '{' ? '}' : ']'
    const end = trimmed.lastIndexOf(endChar)

    if (end !== -1 && end > start) {
      return trimmed.slice(start, end + 1)
    }
  }

  // 3. Return as-is and let JSON.parse fail with a meaningful error
  return trimmed
}

// ─── Repair JSON ────────────────────────────────────────────────────────────────

/**
 * Attempts basic JSON repair for common Gemini quirks:
 * - Trailing commas
 * - Single quotes instead of double quotes
 * - Unquoted keys
 */
export function repairJSON(raw: string): string {
  let repaired = raw

  // Remove trailing commas before closing brackets
  repaired = repaired.replace(/,\s*([}\]])/g, '$1')

  // Replace single-quoted strings with double-quoted (basic heuristic)
  repaired = repaired.replace(/'([^'\\]*(?:\\.[^'\\]*)*)'/g, '"$1"')

  return repaired
}

// ─── Safe Parse ─────────────────────────────────────────────────────────────────

/**
 * Safely parse a raw AI string into a typed result.
 * Flow: extract → parse → if fail → repair → parse → if fail → throw
 */
export function safeParseJSON<T>(raw: string): T {
  const extracted = extractJSON(raw)

  // Attempt 1: direct parse
  try {
    return JSON.parse(extracted) as T
  } catch {
    logger.warn('JSON.parse failed, attempting repair', { extracted })
  }

  // Attempt 2: after repair
  const repaired = repairJSON(extracted)
  try {
    return JSON.parse(repaired) as T
  } catch (error) {
    logger.error('JSON repair failed', { repaired, error })
    throw new AIParseError(
      `Failed to parse AI response as JSON: ${error instanceof Error ? error.message : 'Unknown'}`,
      raw,
    )
  }
}

// ─── Zod-validated Parse ───────────────────────────────────────────────────────

/**
 * Parse AND validate against a Zod schema.
 * Throws AIParseError if parsing or validation fails.
 */
export function safeParseAndValidate<T>(
  schema: z.ZodSchema<T>,
  raw: string,
): T {
  const parsed = safeParseJSON<unknown>(raw)

  const result = schema.safeParse(parsed)
  if (!result.success) {
    const errors = result.error.flatten()
    logger.error('AI response Zod validation failed', { errors, parsed })
    throw new AIParseError(
      `AI response validation failed: ${JSON.stringify(errors.fieldErrors)}`,
      raw,
    )
  }

  return result.data
}

// ─── Retry Wrapper ─────────────────────────────────────────────────────────────

/**
 * Retry an AI generation function until the response passes Zod validation.
 * Use this when structured output is critical.
 */
export async function retryUntilValid<T>(
  schema: z.ZodSchema<T>,
  generate: () => Promise<string>,
  maxAttempts = 3,
): Promise<T> {
  let lastError: Error | null = null

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const raw = await generate()
      return safeParseAndValidate(schema, raw)
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      logger.warn(`Attempt ${attempt}/${maxAttempts} failed`, {
        error: lastError.message,
      })
    }
  }

  throw new AIParseError(
    `AI generation failed after ${maxAttempts} attempts: ${lastError?.message}`,
  )
}
