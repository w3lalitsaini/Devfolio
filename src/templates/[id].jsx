import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";

// Import templates and components
import templates from "../data/templates";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import { api } from "../lib/api";



const TemplateEditPage = () => {
  const { id } = useParams(); // get the template ID from route
  const [searchParams] = useSearchParams();
  const [resumeData, setResumeData] = useState(null);
  const [saveState, setSaveState] = useState("");
  const [portfolioId, setPortfolioId] = useState(null);
  const [slug, setSlug] = useState("");
  const [published, setPublished] = useState(false);

  

  useEffect(() => {
    let cancelled = false;
    const portfolioIdFromUrl = searchParams.get("portfolio");
    setPortfolioId(portfolioIdFromUrl);
    setResumeData(templates[id] || templates.template1);
    if (!portfolioIdFromUrl) {
      try {
        const draft = JSON.parse(sessionStorage.getItem("devfolio_draft") || "null");
        if (draft?.template === id && draft?.content) {
          setResumeData(draft.content);
          sessionStorage.removeItem("devfolio_draft");
        }
      } catch { sessionStorage.removeItem("devfolio_draft"); }
    }
    if (portfolioIdFromUrl) api(`/portfolios/${portfolioIdFromUrl}`).then(({ portfolio }) => {
      if (!cancelled) { setResumeData(portfolio.content); setPortfolioId(portfolio._id); setSlug(portfolio.slug || ""); setPublished(portfolio.published); }
    }).catch(error => { if (!cancelled) setSaveState(error.message); });
    return () => { cancelled = true; };
  }, [id, searchParams]);

  const savePortfolio = async (publish = published) => {
    setSaveState("Saving…");
    try {
      const baseSlug = resumeData.personalInfo?.name?.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-portfolio';
      const nextSlug = (slug || baseSlug).slice(0, 60).replace(/-+$/g, '');
      const payload = { title: resumeData.personalInfo?.name ? `${resumeData.personalInfo.name}'s portfolio` : "My portfolio", template: ["template1", "template2", "template3", "template4"].includes(id) ? id : "template1", content: resumeData, slug: nextSlug, published: publish };
      const response = await api(portfolioId ? `/portfolios/${portfolioId}` : "/portfolios", { method: portfolioId ? "PATCH" : "POST", body: JSON.stringify(payload) });
      if (response?.portfolio?._id) setPortfolioId(response.portfolio._id);
      if (response?.portfolio?.slug) setSlug(response.portfolio.slug);
      setPublished(response?.portfolio?.published ?? publish);
      setSaveState("Saved to your account");
    } catch (error) {
      if (error.message.includes("sign in")) {
        sessionStorage.setItem("devfolio_draft", JSON.stringify({ template: id, content: resumeData }));
        window.location.assign(`/signin?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      setSaveState(error.message);
    }
  };

  if (!resumeData) return <p className="text-white p-4">Loading template...</p>;

  return (
    <main className="editor-page">
      <div className="editor-heading"><div><p className="eyebrow">PORTFOLIO EDITOR</p><h1>Shape your introduction.</h1><p>Changes appear in your preview. Save whenever you’re ready.</p></div><div className="editor-save"><span role="status" aria-live="polite">{saveState}</span><button type="button" onClick={() => savePortfolio()} className="primary-action">Save draft</button></div></div>
      <div className="publish-bar"><label className="editor-field"><span>Public link</span><div className="slug-input"><span>{window.location.host}/p/</span><input value={slug} maxLength={60} onChange={event => setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-'))} placeholder="your-name" /></div></label><div className="publish-actions">{published && slug && <a className="text-action" href={`/p/${slug}`} target="_blank" rel="noreferrer">View portfolio ↗</a>}<button type="button" className={published ? 'cancel-action' : 'secondary-action'} onClick={() => savePortfolio(!published)}>{published ? 'Unpublish' : 'Publish'}</button></div></div>

      <div className="editor-layout">
        <section className="editor-fields" aria-label="Portfolio details">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </section>
        <section className="editor-preview" aria-label="Live portfolio preview"><ResumePreview resumeData={resumeData} templateId={id} /></section>
      </div>
    </main>
  );
};

export default TemplateEditPage;
