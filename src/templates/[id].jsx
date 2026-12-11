import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import templates from '../data/templates';
import templateList, { TEMPLATE_KEYS } from './data';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import WebsitePreview from '../components/WebsitePreview';
import { api } from '../lib/api';
import { portfolioDemos, resumeDemos } from '../data/demos';
import { usePageMeta } from '../lib/seo';

const ACCENT_SWATCHES = ['#176b4e', '#2d4a7a', '#8d5a3e', '#5a4685', '#b14d38', '#242925'];

const TemplateEditPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const demoId = searchParams.get('demo');
  const [activeTemplate, setActiveTemplate] = useState(
    TEMPLATE_KEYS.includes(id) ? id : 'template1'
  );
  const [portfolioType, setPortfolioType] = useState(searchParams.get('type') === 'resume' ? 'resume' : 'website');
  const [resumeData, setResumeData] = useState(null);
  const [saveState, setSaveState] = useState('');
  const [portfolioId, setPortfolioId] = useState(null);
  const [slug, setSlug] = useState('');
  const [published, setPublished] = useState(false);
  const [mobileTab, setMobileTab] = useState('edit');
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: portfolioType === 'resume' ? 'Resume Builder' : 'Website Builder',
    description: 'Edit your resume or portfolio website with live preview, autosave, and export.',
    path: `/create/${activeTemplate}`,
  });

  useEffect(() => {
    let cancelled = false;
    const validId = TEMPLATE_KEYS.includes(id) ? id : 'template1';
    setActiveTemplate(validId);

    const portfolioIdFromUrl = searchParams.get('portfolio');
    setPortfolioId(portfolioIdFromUrl);
    const demo = [...portfolioDemos, ...resumeDemos].find((item) => item.id === demoId);
    setResumeData(demo?.content || templates[validId] || templates.template1);
    setPortfolioType(searchParams.get('type') === 'resume' || resumeDemos.some((item) => item.id === demoId) ? 'resume' : 'website');

    if (!portfolioIdFromUrl) {
      try {
        const draft = JSON.parse(sessionStorage.getItem('devfolio_draft') || 'null');
        if (draft?.template === validId && draft?.content) {
          setResumeData(draft.content);
          setPortfolioType(draft.portfolioType || 'website');
          sessionStorage.removeItem('devfolio_draft');
        } else {
          const localBackup = JSON.parse(localStorage.getItem(`devfolio_autosave_${validId}_${demoId || 'blank'}`) || 'null');
          if (localBackup?.content) {
            setResumeData(localBackup.content);
            setPortfolioType(localBackup.portfolioType || 'website');
            setSaveState('Restored local draft');
          }
        }
      } catch {
        sessionStorage.removeItem('devfolio_draft');
      }
    }

    if (portfolioIdFromUrl) {
      api(`/portfolios/${portfolioIdFromUrl}`)
        .then(({ portfolio }) => {
          if (!cancelled) {
            setResumeData(portfolio.content);
            setPortfolioId(portfolio._id);
            setActiveTemplate(portfolio.template || validId);
            setSlug(portfolio.slug || '');
            setPublished(portfolio.published);
            setPortfolioType(portfolio.portfolioType || 'website');
          }
        })
        .catch((error) => {
          if (!cancelled) setSaveState(error.message);
        });
    }

    return () => {
      cancelled = true;
    };
  }, [id, searchParams, demoId]);

  useEffect(() => {
    if (!resumeData || portfolioId) return undefined;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          `devfolio_autosave_${activeTemplate}_${demoId || 'blank'}`,
          JSON.stringify({ content: resumeData, portfolioType, updatedAt: Date.now() })
        );
      } catch {
        // Ignore storage quota errors
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [resumeData, activeTemplate, portfolioType, portfolioId, demoId]);

  const savePortfolio = async (publish = published) => {
    setSaveState('Saving…');
    try {
      const baseSlug =
        resumeData.personalInfo?.name
          ?.toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'my-portfolio';
      const nextSlug = (slug || baseSlug).slice(0, 60).replace(/-+$/g, '');
      const payload = {
        title: resumeData.personalInfo?.name
          ? `${resumeData.personalInfo.name}'s ${portfolioType}`
          : `My ${portfolioType}`,
        template: activeTemplate,
        portfolioType,
        content: resumeData,
        slug: nextSlug,
        published: publish,
      };
      const response = await api(portfolioId ? `/portfolios/${portfolioId}` : '/portfolios', {
        method: portfolioId ? 'PATCH' : 'POST',
        body: JSON.stringify(payload),
      });
      if (response?.portfolio?._id) setPortfolioId(response.portfolio._id);
      if (response?.portfolio?.slug) setSlug(response.portfolio.slug);
      setPublished(response?.portfolio?.published ?? publish);
      setSaveState('Saved to your account');
    } catch (error) {
      if (error.message.includes('sign in')) {
        sessionStorage.setItem(
          'devfolio_draft',
          JSON.stringify({ template: activeTemplate, content: resumeData, portfolioType })
        );
        window.location.assign(`/signin?next=${encodeURIComponent(`${window.location.pathname}${window.location.search}`)}`);
        return;
      }
      setSaveState(error.message);
    }
  };

  const copyPublicUrl = async () => {
    if (!slug) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/p/${slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setSaveState('Copy failed — copy the link manually.');
    }
  };

  if (!resumeData) return <p className="content-page" role="status">Loading editor…</p>;

  return (
    <main className="editor-page">
      <div className="editor-heading">
        <div>
          <p className="eyebrow">{portfolioType === 'resume' ? 'RESUME BUILDER' : 'PORTFOLIO WEBSITE BUILDER'}</p>
          <h1>{portfolioType === 'resume' ? 'Tell your experience clearly.' : 'Shape your introduction.'}</h1>
          <p>Changes appear in your live preview. Switch layouts anytime, then save or publish when ready.</p>
        </div>
        <div className="editor-save">
          <span role="status" aria-live="polite">{saveState}</span>
          <button type="button" onClick={() => savePortfolio()} className="primary-action">
            Save draft
          </button>
        </div>
      </div>

      <div className="editor-toolbar-row">
        <div className="editor-type-switch" role="group" aria-label="Choose output type" style={{ margin: 0 }}>
          <button type="button" className={portfolioType === 'website' ? 'active' : ''} onClick={() => setPortfolioType('website')}>
            Portfolio website
          </button>
          <button type="button" className={portfolioType === 'resume' ? 'active' : ''} onClick={() => setPortfolioType('resume')}>
            Resume &amp; PDF
          </button>
          <span>Switch anytime</span>
        </div>

        <div className="editor-template-bar" role="group" aria-label="Switch template layout">
          {templateList.slice(0, 4).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              className={`editor-template-chip${activeTemplate === tpl.id ? ' active' : ''}`}
              onClick={() => setActiveTemplate(tpl.id)}
            >
              {tpl.name}
            </button>
          ))}
          <select
            aria-label="All 16 templates"
            className="gallery-select"
            value={activeTemplate}
            onChange={(event) => setActiveTemplate(event.target.value)}
          >
            {templateList.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                {tpl.name} ({tpl.layoutStyle})
              </option>
            ))}
          </select>
        </div>
      </div>

      {portfolioType === 'website' && (
        <div className="theme-customizer">
          <strong>Website accent:</strong>
          <div className="theme-swatches" role="group" aria-label="Choose accent color">
            {ACCENT_SWATCHES.map((color) => (
              <button
                key={color}
                type="button"
                className={`theme-swatch${resumeData.theme?.accent === color ? ' active' : ''}`}
                style={{ backgroundColor: color }}
                aria-label={`Accent color ${color}`}
                onClick={() =>
                  setResumeData((current) => ({
                    ...current,
                    theme: { ...(current.theme || {}), accent: color },
                  }))
                }
              />
            ))}
            {resumeData.theme?.accent && (
              <button
                type="button"
                className="order-btn"
                onClick={() =>
                  setResumeData((current) => ({
                    ...current,
                    theme: { ...(current.theme || {}), accent: '' },
                  }))
                }
              >
                Reset
              </button>
            )}
          </div>
        </div>
      )}

      <div className="publish-bar">
        <label className="editor-field">
          <span>Public link</span>
          <div className="slug-input">
            <span>{window.location.host}/p/</span>
            <input
              value={slug}
              maxLength={60}
              onChange={(event) =>
                setSlug(
                  event.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9-]/g, '-')
                    .replace(/-+/g, '-')
                )
              }
              placeholder="your-name"
            />
          </div>
        </label>
        <div className="publish-actions">
          {published && slug && (
            <>
              <a className="text-action" href={`/p/${slug}`} target="_blank" rel="noreferrer">
                View portfolio ↗
              </a>
              <button type="button" className="order-btn" onClick={copyPublicUrl}>
                {copied ? 'Copied!' : 'Copy link'}
              </button>
            </>
          )}
          <button
            type="button"
            className={published ? 'cancel-action' : 'secondary-action'}
            onClick={() => savePortfolio(!published)}
          >
            {published ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="editor-mobile-toggle" role="group" aria-label="Mobile editor view">
        <button
          type="button"
          className={mobileTab === 'edit' ? 'active' : ''}
          onClick={() => setMobileTab('edit')}
        >
          Edit Details
        </button>
        <button
          type="button"
          className={mobileTab === 'preview' ? 'active' : ''}
          onClick={() => setMobileTab('preview')}
        >
          Live Preview
        </button>
      </div>

      <div className={`editor-layout mobile-tab-${mobileTab}`}>
        <section className="editor-fields" aria-label="Portfolio details">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </section>
        <section
          className={`editor-preview ${portfolioType === 'website' ? 'website-editor-preview' : ''}`}
          aria-label="Live portfolio preview"
        >
          {portfolioType === 'resume' ? (
            <ResumePreview resumeData={resumeData} templateId={activeTemplate} />
          ) : (
            <WebsitePreview content={resumeData} templateId={activeTemplate} />
          )}
        </section>
      </div>
    </main>
  );
};

export default TemplateEditPage;
