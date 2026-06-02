export const baseContent = {
  nav: {
    home: { en: 'Home', es: 'Inicio' },
    features: { en: 'Features', es: 'Características' },
    pricing: { en: 'Pricing', es: 'Precios' },
    docs: { en: 'Docs', es: 'Docs' },
    cta: { en: 'Get Started', es: 'Comenzar' }
  },
  hero: {
    kicker: { en: '{project} — Open {category}', es: '{project} — {category} abierto' },
    title: { en: '{title}', es: '{title}' },
    subtitle: {
      en: '{subtitle}',
      es: '{subtitle}'
    },
    cta: { en: 'Start for free', es: 'Empieza gratis' },
    secondary: { en: 'View documentation', es: 'Ver documentación' },
    trustLine: { en: 'No credit card required • 14-day trial', es: 'Sin tarjeta • 14 días gratis' }
  },
  pain: {
    title: { en: 'Stop losing time with {pain}', es: 'Deja de perder tiempo con {pain}' },
    items: []
  },
  proof: {
    metricPrefix: '',
    metricSuffix: ''
  }
}

export type ContentSchema = typeof baseContent
export type ContentKey = keyof typeof baseContent
export type Locale = 'en' | 'es'
