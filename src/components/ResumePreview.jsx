import React, { useRef, useState } from "react";
import templates from "../data/templates";
import { safeExternalUrl } from "../lib/safeUrl";
import "../styles/templates16.css";

const ResumePreview = ({ resumeData, templateId = "template1", embedded = false }) => {
  const pdfRef = useRef();

  const [zoom, setZoom] = useState(0.72);
  const [downloadError, setDownloadError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 1.2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.4));

  const handleDownload = async () => {
    const element = pdfRef.current;
    setDownloadError('');
    setDownloading(true);
    try {
      const { default: html2pdf } = await import("html2pdf.js");
      await html2pdf().set({
        margin: 0,
        filename: `Resume_${String(resumeData?.personalInfo?.name || "user").replace(/[^a-z0-9_-]+/gi, "_").replace(/^_+|_+$/g, "") || "user"}.pdf`,
        image: { type: "jpeg", quality: 0.92 },
        html2canvas: { scale: 2, useCORS: true, allowTaint: false, backgroundColor: "#ffffff" },
        pagebreak: { mode: ["css", "legacy"], avoid: ["h1", "h2", "h3", "img", "li"] },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait", compress: true },
      })
      .from(element)
      .save();
    } catch {
      setDownloadError('PDF export failed. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const {
    personalInfo = templates.template1.personalInfo,
    summary = templates.template1.summary,
    experience = templates.template1.experience,
    education = templates.template1.education,
    skills = templates.template1.skills,
    projects = templates.template1.projects,
    awards = templates.template1.awards,
    languages = templates.template1.languages,
  } = resumeData || templates.template1;

  const paper = (
    <div
      ref={pdfRef}
      className={`resume-paper resume-${templateId} w-[210mm] min-h-[297mm] p-10 bg-white text-black text-[12pt] font-sans leading-relaxed shadow mx-auto`}
    >
          {/* Header */}
          <div className="border-b pb-3 mb-4">
            {personalInfo.photo && <img className="resume-profile-photo" src={personalInfo.photo} crossOrigin="anonymous" alt={`${personalInfo.name || 'Profile'} portrait`} />}
            <h1 className="text-3xl font-bold uppercase tracking-wide">
              {personalInfo.name}
            </h1>
            <p className="text-sm">
              {personalInfo.title && <span>{personalInfo.title} | </span>}
              {personalInfo.email} | {personalInfo.phone}
            </p>
            <p className="text-sm ">
              {personalInfo.portfolio && (
                <span>{personalInfo.portfolio} | </span>
              )}
              {personalInfo.linkedin && <span>{personalInfo.linkedin} | </span>}
              {personalInfo.github}
            </p>
          </div>

          {/* Summary */}
          {summary && (
            <div className="mb-4">
              <h2 className="font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
                Summary
              </h2>
              <p>{summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="mb-4">
              <h2 className="font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
                Experience
              </h2>
              {experience.map((exp, idx) => (
                <div key={idx} className="mb-2">
                  <p className="font-semibold">
                    {exp.role} - {exp.company}
                  </p>
                  <p className="text-sm italic text-gray-700">{exp.duration}</p>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div className="mb-4">
              <h2 className="font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
                Education
              </h2>
              {education.map((edu, idx) => (
                <div key={idx} className="mb-2">
                  <p className="font-semibold">{edu.degree}</p>
                  <p className="text-sm italic text-gray-700">
                    {edu.institute} ({edu.year})
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mb-4">
              <h2 className="font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
                Skills
              </h2>
              <p>{skills.join(", ")}</p>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="mb-4">
              <h2 className="font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
                Projects
              </h2>
              {projects.map((proj, idx) => (
                <div key={idx} className="mb-2">
                  <p className="font-semibold">{proj.title}</p>
                  {proj.image && <img className="resume-project-image" src={proj.image} crossOrigin="anonymous" alt={`${proj.title} project preview`} />}
                  {safeExternalUrl(proj.link) && (
                    <a
                      href={safeExternalUrl(proj.link)}
                      className="text-blue-600 text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {proj.link}
                    </a>
                  )}
                  {proj.description && <p>{proj.description}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Awards */}
          {awards.length > 0 && (
            <div className="mb-4">
              <h2 className="font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
                Certifications & Awards
              </h2>
              <ul className="list-disc list-inside">
                {awards.map((award, idx) => (
                  <li key={idx}>{award}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div className="mb-4">
              <h2 className="font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
                Languages
              </h2>
              <p>{languages.join(", ")}</p>
            </div>
          )}
    </div>
  );

  if (embedded) return paper;

  return (
    <div className="preview-panel">
      <button
        type="button"
        disabled={downloading}
        onClick={handleDownload}
        className="secondary-action"
      >
        {downloading ? "Generating PDF…" : "Download as PDF"}
      </button>
      {downloadError && <p role="alert" className="form-error">{downloadError}</p>}
      <div className="preview-tools">
        <button
          type="button"
          aria-label="Zoom out"
          onClick={handleZoomOut}
          className="zoom-action"
        >
          -
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={handleZoomIn}
          className="zoom-action"
        >
          +
        </button>
        <span className="text-sm">Zoom: {Math.round(zoom * 100)}%</span>
      </div>

      <div
        className="preview-canvas"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "top center",
        }}
      >
        {paper}
      </div>
    </div>
  );
};


export default ResumePreview;
