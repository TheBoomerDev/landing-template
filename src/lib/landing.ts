export const siteUrl = 'https://example.com'

export const landing = {
  en: {
    title: 'Brand — Ship 10K landing pages',
    description: 'Theme switch, ES/EN, Remotion hero, schema.org and semantic HTML in production.',
    hero: {
      kicker: 'AI-First • SEO SSR-ready',
      title: 'Ship 10K landing pages',
      body: 'Theme switch, ES/EN, Remotion hero, schema.org and semantic HTML included.',
      cta: 'Start now',
      secondary: 'Documentation'
    },
    featuresTitle: 'Features',
    features: [
      { title: 'Theme', body: 'System, dark, light.' },
      { title: 'i18n', body: 'EN/ES with hreflang.' },
      { title: 'Remotion', body: 'Hero animation as a real Remotion composition.' }
    ],
    pricing: {
      title: 'Pricing',
      kicker: 'Plans that scale with you',
      currency: 'EUR',
      plans: [
        { name: 'Starter', price: '€0', cta: 'Start free', features: ['1 site', 'Remotion hero', 'Theme switch'] },
        { name: 'Pro', price: '€49', cta: 'Buy Pro', featured: true, features: ['10 sites', 'i18n EN/ES', 'Schema.org', 'Priority support'] },
        { name: 'Scale', price: '€199', cta: 'Talk to sales', features: ['Unlimited sites', 'Custom Remotion', 'SLA 99.9%', 'Dedicated CSM'] }
      ]
    },
    faq: {
      title: 'FAQ',
      items: [
        { q: 'Is the source available?', a: 'Yes, the template is open-source and self-hostable.' },
        { q: 'How does the theme switch work?', a: 'A React provider sets CSS variables on the root element; the rest is plain CSS.' },
        { q: 'Can I render the Remotion hero as a video?', a: 'Yes — `npm run remotion:render` produces an MP4 from the same composition.' }
      ]
    },
    docsTitle: 'Docs',
    docs: [
      { href: '#install', label: 'Install' },
      { href: '#deploy', label: 'Deploy' },
      { href: '#configure', label: 'Configure' }
    ]
  },
  es: {
    title: 'Brand — 10K landings en producción',
    description: 'Theme switch, ES/EN, hero Remotion, schema.org y HTML semántico de serie.',
    hero: {
      kicker: 'AI-First • SEO SSR-ready',
      title: 'Landing de 10K€ en producción',
      body: 'Theme switch, ES/EN, hero Remotion, schema.org y HTML semántico de serie.',
      cta: 'Empieza ya',
      secondary: 'Documentación'
    },
    featuresTitle: 'Características',
    features: [
      { title: 'Tema', body: 'Sistema, oscuro, claro.' },
      { title: 'i18n', body: 'EN/ES con hreflang.' },
      { title: 'Remotion', body: 'Hero animado con composición Remotion real.' }
    ],
    pricing: {
      title: 'Precios',
      kicker: 'Planes que escalan contigo',
      currency: 'EUR',
      plans: [
        { name: 'Starter', price: '€0', cta: 'Empezar gratis', features: ['1 sitio', 'Hero Remotion', 'Theme switch'] },
        { name: 'Pro', price: '€49', cta: 'Comprar Pro', featured: true, features: ['10 sitios', 'i18n EN/ES', 'Schema.org', 'Soporte prioritario'] },
        { name: 'Scale', price: '€199', cta: 'Hablar con ventas', features: ['Sitios ilimitados', 'Remotion a medida', 'SLA 99,9%', 'CSM dedicado'] }
      ]
    },
    faq: {
      title: 'Preguntas',
      items: [
        { q: '¿El código fuente está disponible?', a: 'Sí, la plantilla es open-source y auto-hospedable.' },
        { q: '¿Cómo funciona el theme switch?', a: 'Un provider React define variables CSS en el elemento raíz; el resto es CSS plano.' },
        { q: '¿Puedo renderizar el hero Remotion como vídeo?', a: 'Sí — `npm run remotion:render` produce un MP4 desde la misma composición.' }
      ]
    },
    docsTitle: 'Docs',
    docs: [
      { href: '#install', label: 'Instalar' },
      { href: '#deploy', label: 'Desplegar' },
      { href: '#configure', label: 'Configurar' }
    ]
  }
} as const

export type Locale = keyof typeof landing

export const headerFor = (lang: Locale) => ({
  brand: { en: 'Brand', es: 'Brand' },
  cta: landing[lang].hero.cta,
  items: [
    { href: '#features', label: { en: landing.en.featuresTitle, es: landing.es.featuresTitle } },
    { href: '#pricing', label: { en: landing.en.pricing.title, es: landing.es.pricing.title } },
    { href: '#docs', label: { en: landing.en.docsTitle, es: landing.es.docsTitle } }
  ]
})

export const pathFor = (lang: Locale) => (lang === 'es' ? '/es/' : '/')
