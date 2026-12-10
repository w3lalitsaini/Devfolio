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
      if (!cancelled) { setResumeData(portfolio.content); setPortfolioId(portfolio._id); }
    }).catch(error => { if (!cancelled) setSaveState(error.message); });
    return () => { cancelled = true; };
  }, [id, searchParams]);

  const savePortfolio = async () => {
    setSaveState("Saving…");
    try {
      const payload = { title: resumeData.personalInfo?.name ? `${resumeData.personalInfo.name}'s portfolio` : "My portfolio", template: ["template1", "template2", "template3", "template4"].includes(id) ? id : "template1", content: resumeData };
      const response = await api(portfolioId ? `/portfolios/${portfolioId}` : "/portfolios", { method: portfolioId ? "PATCH" : "POST", body: JSON.stringify(payload) });
      if (response?.portfolio?._id) setPortfolioId(response.portfolio._id);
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
    <div className="min-h-screen bg-gray-900 text-white p-4 ">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4"><h1 className="text-2xl font-bold capitalize">Build your portfolio</h1><div className="flex items-center gap-3"><span role="status" aria-live="polite" className="text-sm">{saveState}</span><button onClick={savePortfolio} className="rounded-md bg-emerald-500 px-4 py-2 font-medium text-slate-950 hover:bg-emerald-400">Save portfolio</button></div></div>

      <div className="flex flex-col md:flex-row gap-1">
        <div className="w-full md:w-[30%] p-1 bg-green-400 scrollbar-hide rounded overflow-y-auto max-h-[85vh]">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </div>

        <div className="max-h-[85vh] overflow-y-auto scrollbar-hide w-full md:w-[70%] text-white p-1 bg-green-400 shadow rounded">
          <ResumePreview resumeData={resumeData} templateId={id} />
        </div>
      </div>
    </div>
  );
};

export default TemplateEditPage;
