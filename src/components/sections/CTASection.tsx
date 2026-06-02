'use client'
import { useState } from 'react'
import { useTheme } from '../layout/ThemeProvider.tsx'

const demoSteps = [
  { title: 'Describe', body: 'Use plain language to describe what you want to generate.' },
  { title: 'Generate', body: 'The model returns a draft you can review and edit inline.' },
  { title: 'Publish', body: 'Ship the final copy in one click with built-in SEO hints.' }
]

export type CTASectionProps = {
  className?: string
}

export default function CTASection({ className = '' }: CTASectionProps) {
  const [step, setStep] = useState(0)
  const { theme, setTheme } = useTheme()

  return (
    <section aria-labelledby="cta-title" className={`mx-auto max-w-6xl px-4 py-16 ${className}`}>
      <h2 id="cta-title" className="text-2xl font-bold">Ship this page faster</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <div className="flex gap-2">
            {demoSteps.map((item, i) => (
              <button key={item.title} type="button" onClick={() => setStep(i)} aria-pressed={step === i} className="h-9 rounded-full border border-[color:var(--border)] px-4 text-xs font-semibold transition hover:border-[color:var(--primary)]">
                {item.title}
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--muted)]/40 p-5">
            <h3 className="text-sm font-semibold">{demoSteps[step].title}</h3>
            <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{demoSteps[step].body}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--muted)]/40 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Live preferences</span>
            <span className="text-xs text-[color:var(--muted-foreground)]">theme: {theme}</span>
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" className={`rounded-full border border-[color:var(--border)] px-3 py-1 text-xs ${theme === 'light' ? 'border-[color:var(--primary)]' : ''}`} onClick={() => setTheme('light')}>Light</button>
            <button type="button" className={`rounded-full border border-[color:var(--border)] px-3 py-1 text-xs ${theme === 'dark' ? 'border-[color:var(--primary)]' : ''}`} onClick={() => setTheme('dark')}>Dark</button>
            <button type="button" className={`rounded-full border border-[color:var(--border)] px-3 py-1 text-xs ${theme === 'system' ? 'border-[color:var(--primary)]' : ''}`} onClick={() => setTheme('system')}>System</button>
          </div>
          <p className="mt-3 text-xs text-[color:var(--muted-foreground)]">Sync props as you edit the hero, pricing and FAQ.</p>
        </div>
      </div>
      <div className="mt-10">
        <a href="#start" className="inline-flex h-12 items-center rounded-full bg-[color:var(--primary)] px-6 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)]">
          Start editing this page
        </a>
      </div>
    </section>
  )
}
