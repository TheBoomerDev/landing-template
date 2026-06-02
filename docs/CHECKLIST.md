# SEO, Accesibilidad y Rendimiento

## Reglas SEO (no negociables)
- **One H1 por página**, siempre dentro de `<main>`.
- **Canonical URL** en `<link rel="canonical">`.
- **OG completa**: title, description, url, site_name, image, locale, type=website.
- **Twitter Card**: summary_large_image.
- **JSON-LD mínimo**: `WebSite` + `Organization` + `BreadcrumbList` (si hay ruta).

## HTML Semántico Obligatorio
- `<header>` para cabecera, `<main>` para contenido, `<footer>` para pie.
- `<section>` con `aria-labelledby` apuntando al `<h2>`.
- `<nav aria-label="Main">` para navegación principal.
- `<button>` para acciones, `<a>` para navegación.
- Formularios con `<label>` explícito + `aria-describedby` para errores.
- Imágenes: `alt` descriptivo o `alt=""` si son decorativas.

## Accesibilidad (WCAG 2.1 AA)
- Contraste mínimo: 4.5:1 texto normal, 3:1 texto grande.
- Focus visible en todos los controles interactivos.
- Skip link al `<main>` en la primera focalización.
- `lang` y `dir` en `<html>`.
- Respetar `prefers-reduced-motion`.
- Respetar `prefers-contrast`.
- Responsive desde 320px (mobile first).

## AI-First / LLM-Optimized
- Estructura de encabezados lógica: H1 → H2 → H3, sin saltos.
- Frases cortas y verbo activo.
- Listas con significado completo (no solo viñetas decorativas).
- Datos estructurados: precio, disponibilidad, valoración.
- Evitar contenido generado con plantillas vacías.

## Rendimiento / Vitals objetivo
- LCP < 2.5s (hero above the fold con imagen o vídeo optimizado).
- FID < 100ms (JS mínimo en ruta crítica).
- CLS = 0 (sin imágenes sin dimensiones, sin banners que empujan layout).
- No usar Google Fonts externas (font stack del sistema: SF/Segoe/Roboto/Helvetica/Arial).
- Imágenes en next-gen (WebP/AVIF) y `loading="lazy"` excepto LCP.
- CSS crítico inline, resto asíncrono.

## Internacionalización (i18n)
- Caso base: `/` y `/es` comparten misma plantilla.
- `html lang="en"` o `html lang="es"`.
- Hreflang en todas las páginas: `x-default`, `en`, `es`.
- Formato de fechas y números según locale.

## Schema.org Recomendado por página
- **Home**: `WebSite` + `Organization` + `WebPage`.
- **Producto**: `SoftwareApplication` o `Product`.
- **Precio**: `Offer` con `price`, `priceCurrency`.
- **Artículos**: `Article` o `BlogPosting`.
- **FAQ**: `FAQPage`.

## Checklist Pre-build
- [ ] H1 único y relevante
- [ ] Title < 60 chars, Description 150-160 chars
- [ ] Canonical + OG + Twitter Card
- [ ] JSON-LD presente
- [ ] HTML semántico validado (W3C)
- [ ] Lighthouse SEO > 90, Accessibility > 90, Performance > 90
- [ ] MobileFirst verificado en 320px, 768px, 1280px
- [ ] Prefers-reduced-motion respetado
- [ ] i18n sincronizado
