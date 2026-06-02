# Landing Template

Astro 4 landing template with Remotion hero, i18n (EN/ES), content collections, schema.org and semantic HTML. Production-ready, deployed to Cloudflare Pages.

## Stack

- **Astro 4** — static site generator, zero JS by default
- **React 18** — for interactive components (Remotion Player, theme switch, CTA demo)
- **Remotion 4** — real animated hero (Player in browser, CLI for MP4 export)
- **Tailwind CSS 3** — utility CSS with design tokens via CSS variables
- **@astrojs/sitemap** — auto-generated sitemap-index.xml
- **Content collections** — data-driven landings from `src/content/landings/*.md`

## Production checklist (auto-audited on build)

- One `<h1>` per page, inside `<main>`
- Canonical URL + hreflang (en, es, x-default)
- Open Graph + Twitter Card with image
- JSON-LD: WebSite + Organization + (BreadcrumbList, Product, FAQPage as applicable)
- Semantic HTML: `header`, `nav aria-label`, `main`, `section[aria-labelledby]`, `article`, `footer`, `figure/figcaption`, `details/summary`, `small`
- Skip link, focus-visible rings, `prefers-reduced-motion` respected
- Theme sync inline (no FOUC)
- System font stack (zero CLS, no Google Fonts)
- Security headers via `_headers` (CSP, HSTS, X-Frame-Options, etc.)
- Cache-Control on `_astro/*`, `favicon.svg`, `og/*` (1 year, immutable)
- Mobile-first responsive (320px / 768px / 1280px)

## Project structure

```
src/
  layouts/Page.astro                # Document shell: head, skip link, header, main, footer, JSON-LD
  components/
    hero/RemotionHero.tsx           # <Player> wrapper, prefers-reduced-motion aware
    hero/HeroComposition.tsx        # Remotion composition (used by Player AND CLI)
    sections/Landing.astro          # Shared body (hero, features, pricing, docs, faq, cta)
    sections/CTASection.tsx         # Theme switcher demo
    seo/PricingTable.astro          # Product schema.org, article/h3/ul
    seo/FaqAccordion.astro          # FAQPage schema.org, details/summary/h3
    layout/SiteHeader.tsx           # nav aria-label="Main"
    layout/SiteFooter.astro         # nav groups, <small> for legal
    layout/ThemeProvider.tsx        # light/dark inline (no external import)
    layout/ThemeSwitch.tsx          # aria-label, sr-only
  content/
    config.ts                       # zod schema for landings
    landings/brand.md               # EN sample
    landings/marca.md               # ES sample
  lib/
    landing.ts                      # i18n data, headerFor(), pathFor()
  pages/
    index.astro                     # / (EN)
    es/index.astro                  # /es/ (ES)
    landings/[slug].astro           # /landings/:slug (data-driven from content collection)
  styles/global.css                 # CSS variables for :root and .dark
remotion/
  index.ts                          # registerRoot
  Root.tsx                          # Composition registry
  remotion.config.ts                # CLI config
  webpack-override.ts               # path aliases
public/
  favicon.svg                       # Brand mark
  manifest.webmanifest              # PWA manifest
  robots.txt                        # Sitemap reference
  _headers                          # Cloudflare Pages security headers
  og/default.svg                    # 1200x630 OG image
  theme-sync.js                     # Legacy theme sync (Page.astro uses inline version)
tailwind.config.mjs                 # Content paths + extended color tokens
.github/workflows/deploy.yml        # CI: build + deploy to Cloudflare Pages
```

## Commands

```bash
npm install                  # Install deps
npm run dev                  # Dev server (http://localhost:4321)
npm run build                # Static build → dist/
npm run preview              # Preview built site
npm run remotion:render      # Export hero as MP4 → out/hero.mp4
```

## Adding a new landing

Create `src/content/landings/my-landing.md` with the frontmatter schema from `src/content/config.ts`. The page auto-generates at `/landings/my-landing/`.

## Deploy

Cloudflare Pages, auto-deployed on push to `main` via GitHub Actions (`.github/workflows/deploy.yml`).

Required secrets in GitHub repo settings:
- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with Pages:Edit
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID
- `vars.PUBLIC_SITE_URL` — e.g. `https://theboomer.dev`

## i18n

Two manual routes: `src/pages/index.astro` (EN, default) and `src/pages/es/index.astro` (ES). Shared content in `src/lib/landing.ts`. Hreflang tags in `<head>` point to the canonical URL of each locale.

## Remotion

The hero plays a real Remotion composition in the browser via `<Player>` from `@remotion/player`. The same composition is registered with the Remotion CLI in `remotion/Root.tsx`, so `npm run remotion:render` produces a 6-second MP4 at 1280x720 / 30fps.

`prefers-reduced-motion: reduce` disables autoplay/loop and shows playback controls.
