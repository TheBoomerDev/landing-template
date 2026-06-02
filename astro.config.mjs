import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://theboomer.dev'

export default defineConfig({
  site: siteUrl,
  integrations: [
    sitemap(),
    react(),
    tailwind({ applyBaseStyles: false })
  ],
  output: 'static',
  build: { format: 'directory' },
  vite: {
    ssr: {
      noExternal: ['@remotion/player', 'remotion']
    }
  }
})
