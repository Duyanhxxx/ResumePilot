// src/lib/queue/IQueueProvider.ts
// Abstract queue interface for background AI jobs.
// Default: InMemoryQueueProvider (dev)
// Future: Inngest / Trigger.dev / QStash

export type JobStatus = 'pending' | 'processing' | 'completed' | 'failed'

export interface Job<TPayload = unknown> {
  id: string
  type: string
  payload: TPayload
  status: JobStatus
  result?: unknown
  error?: string
  createdAt: Date
  updatedAt: Date
}

export interface EnqueueOptions {
  type: string
  payload: unknown
}

export interface IQueueProvider {
  enqueue(options: EnqueueOptions): Promise<string>        // returns jobId
  getStatus(jobId: string): Promise<Job | null>
  complete(jobId: string, result: unknown): Promise<void>
  fail(jobId: string, error: string): Promise<void>
}
