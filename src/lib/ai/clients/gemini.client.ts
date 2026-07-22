// src/lib/ai/clients/gemini.client.ts
// Gemini SDK wrapper with typed configuration, retry logic, and usage tracking.

import {
  GoogleGenAI,
  type GenerateContentConfig,
  type GenerateContentResponse,
  type Part,
} from '@google/genai'
import { AIError, AIRateLimitError } from '@/lib/errors'
import { logger } from '@/lib/logger'

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface GeminiRequestOptions {
  systemInstruction?: string
  config?: GenerateContentConfig
  maxRetries?: number
}

export interface GeminiResponse {
  text: string
  inputTokens: number
  outputTokens: number
  totalTokens: number
  durationMs: number
}

export interface GeminiStreamChunk {
  text: string
  isDone: boolean
  inputTokens?: number
  outputTokens?: number
}

// ─── Gemini Client ─────────────────────────────────────────────────────────────

class GeminiClient {
  private readonly client: GoogleGenAI
  private readonly defaultModel = 'gemini-2.5-pro'

  constructor(apiKey: string) {
    this.client = new GoogleGenAI({ apiKey })
  }

  /**
   * Generate a single response (non-streaming).
   * Returns full text + token usage.
   */
  async generate(
    prompt: string,
    options: GeminiRequestOptions = {},
  ): Promise<GeminiResponse> {
    const { maxRetries = 2, config = {}, systemInstruction } = options
    const startTime = Date.now()
    let lastError: Error | null = null

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const response = await this.client.models.generateContent({
          model: this.defaultModel,
          contents: prompt,
          config: {
            systemInstruction,
            ...config,
          },
        })

        const text = response.text ?? ''
        const usage = response.usageMetadata
        const durationMs = Date.now() - startTime

        const result: GeminiResponse = {
          text,
          inputTokens: usage?.promptTokenCount ?? 0,
          outputTokens: usage?.candidatesTokenCount ?? 0,
          totalTokens: usage?.totalTokenCount ?? 0,
          durationMs,
        }

        logger.ai('generate', {
          model: this.defaultModel,
          inputTokens: result.inputTokens,
          outputTokens: result.outputTokens,
          durationMs,
        })

        return result
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error))

        if (this.isRateLimitError(lastError)) {
          throw new AIRateLimitError()
        }

        if (attempt < maxRetries) {
          const delay = Math.pow(2, attempt) * 1000
          logger.warn(`Gemini attempt ${attempt + 1} failed, retrying in ${delay}ms`, {
            error: lastError.message,
          })
          await this.sleep(delay)
        }
      }
    }

    logger.error('Gemini generation failed after all retries', {
      error: lastError?.message,
    })
    throw new AIError(
      `Gemini generation failed: ${lastError?.message ?? 'Unknown error'}`,
    )
  }

  /**
   * Generate structured JSON output using Gemini's response schema.
   */
  async generateJSON<T>(
    prompt: string,
    options: GeminiRequestOptions = {},
  ): Promise<{ data: T; usage: Omit<GeminiResponse, 'text'> }> {
    const response = await this.generate(prompt, {
      ...options,
      config: {
        ...options.config,
        responseMimeType: 'application/json',
      },
    })

    const { data } = await import('@/lib/ai/parser/safe-json').then((m) =>
      ({ data: m.safeParseJSON<T>(response.text) }),
    )

    return {
      data,
      usage: {
        inputTokens: response.inputTokens,
        outputTokens: response.outputTokens,
        totalTokens: response.totalTokens,
        durationMs: response.durationMs,
      },
    }
  }

  /**
   * Generate a streaming response.
   * Yields text chunks as they arrive.
   */
  async *generateStream(
    prompt: string,
    options: GeminiRequestOptions = {},
  ): AsyncGenerator<GeminiStreamChunk> {
    const { config = {}, systemInstruction } = options

    try {
      const stream = await this.client.models.generateContentStream({
        model: this.defaultModel,
        contents: prompt,
        config: {
          systemInstruction,
          ...config,
        },
      })

      for await (const chunk of stream) {
        const text = chunk.text ?? ''
        const usage = chunk.usageMetadata
        if (text || usage) {
          yield { 
            text, 
            isDone: false,
            ...(usage && {
              inputTokens: usage.promptTokenCount,
              outputTokens: usage.candidatesTokenCount
            })
          }
        }
      }

      yield { text: '', isDone: true }
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error))
      if (this.isRateLimitError(err)) throw new AIRateLimitError()
      throw new AIError(`Gemini stream failed: ${err.message}`)
    }
  }

  private isRateLimitError(error: Error): boolean {
    return (
      error.message.includes('429') ||
      error.message.toLowerCase().includes('rate limit') ||
      error.message.toLowerCase().includes('quota')
    )
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }
}

// ─── Singleton ─────────────────────────────────────────────────────────────────
// Lazy initialization so the client isn't created at import time in edge/client contexts

let _geminiClient: GeminiClient | null = null

export function getGeminiClient(): GeminiClient {
  if (!_geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      throw new AIError('GEMINI_API_KEY is not set')
    }
    _geminiClient = new GeminiClient(apiKey)
  }
  return _geminiClient
}

export { GeminiClient }
