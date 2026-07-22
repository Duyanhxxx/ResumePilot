// src/lib/rate-limit/index.ts
// Rate limiting abstraction.
// Uses a simple in-memory store for development.
// Swap to Arcjet or Upstash Redis in production by implementing IRateLimiter.

export interface RateLimitResult {
  success: boolean
  remaining: number
  reset: Date
  limit: number
}

export interface IRateLimiter {
  check(identifier: string, plan?: string): Promise<RateLimitResult>
}

// ─── Limits by plan ───────────────────────────────────────────────────────────

const LIMITS: Record<string, number> = {
  FREE: 20,
  PRO: 200,
  ENTERPRISE: Infinity,
}

// ─── In-memory implementation ─────────────────────────────────────────────────

interface BucketEntry {
  count: number
  resetAt: Date
}

class InMemoryRateLimiter implements IRateLimiter {
  private readonly buckets = new Map<string, BucketEntry>()
  private readonly windowMs = 24 * 60 * 60 * 1000 // 24 hours

  async check(identifier: string, plan = 'FREE'): Promise<RateLimitResult> {
    const limit = LIMITS[plan] ?? LIMITS.FREE
    const now = new Date()
    const key = `${identifier}:${now.toISOString().split('T')[0]}` // per-day key

    const existing = this.buckets.get(key)

    if (!existing || existing.resetAt <= now) {
      const resetAt = new Date(now.getTime() + this.windowMs)
      this.buckets.set(key, { count: 1, resetAt })
      return { success: true, remaining: limit - 1, reset: resetAt, limit }
    }

    if (existing.count >= limit) {
      return {
        success: false,
        remaining: 0,
        reset: existing.resetAt,
        limit,
      }
    }

    existing.count += 1
    return {
      success: true,
      remaining: limit - existing.count,
      reset: existing.resetAt,
      limit,
    }
  }
}

// ─── Singleton ─────────────────────────────────────────────────────────────────

let _rateLimiter: IRateLimiter | null = null

export function getRateLimiter(): IRateLimiter {
  if (!_rateLimiter) {
    // TODO: swap to ArcjetRateLimiter when ARCJET_KEY is set
    _rateLimiter = new InMemoryRateLimiter()
  }
  return _rateLimiter
}
