// src/lib/storage/index.ts
// Storage factory — returns the correct provider based on environment.

import type { IStorageProvider } from './IStorageProvider'
import { LocalStorageProvider } from './local.storage'

let _storage: IStorageProvider | null = null

export function getStorage(): IStorageProvider {
  if (!_storage) {
    // TODO: add Vercel Blob / S3 based on env.STORAGE_PROVIDER
    _storage = new LocalStorageProvider()
  }
  return _storage
}

export type { IStorageProvider, UploadResult } from './IStorageProvider'
