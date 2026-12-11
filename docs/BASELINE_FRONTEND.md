# Frontend Baseline Snapshot

- **Repository**: `w3lalitsaini/Devfolio` (`main` @ `a634ba2`)
- **Stack**: React 19, Vite 7, Tailwind CSS 4, React Router 6, Framer Motion, `html2pdf.js`, Vitest, Playwright.
- **Existing Templates**: `template1` (Forma / Studio), `template2` (Index / Systems), `template3` (Fieldnotes / Editorial), `template4` (Archive / Objects).
- **Existing Vercel Routing**: `vercel.json` rewrites `/p/:slug` -> `/api/portfolio-meta?slug=:slug` and `/:path*` -> `/index.html`.
- **Baseline Checks**: ESLint 0 errors, Vitest 6/6 passed, Playwright E2E 1/1 passed.
