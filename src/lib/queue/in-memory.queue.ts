// src/lib/queue/in-memory.queue.ts
// In-memory job queue for development.
// Provides the full job lifecycle without external services.
// Drop-in replaceable with Inngest / QStash.

import { randomUUID } from 'crypto'
import type { IQueueProvider, Job, EnqueueOptions, JobStatus } from './IQueueProvider'
import { QueueError } from '@/lib/errors'
import { logger } from '@/lib/logger'

export class InMemoryQueueProvider implements IQueueProvider {
  private readonly jobs = new Map<string, Job>()

  async enqueue(options: EnqueueOptions): Promise<string> {
    const id = randomUUID()
    const job: Job = {
      id,
      type: options.type,
      payload: options.payload,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.jobs.set(id, job)
    logger.info(`[Queue] Enqueued job`, { id, type: options.type })
    return id
  }

  async getStatus(jobId: string): Promise<Job | null> {
    return this.jobs.get(jobId) ?? null
  }

  async complete(jobId: string, result: unknown): Promise<void> {
    const job = this.getJobOrThrow(jobId)
    job.status = 'completed'
    job.result = result
    job.updatedAt = new Date()
    logger.info(`[Queue] Job completed`, { id: jobId, type: job.type })
  }

  async fail(jobId: string, error: string): Promise<void> {
    const job = this.getJobOrThrow(jobId)
    job.status = 'failed'
    job.error = error
    job.updatedAt = new Date()
    logger.error(`[Queue] Job failed`, { id: jobId, type: job.type, error })
  }

  private getJobOrThrow(jobId: string): Job {
    const job = this.jobs.get(jobId)
    if (!job) throw new QueueError(`Job ${jobId} not found`)
    return job
  }
}

// Singleton
let _queue: InMemoryQueueProvider | null = null
export function getQueue(): IQueueProvider {
  if (!_queue) _queue = new InMemoryQueueProvider()
  return _queue
}
