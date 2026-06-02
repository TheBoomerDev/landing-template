import { defineCollection, z } from 'astro:content'

const planSchema = z.object({
  name: z.string(),
  price: z.string(),
  cta: z.string(),
  features: z.array(z.string()),
  featured: z.boolean().optional()
})

const faqItemSchema = z.object({
  q: z.string(),
  a: z.string()
})

const docItemSchema = z.object({
  href: z.string(),
  label: z.string()
})

const featureItemSchema = z.object({
  title: z.string(),
  body: z.string()
})

const landingSchema = z.object({
  locale: z.enum(['en', 'es']),
  brand: z.string().default('Brand'),
  title: z.string(),
  description: z.string(),
  hero: z.object({
    kicker: z.string(),
    title: z.string(),
    body: z.string(),
    cta: z.string(),
    secondary: z.string()
  }),
  featuresTitle: z.string(),
  features: z.array(featureItemSchema),
  pricing: z.object({
    title: z.string(),
    kicker: z.string(),
    currency: z.string().default('EUR'),
    plans: z.array(planSchema)
  }),
  faq: z.object({
    title: z.string(),
    items: z.array(faqItemSchema)
  }),
  docsTitle: z.string(),
  docs: z.array(docItemSchema),
  accent: z.string().default('#1d4ed8'),
  publishedAt: z.coerce.date().optional()
})

export const collections = {
  landings: defineCollection({
    type: 'content',
    schema: landingSchema
  })
}

export type LandingFrontmatter = z.infer<typeof landingSchema>
