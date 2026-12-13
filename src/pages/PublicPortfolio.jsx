import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ResumePreview from '../components/ResumePreview';
import WebsitePreview from '../components/WebsitePreview';
import { api } from '../lib/api';

export default function PublicPortfolio() {
  const { slug } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    let cancelled = false;
    api(`/public/${encodeURIComponent(slug)}`).then(({ portfolio: item }) => { if (!cancelled) setPortfolio(item); }).catch(err => { if (!cancelled) setError(err.message); });
    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => {
    if (!portfolio) return undefined;
    const title = `${portfolio.title} | Devfolio`;
    const description = String(portfolio.content?.summary || portfolio.content?.personalInfo?.title || 'Explore this portfolio on Devfolio.').replace(/\s+/g, ' ').trim().slice(0, 160);
    const canonicalUrl = `${window.location.origin}/p/${encodeURIComponent(portfolio.slug || slug)}`;
    const previousTitle = document.title;
    const changes = [];
    const updateMeta = (selector, attribute, value, create) => {
      let element = document.head.querySelector(selector);
      const created = !element && create;
      if (!element && create) {
        element = document.createElement('meta');
        if (selector.startsWith('meta[property=')) element.setAttribute('property', selector.match(/"([^"]+)"/)?.[1] || '');
        else element.setAttribute('name', selector.match(/"([^"]+)"/)?.[1] || '');
        document.head.appendChild(element);
      }
      if (!element) return;
      changes.push({ element, attribute, previous: element.getAttribute(attribute), created });
      element.setAttribute(attribute, value);
    };
    document.title = title;
    updateMeta('meta[name="description"]', 'content', description, true);
    updateMeta('meta[property="og:title"]', 'content', title, true);
    updateMeta('meta[property="og:description"]', 'content', description, true);
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl, true);
    updateMeta('meta[name="twitter:title"]', 'content', title, true);
    updateMeta('meta[name="twitter:description"]', 'content', description, true);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    const canonicalCreated = !canonical;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    const previousCanonical = canonical.getAttribute('href');
    canonical.href = canonicalUrl;
    return () => {
      document.title = previousTitle;
      for (const change of changes.reverse()) {
        if (change.created) change.element.remove();
        else if (change.previous === null) change.element.removeAttribute(change.attribute);
        else change.element.setAttribute(change.attribute, change.previous);
      }
      if (canonicalCreated) canonical.remove();
      else if (previousCanonical === null) canonical.removeAttribute('href');
      else canonical.setAttribute('href', previousCanonical);
    };
  }, [portfolio, slug]);

  if (error) return <main className="content-page public-error"><p className="eyebrow">PORTFOLIO</p><h1>This link isn’t available.</h1><p className="page-lede">It may have been unpublished or the address may have changed.</p><Link className="text-action" to="/">Go to Devfolio</Link></main>;
  if (!portfolio) return <main className="content-page" role="status">Loading portfolio…</main>;
  if (portfolio.portfolioType === 'resume') return <main className="public-portfolio"><div className="public-portfolio-heading"><div><p className="eyebrow">RESUME</p><h1>{portfolio.title}</h1></div><span>Made with <Link to="/">Devfolio</Link></span></div><ResumePreview resumeData={portfolio.content} templateId={portfolio.template} /></main>;
  return <main className="public-website"><WebsitePreview content={portfolio.content} templateId={portfolio.template} /><a className="public-site-credit" href="/">Built with Devfolio</a></main>;
}
