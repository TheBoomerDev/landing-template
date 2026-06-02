'use client'
import { useTheme } from './ThemeProvider'

export type ThemeSwitchProps = {
  className?: string
}

export default function ThemeSwitch({ className }: ThemeSwitchProps) {
  const { theme, setTheme } = useTheme()
  const cycle = () => setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light')

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label="Toggle theme"
      title={`Theme: ${theme}`}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--border)] text-sm transition hover:border-[color:var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] ${className ?? ''}`}
    >
      {theme === 'light' && <span aria-hidden="true">☀</span>}
      {theme === 'dark' && <span aria-hidden="true">☾</span>}
      {theme === 'system' && <span aria-hidden="true">◐</span>}
      <span className="sr-only">Current theme: {theme}</span>
    </button>
  )
}
