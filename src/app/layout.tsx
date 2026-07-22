// src/app/layout.tsx
// Root layout — wraps the entire app with providers.

import type { Metadata, Viewport } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { dark } from '@clerk/themes'
import { ThemeProvider } from '@/shared/components/providers/theme-provider'
import { QueryProvider } from '@/shared/components/providers/query-provider'
import { Toaster } from 'sonner'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'ResumePilot AI — Your AI Career Assistant',
    template: '%s | ResumePilot AI',
  },
  description:
    'Optimize your resume, beat ATS systems, generate cover letters, and prepare for interviews with the power of Gemini AI.',
  keywords: [
    'resume optimizer',
    'ATS checker',
    'cover letter generator',
    'AI career assistant',
    'interview preparation',
    'job search',
  ],
  authors: [{ name: 'ResumePilot AI' }],
  creator: 'ResumePilot AI',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'ResumePilot AI — Your AI Career Assistant',
    description: 'Land your dream job with AI-powered resume optimization and career tools.',
    siteName: 'ResumePilot AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ResumePilot AI — Your AI Career Assistant',
    description: 'Land your dream job with AI-powered resume optimization and career tools.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0f1e' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="min-h-screen bg-bg-base text-text-primary antialiased flex flex-col">
        <ClerkProvider appearance={{ baseTheme: dark }}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange={false}
          >
            <QueryProvider>
              {children}
              <Toaster
                position="bottom-right"
                toastOptions={{
                  style: {
                    background: 'hsl(var(--bg-card))',
                    color: 'hsl(var(--text-primary))',
                    border: '1px solid hsl(var(--border-default))',
                    borderRadius: 'var(--radius-lg)',
                  },
                }}
                richColors
              />
            </QueryProvider>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
