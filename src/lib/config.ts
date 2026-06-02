export const siteConfig = {
  site: 'https://example.com',
  defaultLocale: 'en',
  locales: ['en', 'es'] as const,
  languages: {
    en: { label: 'English', labelEn: 'English' },
    es: { label: 'Español', labelEn: 'Spanish' }
  }
} as const

export type SiteContent = {
  defaultTitle: string
  defaultDescription: string
  defaultImage: string
  organizationName: string
}

export type BaseDocument = {
  title: string
  description: string
  canonical: string
  locale: 'en' | 'es'
  image?: string
}

export function seoDefaults(base: BaseDocument) {
  return {
    title: base.title,
    description: base.description,
    canonical: base.canonical,
    openGraph: {
      title: base.title,
      description: base.description,
      url: base.canonical,
      siteName: base.title,
      images: base.image ? [{ url: base.image, alt: base.title }] : undefined,
      locale: base.locale === 'es' ? 'es_ES' : 'en_US'
    },
    twitter: {
      card: 'summary_large_image',
      title: base.title,
      description: base.description,
      images: base.image ? [base.image] : undefined
    }
  }
}
