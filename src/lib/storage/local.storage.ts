// src/lib/storage/local.storage.ts
// Local filesystem storage for development.
// Files are saved to ./uploads/<folder>/<unique-filename>
// and served via the /api/files/[...key] route handler.

import fs from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'
import type { IStorageProvider, UploadResult } from './IStorageProvider'
import { StorageError } from '@/lib/errors'
import { logger } from '@/lib/logger'

export class LocalStorageProvider implements IStorageProvider {
  private readonly baseDir: string
  private readonly baseUrl: string

  constructor(
    baseDir = process.env.UPLOAD_DIR ?? './uploads',
    baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  ) {
    this.baseDir = path.resolve(baseDir)
    this.baseUrl = baseUrl
  }

  async upload(
    buffer: Buffer,
    options: { fileName: string; mimeType: string; folder?: string },
  ): Promise<UploadResult> {
    const { fileName, mimeType, folder = 'files' } = options
    const ext = path.extname(fileName)
    const uniqueKey = `${folder}/${randomUUID()}${ext}`
    const fullPath = path.join(this.baseDir, uniqueKey)

    try {
      await fs.mkdir(path.dirname(fullPath), { recursive: true })
      await fs.writeFile(fullPath, buffer)

      logger.info('File uploaded (local)', { key: uniqueKey, size: buffer.length })

      return {
        url: this.getUrl(uniqueKey),
        key: uniqueKey,
        size: buffer.length,
        mimeType,
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      throw new StorageError(`Failed to write file: ${msg}`)
    }
  }

  async delete(key: string): Promise<void> {
    const fullPath = path.join(this.baseDir, key)
    try {
      await fs.unlink(fullPath)
      logger.info('File deleted (local)', { key })
    } catch (error) {
      // Ignore "file not found" errors
      const msg = error instanceof Error ? error.message : ''
      if (!msg.includes('ENOENT')) {
        throw new StorageError(`Failed to delete file: ${msg}`)
      }
    }
  }

  getUrl(key: string): string {
    return `${this.baseUrl}/api/files/${key}`
  }
}
