# Devfolio — SEO Checklist

- [x] Unique `<title>` and `<meta name="description">` per public route via `usePageMeta` (`src/lib/seo.js`)
- [x] Canonical `<link rel="canonical">` updated per route (including `/p/:slug`)
- [x] Open Graph (`og:title`, `og:description`, `og:url`, `og:type`) and Twitter Card metadata
- [x] Updated `public/sitemap.xml` with `/`, `/templates`, `/templates/resume`, `/templates/website`, `/custom-website-development`, `/service`, `/pricing`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms`, `/cookies`
- [x] `public/robots.txt` disallowing private app routes (`/dashboard`, `/account`, `/admin`, `/create/`, auth routes)
- [x] Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- [ ] **P1 Follow-up**: Add edge/server prerendering or dynamic meta injection for `/p/:slug` social crawlers that do not execute client-side JS.
