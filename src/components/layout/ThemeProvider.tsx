'use client'
import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'system' | 'light' | 'dark'

const light = {
  '--background': '0 0% 100%',
  '--foreground': '224 71.4% 4.1%',
  '--primary': '220.9 39.3% 11%',
  '--primary-foreground': '210 20% 98%',
  '--secondary': '220 14.3% 95.9%',
  '--secondary-foreground': '220.9 39.3% 11%',
  '--muted': '220 14.3% 95.9%',
  '--muted-foreground': '220 8.9% 46.1%',
  '--accent': '220 14.3% 95.9%',
  '--accent-foreground': '220.9 39.3% 11%',
  '--border': '220 13.4% 90.9%',
  '--input': '220 13.4% 90.9%',
  '--ring': '224 71.4% 4.1%'
} as const

const dark = {
  '--background': '224 71.4% 4.1%',
  '--foreground': '210 20% 98%',
  '--primary': '210 20% 98%',
  '--primary-foreground': '220.9 39.3% 11%',
  '--secondary': '215 27.9% 16.9%',
  '--secondary-foreground': '210 20% 98%',
  '--muted': '215 27.9% 16.9%',
  '--muted-foreground': '217.9 10.6% 64.9%',
  '--accent': '215 27.9% 16.9%',
  '--accent-foreground': '210 20% 98%',
  '--border': '215 27.9% 16.9%',
  '--input': '215 27.9% 16.9%',
  '--ring': '212.7 26.8% 83.9%'
} as const

type ThemeContextValue = {
  theme: Theme
  resolved: 'light' | 'dark'
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}

export type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
}

export function ThemeProvider({ children, defaultTheme = 'system' }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [resolved, setResolved] = useState<'light' | 'dark'>('light')
  const [mounted, setMounted] = useState(false)

  const computeResolved = (next: Theme) => {
    if (next === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return next
  }

  useEffect(() => {
    const stored = (typeof window !== 'undefined' && window.localStorage.getItem('theme')) as Theme | null
    if (stored) setTheme(stored)
    const initial = computeResolved(stored || defaultTheme)
    setResolved(initial)
    setMounted(true)
  }, [defaultTheme])

  useEffect(() => {
    if (!mounted) return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const listener = () => {
      if (theme === 'system') setResolved(computeResolved('system'))
    }
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [theme, mounted])

  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    root.setAttribute('data-theme', resolved)
    const colors = resolved === 'dark' ? dark : light
    Object.entries(colors).forEach(([key, value]) => root.style.setProperty(key, value))
  }, [resolved, mounted])

  const changeTheme = (next: Theme) => {
    setTheme(next)
    if (typeof window !== 'undefined') window.localStorage.setItem('theme', next)
  }

  if (!mounted) return null

  return (
    <ThemeContext.Provider value={{ theme, resolved, setTheme: changeTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
