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
    let cancelled = false;
    api(`/public/${encodeURIComponent(slug)}`).then(({ portfolio: item }) => { if (!cancelled) setPortfolio(item); }).catch(err => { if (!cancelled) setError(err.message); });
    return () => { cancelled = true; };
  }, [slug]);
  if (error) return <main className="content-page public-error"><p className="eyebrow">PORTFOLIO</p><h1>This link isn’t available.</h1><p className="page-lede">It may have been unpublished or the address may have changed.</p><Link className="text-action" to="/">Go to Devfolio</Link></main>;
  if (!portfolio) return <main className="content-page" role="status">Loading portfolio…</main>;
  if (portfolio.portfolioType === 'resume') return <main className="public-portfolio"><div className="public-portfolio-heading"><div><p className="eyebrow">RESUME</p><h1>{portfolio.title}</h1></div><span>Made with <Link to="/">Devfolio</Link></span></div><ResumePreview resumeData={portfolio.content} templateId={portfolio.template} /></main>;
  return <main className="public-website"><WebsitePreview content={portfolio.content} templateId={portfolio.template} /><a className="public-site-credit" href="/">Built with Devfolio</a></main>;
}
