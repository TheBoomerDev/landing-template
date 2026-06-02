export function getLanguageFromUrl(pathname: string): 'en' | 'es' {
  const first = pathname.split('/')[1]
  if (first === 'es') return 'es'
  return 'en'
}

export function alternateHrefLangs(base: string): { en: string; es: string; xDefault: string } {
  const normalized = base.replace(/\/$/, '')
  return {
    en: `${normalized}`,
    es: `${normalized}/es`,
    xDefault: normalized
  }
}
