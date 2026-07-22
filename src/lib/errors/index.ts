// src/lib/errors/index.ts
export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number = 500,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, 'NOT_FOUND', 404)
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public readonly fields?: Record<string, string[]>) {
    super(message, 'VALIDATION_ERROR', 400)
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 'UNAUTHORIZED', 401)
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 'FORBIDDEN', 403)
  }
}

export class RateLimitError extends AppError {
  constructor(message = 'Rate limit exceeded') {
    super(message, 'RATE_LIMIT_EXCEEDED', 429)
  }
}

export class FileTooLargeError extends AppError {
  constructor(maxMB: number) {
    super(`File too large. Maximum size is ${maxMB}MB`, 'FILE_TOO_LARGE', 413)
  }
}

export class InvalidFileTypeError extends AppError {
  constructor(allowed: string[]) {
    super(`Invalid file type. Allowed: ${allowed.join(', ')}`, 'INVALID_FILE_TYPE', 415)
  }
}

export class AIError extends AppError {
  constructor(message: string) {
    super(message, 'AI_ERROR', 500)
  }
}

export class AIParseError extends AIError {
  public raw?: string
  constructor(message: string, raw?: string) {
    super(`AI parsing failed: ${message}`)
    this.name = 'AIParseError'
    this.raw = raw
  }
}

export class AIRateLimitError extends AppError {
  constructor(message = 'AI rate limit exceeded') {
    super(message, 'AI_RATE_LIMIT_EXCEEDED', 429)
  }
}

export class StorageError extends AppError {
  constructor(message: string) {
    super(message, 'STORAGE_ERROR', 500)
  }
}

export class QueueError extends AppError {
  constructor(message: string) {
    super(message, 'QUEUE_ERROR', 500)
  }
}

export function toApiError(error: unknown): {
  message: string
  code: string
  statusCode: number
} {
  if (error instanceof AppError) {
    return { message: error.message, code: error.code, statusCode: error.statusCode }
  }
  if (error instanceof Error) {
    return { message: error.message, code: 'INTERNAL_ERROR', statusCode: 500 }
  }
  return { message: 'An unexpected error occurred', code: 'INTERNAL_ERROR', statusCode: 500 }
}
