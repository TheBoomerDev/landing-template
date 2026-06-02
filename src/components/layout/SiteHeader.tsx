import { getLanguageFromUrl, alternateHrefLangs } from '../../lib/i18n.ts'
import { siteConfig } from '../../lib/config.ts'

export type NavItem = {
  href: string
  label: { en: string; es: string }
  newTab?: boolean
}

export type SiteHeaderProps = {
  brand: { en: string; es: string }
  cta: { en: string; es: string }
  items: NavItem[]
}

const lang = getLanguageFromUrl('/')
const t = (item: { en: string; es: string }) => (lang === 'es' ? item.es : item.en)

export function SiteHeader({ brand, cta, items }: SiteHeaderProps) {
  const home = `/${lang === 'es' ? 'es' : ''}`
  const hrefLangs = alternateHrefLangs(siteConfig.site)

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--background)]/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:px-3 focus:py-2 focus:text-sm focus:font-semibold">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href={home} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)]" aria-label={`${t(brand)} home`}>
          <span className="text-lg font-black tracking-tight">{t(brand)}</span>
        </a>
        <nav aria-label="Main" className="hidden gap-6 text-sm md:flex">
          {items.map((item) => (
            <a key={item.href} href={`${home}${item.href.replace(/^\//, '')}`} className="text-[color:var(--muted-foreground)] transition hover:text-foreground">
              {t(item.label)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitcher current={lang} hrefLangs={hrefLangs} />
          <a href="#pricing" className="inline-flex h-10 items-center rounded-full bg-[color:var(--primary)] px-5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)]">
            {t(cta)}
          </a>
        </div>
      </div>
    </header>
  )
}

export type LangSwitcherProps = {
  current: 'en' | 'es'
  hrefLangs: { en: string; es: string; xDefault: string }
}

function LangSwitcher({ current, hrefLangs }: LangSwitcherProps) {
  const labels = { en: 'English', es: 'Español' }
  const next = current === 'es' ? 'en' : 'es'
  const nextHref = current === 'es' ? hrefLangs.en : hrefLangs.es
  return (
    <a href={nextHref} aria-label={`Switch to ${labels[next]}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--border)] text-xs font-bold transition hover:border-[color:var(--primary)]">
      {next.toUpperCase()}
    </a>
  )
}
