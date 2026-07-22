'use client'

// src/features/resume/components/ResumeVersionList.tsx
import { motion } from 'framer-motion'
import { FileText, Clock, ChevronRight } from 'lucide-react'

interface Version {
  id: string
  versionNumber: number
  fileName: string
  createdAt: Date
  review: { overallScore: number; atsScore: number } | null
}

interface Resume {
  id: string
  versions: Version[]
}

interface Props {
  resumes: Resume[]
  selectedVersionId: string | null
  onSelectVersion: (id: string) => void
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444'
  return (
    <div
      style={{
        padding: '0.2rem 0.5rem',
        borderRadius: 'var(--radius-sm)',
        background: `${color}18`,
        border: `1px solid ${color}40`,
        fontSize: '0.75rem',
        fontWeight: 700,
        color,
      }}
    >
      {score}
    </div>
  )
}

export function ResumeVersionList({ resumes, selectedVersionId, onSelectVersion }: Props) {
  const allVersions = resumes.flatMap((r) =>
    r.versions.map((v) => ({ ...v, resumeId: r.id })),
  ).sort((a, b) => b.versionNumber - a.versionNumber)

  if (allVersions.length === 0) {
    return (
      <div
        style={{
          padding: '2rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px dashed hsl(var(--border-default))',
          textAlign: 'center',
          color: 'hsl(var(--text-muted))',
          fontSize: '0.875rem',
        }}
      >
        No versions yet. Upload a resume to get started.
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {allVersions.map((version, i) => {
        const isSelected = version.id === selectedVersionId
        return (
          <motion.button
            key={version.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelectVersion(version.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.875rem',
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-lg)',
              background: isSelected
                ? 'hsl(var(--brand-primary) / 0.08)'
                : 'hsl(var(--bg-card))',
              border: `1px solid ${isSelected ? 'hsl(var(--brand-primary) / 0.4)' : 'hsl(var(--border-default))'}`,
              cursor: 'pointer',
              textAlign: 'left',
              width: '100%',
              transition: 'all var(--transition-fast)',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-md)',
                background: isSelected
                  ? 'hsl(var(--brand-primary) / 0.15)'
                  : 'hsl(var(--bg-muted))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FileText
                size={18}
                color={isSelected ? 'hsl(var(--brand-primary))' : 'hsl(var(--text-muted))'}
              />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.25rem',
                }}
              >
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    color: 'hsl(var(--text-primary))',
                  }}
                >
                  v{version.versionNumber}
                </span>
                {version.review && (
                  <ScoreBadge score={version.review.overallScore} />
                )}
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'hsl(var(--text-muted))',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {version.fileName}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  marginTop: '0.25rem',
                  fontSize: '0.75rem',
                  color: 'hsl(var(--text-muted))',
                }}
              >
                <Clock size={11} />
                {new Date(version.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            </div>

            <ChevronRight
              size={16}
              color={isSelected ? 'hsl(var(--brand-primary))' : 'hsl(var(--text-muted))'}
            />
          </motion.button>
        )
      })}
    </div>
  )
}
