'use client'

// src/features/resume/components/UploadZone.tsx
import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, X, CheckCircle2, Loader2 } from 'lucide-react'

interface Props {
  onUpload: (file: File) => void
  isUploading: boolean
}

export function UploadZone({ onUpload, isUploading }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const f = acceptedFiles[0]
      if (f) {
        setFile(f)
      }
    },
    [],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    onDragEnter: () => setDragOver(true),
    onDragLeave: () => setDragOver(false),
    onDropAccepted: () => setDragOver(false),
  })

  const handleSubmit = () => {
    if (file && !isUploading) {
      onUpload(file)
    }
  }

  const formatSize = (bytes: number) =>
    bytes > 1024 * 1024
      ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
      : `${(bytes / 1024).toFixed(0)} KB`

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Drop zone */}
      <div
        {...getRootProps()}
        style={{
          padding: '3rem 2rem',
          borderRadius: 'var(--radius-xl)',
          border: `2px dashed ${isDragActive || dragOver ? 'hsl(var(--brand-primary))' : 'hsl(var(--border-default))'}`,
          background: isDragActive
            ? 'hsl(var(--brand-primary) / 0.05)'
            : 'hsl(var(--bg-subtle))',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all var(--transition-base)',
          outline: 'none',
        }}
      >
        <input {...getInputProps()} id="resume-file-input" />

        <motion.div
          animate={{ scale: isDragActive ? 1.1 : 1 }}
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: isDragActive
              ? 'hsl(var(--brand-primary) / 0.15)'
              : 'hsl(var(--bg-muted))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
            transition: 'background var(--transition-fast)',
          }}
        >
          <Upload
            size={28}
            color={isDragActive ? 'hsl(var(--brand-primary))' : 'hsl(var(--text-muted))'}
          />
        </motion.div>

        <p style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'hsl(var(--text-primary))', marginBottom: '0.375rem' }}>
          {isDragActive ? 'Drop your PDF here' : 'Drag & drop your resume'}
        </p>
        <p style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>
          PDF only · Max 10MB
        </p>
        <div
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            background: 'hsl(var(--bg-card))',
            border: '1px solid hsl(var(--border-default))',
            fontSize: '0.8125rem',
            color: 'hsl(var(--text-secondary))',
            fontWeight: 500,
          }}
        >
          or click to browse
        </div>
      </div>

      {/* Selected file */}
      <AnimatePresence>
        {file && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.875rem',
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-lg)',
              background: 'hsl(var(--bg-card))',
              border: '1px solid hsl(var(--border-default))',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-md)',
                background: 'hsl(239 84% 67% / 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FileText size={18} color="hsl(var(--brand-primary))" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  color: 'hsl(var(--text-primary))',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {file.name}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'hsl(var(--text-muted))' }}>
                {formatSize(file.size)}
              </div>
            </div>
            {!isUploading && (
              <button
                onClick={() => setFile(null)}
                style={{
                  padding: '0.25rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'hsl(var(--text-muted))',
                }}
              >
                <X size={16} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload button */}
      {file && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleSubmit}
          disabled={isUploading}
          id="upload-resume-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.875rem',
            borderRadius: 'var(--radius-lg)',
            fontWeight: 600,
            fontSize: '0.9375rem',
            color: 'white',
            background: isUploading
              ? 'hsl(var(--text-muted))'
              : 'var(--gradient-brand)',
            border: 'none',
            cursor: isUploading ? 'not-allowed' : 'pointer',
            boxShadow: isUploading ? 'none' : 'var(--shadow-glow)',
            transition: 'all var(--transition-base)',
            width: '100%',
          }}
        >
          {isUploading ? (
            <>
              <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
              Uploading & Parsing...
            </>
          ) : (
            <>
              <CheckCircle2 size={16} />
              Upload & Parse Resume
            </>
          )}
        </motion.button>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
