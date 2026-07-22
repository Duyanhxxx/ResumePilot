import Link from 'next/link'
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import { ArrowRight, Sparkles, FileText, Target, MessageSquare } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-base text-text-primary overflow-hidden">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border-default bg-bg-base/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[linear-gradient(135deg,hsl(var(--brand-primary)),hsl(var(--brand-accent)))] flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">ResumePilot</span>
        </div>
        
        <nav className="flex items-center gap-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
                Log in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="text-sm font-semibold bg-text-primary text-bg-base px-4 py-2 rounded-full hover:bg-text-secondary transition-all shadow-sm">
                Get Started
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <Link 
              href="/dashboard"
              className="text-sm font-semibold bg-bg-muted text-text-primary px-4 py-2 rounded-full hover:bg-border-default transition-all"
            >
              Dashboard
            </Link>
            <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: "w-9 h-9" } }} />
          </SignedIn>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium border border-brand-primary/20">
            <Sparkles size={14} />
            <span>AI-Powered Career Assistant</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-balance leading-[1.1]">
            Land your dream job with <br />
            <span className="text-transparent bg-clip-text bg-[linear-gradient(135deg,hsl(var(--brand-primary)),hsl(var(--brand-accent)))]">
              ResumePilot AI
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl text-balance leading-relaxed">
            Optimize your resume, beat ATS systems, generate personalized cover letters, and master interviews with our advanced AI career coach.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="flex items-center gap-2 bg-[linear-gradient(135deg,hsl(var(--brand-primary)),hsl(var(--brand-accent)))] text-white px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-brand-primary/25">
                  Start Optimizing Now
                  <ArrowRight size={18} />
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link 
                href="/dashboard"
                className="flex items-center gap-2 bg-[linear-gradient(135deg,hsl(var(--brand-primary)),hsl(var(--brand-accent)))] text-white px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-brand-primary/25"
              >
                Go to Dashboard
                <ArrowRight size={18} />
              </Link>
            </SignedIn>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-32 text-left">
          <div className="p-6 rounded-2xl bg-bg-subtle border border-border-default/50 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center">
              <FileText size={24} />
            </div>
            <h3 className="text-xl font-semibold">Resume Optimization</h3>
            <p className="text-text-secondary">Get brutally honest, actionable feedback on your resume tailored to your target role.</p>
          </div>
          <div className="p-6 rounded-2xl bg-bg-subtle border border-border-default/50 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-secondary/10 text-brand-secondary flex items-center justify-center">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-semibold">ATS Scanning</h3>
            <p className="text-text-secondary">Analyze your resume against job descriptions to discover missing keywords and skill gaps.</p>
          </div>
          <div className="p-6 rounded-2xl bg-bg-subtle border border-border-default/50 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center">
              <MessageSquare size={24} />
            </div>
            <h3 className="text-xl font-semibold">Mock Interviews</h3>
            <p className="text-text-secondary">Practice with AI-generated interview questions customized to your exact experience.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
