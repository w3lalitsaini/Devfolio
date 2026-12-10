import React, { useRef, useState } from "react";
import templates from "../data/templates";

const ResumePreview = ({ resumeData, templateId = "template1" }) => {
  const pdfRef = useRef();

  const [zoom, setZoom] = useState(1); // 1 = 100%
  
    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 1)); // max 200%
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.3)); // min 50%

  const handleDownload = async () => {
    const element = pdfRef.current;
    const { default: html2pdf } = await import("html2pdf.js");
    html2pdf()
      .set({
        margin: 0,
        filename: `Resume_${resumeData?.personalInfo?.name || "user"}.pdf`,
        image: { type: "jpeg", quality: 0.1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save();
  };

  const {
    personalInfo = templates.lalit.personalInfo,
    summary = templates.lalit.summary,
    experience = templates.lalit.experience,
    education = templates.lalit.education,
    skills = templates.lalit.skills,
    projects = templates.lalit.projects,
    awards = templates.lalit.awards,
    languages = templates.lalit.languages,
  } = resumeData || templates.lalit;

  return (
    <div className="flex flex-col px-2 pb-2 scrollbar-hide bg-background rounded">
      <button
        onClick={handleDownload}
        className="my-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Download as PDF
      </button>
      <div className="flex justify-end gap-2 mb-2">
        <button
          onClick={handleZoomOut}
          className="bg-gray-700 px-3 py-1 rounded"
        >
          -
        </button>
        <button
          onClick={handleZoomIn}
          className="bg-gray-700 px-3 py-1 rounded"
        >
          +
        </button>
        <span className="text-sm">Zoom: {Math.round(zoom * 100)}%</span>
      </div>

      <div
        className="scrollbar-hide flex justify-center"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "top center",
        }}
      >
        <div
          ref={pdfRef}
          className={`resume-paper resume-${templateId} w-[210mm] min-h-[297mm] p-10 bg-white text-black text-[12pt] font-sans leading-relaxed shadow mx-auto`}
        >
          {/* Header */}
          <div className="border-b pb-3 mb-4">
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
                  {proj.link && (
                    <a
                      href={proj.link}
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
      </div>
    </div>
  );
};


export default ResumePreview;
