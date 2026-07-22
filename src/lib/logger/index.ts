// src/lib/logger/index.ts
// Structured logger with log levels and optional Sentry transport.
// Replace the consoleFallback with a real transport (Sentry, DataDog, etc.)
// in production by swapping the ILogTransport implementation.

type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogPayload {
  level: LogLevel
  message: string
  timestamp: string
  context?: Record<string, unknown>
}

interface ILogTransport {
  write(payload: LogPayload): void
}

// ─── Console Transport (default) ───────────────────────────────────────────────

class ConsoleTransport implements ILogTransport {
  private readonly colors: Record<LogLevel, string> = {
    debug: '\x1b[34m', // blue
    info: '\x1b[32m', // green
    warn: '\x1b[33m', // yellow
    error: '\x1b[31m', // red
  }
  private readonly reset = '\x1b[0m'

  write(payload: LogPayload): void {
    const prefix = `${this.colors[payload.level]}[${payload.level.toUpperCase()}]${this.reset}`
    const ts = payload.timestamp
    const msg = payload.message

    if (payload.context && Object.keys(payload.context).length > 0) {
      console.log(`${prefix} ${ts} — ${msg}`, payload.context)
    } else {
      console.log(`${prefix} ${ts} — ${msg}`)
    }
  }
}

// ─── Logger Class ──────────────────────────────────────────────────────────────

class Logger {
  private readonly transport: ILogTransport
  private readonly isDev: boolean

  constructor(transport: ILogTransport) {
    this.transport = transport
    this.isDev = process.env.NODE_ENV !== 'production'
  }

  private log(
    level: LogLevel,
    message: string,
    context?: Record<string, unknown>,
  ): void {
    // Skip debug logs in production
    if (level === 'debug' && !this.isDev) return

    this.transport.write({
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
    })
  }

  debug(message: string, context?: Record<string, unknown>): void {
    this.log('debug', message, context)
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.log('info', message, context)
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.log('warn', message, context)
  }

  error(message: string, context?: Record<string, unknown>): void {
    this.log('error', message, context)
  }

  // Specialized method for AI calls — logs prompt, response, token usage
  ai(
    feature: string,
    data: {
      model: string
      inputTokens?: number
      outputTokens?: number
      durationMs?: number
      error?: string
    },
  ): void {
    this.log('info', `[AI] ${feature}`, {
      model: data.model,
      inputTokens: data.inputTokens,
      outputTokens: data.outputTokens,
      totalTokens: (data.inputTokens ?? 0) + (data.outputTokens ?? 0),
      durationMs: data.durationMs,
      error: data.error,
    })
  }
}

// ─── Singleton export ───────────────────────────────────────────────────────────

export const logger = new Logger(new ConsoleTransport())
