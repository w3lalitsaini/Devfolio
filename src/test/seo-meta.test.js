import { describe, expect, it } from 'vitest';
import { injectPortfolioMeta } from '../../api/portfolio-meta.js';

const baseHtml = `<!doctype html>
<html lang="en">
<head>
  <meta name="description" content="Default desc" />
  <meta name="author" content="Devfolio" />
  <meta property="og:title" content="Default OG" />
  <meta property="og:description" content="Default OG desc" />
  <meta property="og:url" content="https://devfolio-saas.vercel.app/" />
  <meta property="og:image" content="https://devfolio-saas.vercel.app/og-devfolio.svg" />
  <meta name="twitter:title" content="Default TW" />
  <meta name="twitter:description" content="Default TW desc" />
  <meta name="twitter:image" content="https://devfolio-saas.vercel.app/og-devfolio.svg" />
  <link rel="canonical" href="https://devfolio-saas.vercel.app/" />
  <title>Devfolio</title>
</head>
<body><div id="root"></div></body>
</html>`;

describe('injectPortfolioMeta (crawler SEO)', () => {
  it('injects portfolio title, description, canonical, OG, Twitter, and JSON-LD', () => {
    const html = injectPortfolioMeta(
      baseHtml,
      {
        title: 'Aarav Portfolio',
        slug: 'aarav-dev',
        portfolioType: 'website',
        content: {
          personalInfo: { name: 'Aarav', title: 'Full Stack Developer' },
          summary: 'Building fast web apps and developer tools.',
        },
      },
      'aarav-dev',
      'https://devfolio-saas.vercel.app'
    );

    expect(html).toContain('<title>Aarav Portfolio | Devfolio</title>');
    expect(html).toContain('<meta name="description" content="Building fast web apps and developer tools." />');
    expect(html).toContain('<link rel="canonical" href="https://devfolio-saas.vercel.app/p/aarav-dev" />');
    expect(html).toContain('<meta property="og:title" content="Aarav Portfolio | Devfolio" />');
    expect(html).toContain('<meta property="og:image" content="https://devfolio-saas.vercel.app/og-devfolio.svg" />');
    expect(html).toContain('<meta property="og:image:alt" content="Aarav portfolio preview" />');
    expect(html).toContain('<meta name="twitter:image" content="https://devfolio-saas.vercel.app/og-devfolio.svg" />');
    expect(html).toContain('<meta name="twitter:title" content="Aarav Portfolio | Devfolio" />');
    expect(html).toContain('<script type="application/ld+json">');
  });

  it('escapes HTML special characters and adds noindex when portfolio is missing', () => {
    const missing = injectPortfolioMeta(baseHtml, null, 'missing-slug');
    expect(missing).toContain('<meta name="robots" content="noindex" />');
    expect(missing).toContain('<title>Portfolio Not Found | Devfolio</title>');

    const xss = injectPortfolioMeta(
      baseHtml,
      {
        title: 'Aarav "<script>"',
        slug: 'aarav',
        content: { summary: 'Test & "quote"' },
      },
      'aarav'
    );
    expect(xss).toContain('Aarav &quot;&lt;script&gt;&quot; | Devfolio');
    expect(xss).toContain('Test &amp; &quot;quote&quot;');
  });
});
