import { useEffect } from 'react';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://devfolio-saas.vercel.app').replace(/\/$/, '');

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  const created = !el;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute('content');
  el.setAttribute('content', content);
  return () => {
    if (created) el.remove();
    else if (previous === null) el.removeAttribute('content');
    else el.setAttribute('content', previous);
  };
}

export function usePageMeta({ title, description, path = '/', ogType = 'website', jsonLd = null }) {
  useEffect(() => {
    const previousTitle = document.title;
    const fullTitle = title ? `${title} | Devfolio` : 'Devfolio — Resume & Portfolio Website Builder';
    const cleanDesc = String(description || 'Build your professional resume and portfolio website in one workspace.').replace(/\s+/g, ' ').trim().slice(0, 165);
    const canonicalUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

    document.title = fullTitle;
    const cleanups = [
      upsertMeta('meta[name="description"]', 'name', 'description', cleanDesc),
      upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType),
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle),
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', cleanDesc),
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl),
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle),
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', cleanDesc),
    ];

    let canonical = document.head.querySelector('link[rel="canonical"]');
    const canonicalCreated = !canonical;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    const prevCanonical = canonical.getAttribute('href');
    canonical.setAttribute('href', canonicalUrl);

    let ldScript = null;
    if (jsonLd) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(ldScript);
    }

    return () => {
      document.title = previousTitle;
      for (const undo of cleanups.reverse()) undo();
      if (canonicalCreated) canonical.remove();
      else if (prevCanonical === null) canonical.removeAttribute('href');
      else canonical.setAttribute('href', prevCanonical);
      if (ldScript) ldScript.remove();
    };
  }, [title, description, path, ogType, jsonLd]);
}
