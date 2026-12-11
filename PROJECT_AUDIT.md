# Devfolio — Project Audit

## Baseline State
- **Frontend**: React 19, Vite 7, Tailwind CSS v4, Framer Motion, React Router v6, `html2pdf.js`, `@fontsource/poppins`.
- **Backend**: Node.js >=20.19, Express 4.21, MongoDB + Mongoose 9, JWT (`httpOnly` cookie), Zod v4, Helmet, CORS, rate limiting, Nodemailer/Brevo, Cloudinary, Razorpay.

## Key Gaps Identified
1. **Homepage & Conversion Flow**: Homepage was brief and hotlinked an external Unsplash photo in the hero instead of showing real product previews. Lacked dedicated Product Showcase, Features grid, Audience section, Why Devfolio, Pricing overview, and expanded FAQ.
2. **Header & Footer**: Navbar only linked 3 items; Footer lacked Lalit Saini's portfolio link (`https://w3lalit.vercel.app/`) and a Custom Website Development CTA.
3. **Custom Website Development**: No dedicated `/custom-website-development` page, no backend inquiry model/endpoint, and no Admin inquiry management tab.
4. **Template Gallery**: Lacked `/templates/resume` and `/templates/website` routes, category/role filters, sorting, live miniature rendered thumbnails, and a pre-editor Preview modal.
5. **Resume & Website Builders**: Lacked in-editor template switching, section jump navigation, entry reordering, website accent color customization, local autosave, and mobile Edit/Preview tabs.
6. **SEO & Code Splitting**: Needed per-route metadata/canonical/OG management (`usePageMeta`), updated `sitemap.xml`, and route-level lazy loading.
