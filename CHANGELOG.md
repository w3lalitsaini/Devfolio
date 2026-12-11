# Devfolio — Changelog

## Production Transformation Release
### Frontend (`Devfolio`)
- Redesigned `Navbar` and `Footer` with full product navigation, Lalit Saini's portfolio (`https://w3lalit.vercel.app/`), and Custom Website Development CTA.
- Expanded `Home` and `Landing` with interactive Portfolio/Resume product preview, Product Showcase, 4-step workflow, Template Showcase with live thumbnails, 10-feature grid, Who Is It For, Why Devfolio, Pricing summary, Custom Website Development callout, 8-item FAQ, and Final CTA.
- Added `/custom-website-development` page with services, tech stack, portfolio link, 5-step process, and validated Project Inquiry Form.
- Upgraded `/templates`, `/templates/resume`, and `/templates/website` with `LiveTemplateThumbnail` miniature previews, 9 filter pills, search, sorting, and an accessible Preview modal.
- Enhanced Resume & Website Builders with in-editor template switching, section jump nav, entry reordering (`↑`/`↓`), website accent color swatches, local autosave, copy-link button, and mobile Edit/Preview toggle.
- Added `usePageMeta` SEO hook, updated `sitemap.xml`, and added `React.lazy` route code-splitting.
- Added `Inquiries` tab to `Admin` console.

### Backend (`Devfolio-backend`)
- Added `Inquiry` Mongoose model (`src/models/Inquiry.js`) and Zod schema (`src/validation/inquiry.js`).
- Added `POST /api/public/inquiries` with rate limiting, honeypot spam check, 10-minute duplicate guard, and optional owner email notification.
- Added `/api/admin/inquiries` (`GET`, `PATCH`, `DELETE`) and inquiry count in `/api/admin/overview`.
- Added explicit `theme.accent` hex validation in `src/validation/portfolioContent.js`.
- Added regression tests for inquiry validation and theme accent validation in `tests/security.test.js`.
