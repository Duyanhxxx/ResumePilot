'use client'

// src/features/resume/components/ResumePageClient.tsx
// Main resume page — upload zone, version list, review panel.

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { UploadZone } from './UploadZone'
import { ResumeVersionList } from './ResumeVersionList'
import { ResumeReviewPanel } from './ResumeReviewPanel'
import { FileText, Upload } from 'lucide-react'

interface Props {
  userId: string
  initialResumes: Array<{
    id: string
    fileName: string
    fileUrl: string
    updatedAt: Date
    versions: Array<{
      id: string
      versionNumber: number
      fileName: string
      createdAt: Date
      review: {
        overallScore: number
        atsScore: number
      } | null
    }>
  }>
}

export function ResumePageClient({ userId, initialResumes }: Props) {
  const [resumes, setResumes] = useState(initialResumes)
  const [uploading, setUploading] = useState(false)
  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(
    initialResumes[0]?.versions[0]?.id ?? null,
  )
  const [reviewing, setReviewing] = useState(false)
  const [reviewData, setReviewData] = useState<unknown>(null)
  const [activeTab, setActiveTab] = useState<'upload' | 'review'>('upload')

  const hasResumes = resumes.length > 0

  const handleUpload = async (file: File) => {
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/resume/upload', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) {
        const err = await res.json() as { error?: string }
        throw new Error(err.error ?? 'Upload failed')
      }

      const data = await res.json() as { version: { id: string } }
      toast.success('Resume uploaded successfully!')
      setSelectedVersionId(data.version.id)

      // Refresh
      const refreshRes = await fetch('/api/resume')
      const refreshData = await refreshRes.json() as typeof initialResumes
      setResumes(refreshData)
      setActiveTab('review')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleReview = async () => {
    if (!selectedVersionId) return
    setReviewing(true)

    try {
      const res = await fetch(`/api/resume/${selectedVersionId}/review`, {
        method: 'POST',
      })

      if (!res.ok) {
        const err = await res.json() as { error?: string }
        throw new Error(err.error ?? 'Review failed')
      }

      const data = await res.json() as unknown
      setReviewData(data)
      toast.success('AI review complete!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Review failed')
    } finally {
      setReviewing(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Tab bar */}
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          borderBottom: '1px solid hsl(var(--border-default))',
          paddingBottom: '0',
        }}
      >
        {[
          { id: 'upload' as const, label: 'Upload', icon: Upload },
          { id: 'review' as const, label: 'AI Review', icon: FileText },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1rem',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
              border: 'none',
              background:
                activeTab === tab.id
                  ? 'hsl(var(--bg-card))'
                  : 'transparent',
              borderBottom:
                activeTab === tab.id
                  ? '2px solid hsl(var(--brand-primary))'
                  : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: activeTab === tab.id ? 600 : 400,
              color:
                activeTab === tab.id
                  ? 'hsl(var(--brand-primary))'
                  : 'hsl(var(--text-secondary))',
              transition: 'all var(--transition-fast)',
            }}
          >
            <tab.icon size={15} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        {activeTab === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}
          >
            <div>
              <h3 style={{ fontWeight: 600, marginBottom: '1rem', color: 'hsl(var(--text-primary))' }}>
                Upload Resume
              </h3>
              <UploadZone onUpload={handleUpload} isUploading={uploading} />
            </div>

            <div>
              <h3 style={{ fontWeight: 600, marginBottom: '1rem', color: 'hsl(var(--text-primary))' }}>
                Version History
              </h3>
              <ResumeVersionList
                resumes={resumes}
                selectedVersionId={selectedVersionId}
                onSelectVersion={setSelectedVersionId}
              />
            </div>
          </motion.div>
        )}

        {activeTab === 'review' && (
          <motion.div
            key="review"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <ResumeReviewPanel
              selectedVersionId={selectedVersionId}
              hasResume={hasResumes}
              onReview={handleReview}
              isReviewing={reviewing}
              reviewData={reviewData}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
