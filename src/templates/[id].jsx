import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";

// Import templates and components
import templates from "../data/templates";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import WebsitePreview from "../components/WebsitePreview";
import { api } from "../lib/api";
import { portfolioDemos, resumeDemos } from "../data/demos";



const TemplateEditPage = () => {
  const { id } = useParams(); // get the template ID from route
  const [searchParams] = useSearchParams();
  const demoId = searchParams.get("demo");
  const [portfolioType, setPortfolioType] = useState(searchParams.get("type") === 'resume' ? 'resume' : 'website');
  const [resumeData, setResumeData] = useState(null);
  const [saveState, setSaveState] = useState("");
  const [portfolioId, setPortfolioId] = useState(null);
  const [slug, setSlug] = useState("");
  const [published, setPublished] = useState(false);

  

  useEffect(() => {
    let cancelled = false;
    const portfolioIdFromUrl = searchParams.get("portfolio");
    setPortfolioId(portfolioIdFromUrl);
    const demo = [...portfolioDemos, ...resumeDemos].find(item => item.id === demoId);
    setResumeData(demo?.content || templates[id] || templates.template1);
    setPortfolioType(searchParams.get("type") === 'resume' || resumeDemos.some(item => item.id === demoId) ? 'resume' : 'website');
    if (!portfolioIdFromUrl) {
      try {
        const draft = JSON.parse(sessionStorage.getItem("devfolio_draft") || "null");
        if (draft?.template === id && draft?.content) {
          setResumeData(draft.content);
          setPortfolioType(draft.portfolioType || 'website');
          sessionStorage.removeItem("devfolio_draft");
        }
      } catch { sessionStorage.removeItem("devfolio_draft"); }
    }
    if (portfolioIdFromUrl) api(`/portfolios/${portfolioIdFromUrl}`).then(({ portfolio }) => {
      if (!cancelled) { setResumeData(portfolio.content); setPortfolioId(portfolio._id); setSlug(portfolio.slug || ""); setPublished(portfolio.published); setPortfolioType(portfolio.portfolioType || 'website'); }
    }).catch(error => { if (!cancelled) setSaveState(error.message); });
    return () => { cancelled = true; };
  }, [id, searchParams, demoId]);

  const savePortfolio = async (publish = published) => {
    setSaveState("Saving…");
    try {
      const baseSlug = resumeData.personalInfo?.name?.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-portfolio';
      const nextSlug = (slug || baseSlug).slice(0, 60).replace(/-+$/g, '');
      const payload = { title: resumeData.personalInfo?.name ? `${resumeData.personalInfo.name}'s ${portfolioType}` : `My ${portfolioType}`, template: ["template1", "template2", "template3", "template4"].includes(id) ? id : "template1", portfolioType, content: resumeData, slug: nextSlug, published: publish };
      const response = await api(portfolioId ? `/portfolios/${portfolioId}` : "/portfolios", { method: portfolioId ? "PATCH" : "POST", body: JSON.stringify(payload) });
      if (response?.portfolio?._id) setPortfolioId(response.portfolio._id);
      if (response?.portfolio?.slug) setSlug(response.portfolio.slug);
      setPublished(response?.portfolio?.published ?? publish);
      setSaveState("Saved to your account");
    } catch (error) {
      if (error.message.includes("sign in")) {
        sessionStorage.setItem("devfolio_draft", JSON.stringify({ template: id, content: resumeData, portfolioType }));
        window.location.assign(`/signin?next=${encodeURIComponent(`${window.location.pathname}${window.location.search}`)}`);
        return;
      }
      setSaveState(error.message);
    }
  };

  if (!resumeData) return <p className="text-white p-4">Loading template...</p>;

  return (
    <main className="editor-page">
      <div className="editor-heading"><div><p className="eyebrow">{portfolioType === 'resume' ? 'RESUME BUILDER' : 'PORTFOLIO WEBSITE BUILDER'}</p><h1>{portfolioType === 'resume' ? 'Tell your experience clearly.' : 'Shape your introduction.'}</h1><p>Changes appear in your preview. Add real details, then save whenever you’re ready.</p></div><div className="editor-save"><span role="status" aria-live="polite">{saveState}</span><button type="button" onClick={() => savePortfolio()} className="primary-action">Save draft</button></div></div>
      <div className="editor-type-switch" role="group" aria-label="Choose output type"><button className={portfolioType === 'website' ? 'active' : ''} onClick={() => setPortfolioType('website')}>Portfolio website</button><button className={portfolioType === 'resume' ? 'active' : ''} onClick={() => setPortfolioType('resume')}>Resume & PDF</button><span>Switch any time</span></div>
      <div className="publish-bar"><label className="editor-field"><span>Public link</span><div className="slug-input"><span>{window.location.host}/p/</span><input value={slug} maxLength={60} onChange={event => setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-'))} placeholder="your-name" /></div></label><div className="publish-actions">{published && slug && <a className="text-action" href={`/p/${slug}`} target="_blank" rel="noreferrer">View portfolio ↗</a>}<button type="button" className={published ? 'cancel-action' : 'secondary-action'} onClick={() => savePortfolio(!published)}>{published ? 'Unpublish' : 'Publish'}</button></div></div>

      <div className="editor-layout">
        <section className="editor-fields" aria-label="Portfolio details">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </section>
        <section className={`editor-preview ${portfolioType === 'website' ? 'website-editor-preview' : ''}`} aria-label="Live portfolio preview">{portfolioType === 'resume' ? <ResumePreview resumeData={resumeData} templateId={id} /> : <WebsitePreview content={resumeData} templateId={id} />}</section>
      </div>
    </main>
  );
};

export default TemplateEditPage;
