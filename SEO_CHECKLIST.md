# Devfolio — SEO Checklist

- [x] Unique `<title>` and `<meta name="description">` per public route via `usePageMeta` (`src/lib/seo.js`)
- [x] Canonical `<link rel="canonical">` updated per route (including `/p/:slug`)
- [x] Open Graph (`og:title`, `og:description`, `og:url`, `og:type`) and Twitter Card metadata
- [x] **Crawler-compatible `/p/:slug` metadata**: Vercel serverless function `api/portfolio-meta.js` + `vercel.json` rewrite injects portfolio `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter Cards, and JSON-LD directly into served HTML (verified via `src/test/seo-meta.test.js`).
- [x] Updated `public/sitemap.xml` with all public routes
- [x] `public/robots.txt` disallowing private app routes (`/dashboard`, `/account`, `/admin`, `/create/`, auth routes)
- [x] Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
