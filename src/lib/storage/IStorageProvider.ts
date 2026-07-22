// src/lib/storage/IStorageProvider.ts
// Abstract storage interface.
// Swap implementations without changing any feature code:
//   LocalStorageProvider (dev) → VercelBlobProvider → S3Provider

export interface UploadResult {
  url: string
  key: string
  size: number
  mimeType: string
}

export interface IStorageProvider {
  /**
   * Upload a file buffer and return its public URL + metadata.
   */
  upload(
    buffer: Buffer,
    options: {
      fileName: string
      mimeType: string
      folder?: string
    },
  ): Promise<UploadResult>

  /**
   * Delete a file by its storage key.
   */
  delete(key: string): Promise<void>

  /**
   * Get the public URL for a given key.
   */
  getUrl(key: string): string
}
