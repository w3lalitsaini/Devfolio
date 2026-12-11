/* global process */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const DEFAULT_API_URL = 'https://devfolio-backend-fq11.onrender.com';
const DEFAULT_SITE_URL = 'https://devfolio-saas.vercel.app';

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function injectPortfolioMeta(html, portfolio, slug, siteUrl = DEFAULT_SITE_URL) {
  const cleanSiteUrl = siteUrl.replace(/\/$/, '');
  const cleanSlug = encodeURIComponent(String(portfolio?.slug || slug || '').trim());
  const canonicalUrl = `${cleanSiteUrl}/p/${cleanSlug}`;

  if (!portfolio) {
    return html
      .replace(/<title>.*?<\/title>/i, '<title>Portfolio Not Found | Devfolio</title>')
      .replace('</head>', '  <meta name="robots" content="noindex" />\n</head>');
  }

  const title = escapeHtml(`${portfolio.title} | Devfolio`);
  const rawDesc =
    portfolio.description ||
    portfolio.content?.summary ||
    portfolio.content?.personalInfo?.title ||
    'Explore this portfolio on Devfolio.';
  const description = escapeHtml(String(rawDesc).replace(/\s+/g, ' ').trim().slice(0, 160));
  const safeCanonical = escapeHtml(canonicalUrl);
  const authorName = escapeHtml(portfolio.authorName || portfolio.content?.personalInfo?.name || portfolio.title);

  const candidateImage =
    portfolio.ogImage ||
    portfolio.content?.personalInfo?.photo ||
    portfolio.content?.projects?.find?.((p) => p?.image)?.image ||
    '';
  const safeOgImage = escapeHtml(
    typeof candidateImage === 'string' && /^https:\/\/.+/i.test(candidateImage)
      ? candidateImage
      : `${cleanSiteUrl}/og-devfolio.svg`
  );

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': portfolio.portfolioType === 'resume' ? 'ProfilePage' : 'WebPage',
    name: `${portfolio.title} | Devfolio`,
    description: String(rawDesc).replace(/\s+/g, ' ').trim().slice(0, 160),
    url: canonicalUrl,
    mainEntity: {
      '@type': 'Person',
      name: portfolio.authorName || portfolio.content?.personalInfo?.name || portfolio.title,
      jobTitle: portfolio.jobTitle || portfolio.content?.personalInfo?.title || undefined,
    },
  });

  let next = html
    .replace(/<title>.*?<\/title>/i, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${description}" />`)
    .replace(/<meta\s+name="author"\s+content="[^"]*"\s*\/?>/i, `<meta name="author" content="${authorName}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${safeCanonical}" />`)
    .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${safeOgImage}" />`)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${safeOgImage}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${safeCanonical}" />`);

  next = next.replace(
    '</head>',
    `  <meta property="og:image:alt" content="${authorName} portfolio preview" />\n  <script type="application/ld+json">${jsonLd}</script>\n</head>`
  );
  return next;
}

let cachedHtml = null;
function loadTemplateHtml() {
  if (cachedHtml) return cachedHtml;
  const candidates = [
    join(process.cwd(), 'dist', 'index.html'),
    join(process.cwd(), 'index.html'),
  ];
  for (const filePath of candidates) {
    try {
      cachedHtml = readFileSync(filePath, 'utf8');
      return cachedHtml;
    } catch {
      // try next candidate
    }
  }
  return null;
}

export default async function handler(req, res) {
  const slug = String(req.query?.slug || '').trim().toLowerCase();
  const apiUrl = (process.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, '');
  const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');

  let html = loadTemplateHtml();
  if (!html) {
    try {
      const originRes = await fetch(`${siteUrl}/index.html`);
      if (originRes.ok) html = await originRes.text();
    } catch {
      // ignore
    }
  }

  if (!html) {
    res.status(500).send('Unable to load application shell.');
    return;
  }

  let portfolio = null;
  if (slug) {
    try {
      const metaRes = await fetch(`${apiUrl}/api/public/${encodeURIComponent(slug)}/meta`, {
        headers: { accept: 'application/json' },
      });
      if (metaRes.ok) {
        const data = await metaRes.json();
        portfolio = data?.meta || null;
      } else if (metaRes.status === 404) {
        const apiRes = await fetch(`${apiUrl}/api/public/${encodeURIComponent(slug)}`, {
          headers: { accept: 'application/json' },
        });
        if (apiRes.ok) {
          const data = await apiRes.json();
          portfolio = data?.portfolio || null;
        }
      }
    } catch {
      // Fallback to base HTML if API is unreachable
    }
  }

  const output = injectPortfolioMeta(html, portfolio, slug, siteUrl);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  res.status(200).send(output);
}
