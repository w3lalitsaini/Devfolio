import React, { useEffect, useRef, useState } from 'react';
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCpu,
  FiDownload,
  FiFolder,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiUser,
} from 'react-icons/fi';
import templates from '../data/templates';
import { safeExternalUrl } from '../lib/safeUrl';
import '../styles/templates16.css';

const A4_WIDTH_PX = 794;

const ResumePreview = ({ resumeData, templateId = 'template1', embedded = false }) => {
  const pdfRef = useRef();
  const canvasWrapRef = useRef(null);

  const [zoom, setZoom] = useState(0.72);
  const [fitScale, setFitScale] = useState(0.72);
  const [manualZoom, setManualZoom] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (embedded) return undefined;
    const el = canvasWrapRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        const computed = Math.min(0.85, Math.max(0.32, (width - 12) / A4_WIDTH_PX));
        setFitScale(computed);
        if (!manualZoom) {
          setZoom(width < 760 ? computed : 0.72);
        }
      }
    };

    updateScale();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [embedded, manualZoom]);

  const handleZoomIn = () => {
    setManualZoom(true);
    setZoom((prev) => Math.min(Number((prev + 0.1).toFixed(2)), 1.2));
  };

  const handleZoomOut = () => {
    setManualZoom(true);
    setZoom((prev) => Math.max(Number((prev - 0.1).toFixed(2)), 0.32));
  };

  const handleFit = () => {
    setManualZoom(false);
    setZoom(fitScale);
  };

  const handleDownload = async () => {
    const element = pdfRef.current;
    setDownloadError('');
    setDownloading(true);
    try {
      const { default: html2pdf } = await import('html2pdf.js');
      await html2pdf()
        .set({
          margin: 0,
          filename: `Resume_${String(resumeData?.personalInfo?.name || 'user').replace(/[^a-z0-9_-]+/gi, '_').replace(/^_+|_+$/g, '') || 'user'}.pdf`,
          image: { type: 'jpeg', quality: 0.92 },
          html2canvas: { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#ffffff' },
          pagebreak: { mode: ['css', 'legacy'], avoid: ['h1', 'h2', 'h3', 'img', 'li'] },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait', compress: true },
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

  const contactItems = [
    personalInfo.location && [FiMapPin, personalInfo.location],
    personalInfo.email && [FiMail, personalInfo.email],
    personalInfo.phone && [FiPhone, personalInfo.phone],
  ].filter(Boolean);

  const linkItems = [
    personalInfo.portfolio && [FiGlobe, personalInfo.portfolio],
    personalInfo.linkedin && [FiLinkedin, personalInfo.linkedin],
    personalInfo.github && [FiGithub, personalInfo.github],
  ].filter(Boolean);

  const paper = (
    <div
      ref={pdfRef}
      className={`resume-paper resume-${templateId} w-[210mm] min-h-[297mm] p-10 bg-white text-black text-[12pt] font-sans leading-relaxed shadow mx-auto`}
    >
      {/* Header */}
      <div className="border-b pb-3 mb-4">
        {personalInfo.photo && (
          <img
            className="resume-profile-photo"
            src={personalInfo.photo}
            crossOrigin="anonymous"
            alt={`${personalInfo.name || 'Profile'} portrait`}
          />
        )}
        <h1 className="text-3xl font-bold uppercase tracking-wide">{personalInfo.name}</h1>
        {personalInfo.title && <p className="text-sm font-medium mb-1">{personalInfo.title}</p>}
        {contactItems.length > 0 && (
          <p className="resume-contact-line text-sm">
            {contactItems.map(([ItemIcon, text], i) => {
              const ContactIcon = ItemIcon;
              return (
                <span key={i} className="resume-contact-item">
                  <ContactIcon aria-hidden="true" className="resume-inline-icon" />
                  <span>{text}</span>
                </span>
              );
            })}
          </p>
        )}
        {linkItems.length > 0 && (
          <p className="resume-contact-line text-sm">
            {linkItems.map(([ItemIcon, text], i) => {
              const LinkIcon = ItemIcon;
              return (
                <span key={i} className="resume-contact-item">
                  <LinkIcon aria-hidden="true" className="resume-inline-icon" />
                  <span>{text}</span>
                </span>
              );
            })}
          </p>
        )}
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-4">
          <h2 className="resume-section-heading font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
            <FiUser aria-hidden="true" className="resume-heading-icon" />
            <span>Summary</span>
          </h2>
          <p>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-4">
          <h2 className="resume-section-heading font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
            <FiBriefcase aria-hidden="true" className="resume-heading-icon" />
            <span>Experience</span>
          </h2>
          {experience.map((exp, idx) => (
            <div key={idx} className="mb-2">
              <p className="font-semibold">
                {exp.role} {exp.company ? `- ${exp.company}` : ''}
              </p>
              {exp.duration && <p className="text-sm italic text-gray-700">{exp.duration}</p>}
              {exp.description && <p>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-4">
          <h2 className="resume-section-heading font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
            <FiBookOpen aria-hidden="true" className="resume-heading-icon" />
            <span>Education</span>
          </h2>
          {education.map((edu, idx) => (
            <div key={idx} className="mb-2">
              <p className="font-semibold">{edu.degree}</p>
              <p className="text-sm italic text-gray-700">
                {edu.institute} {edu.year ? `(${edu.year})` : ''}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-4">
          <h2 className="resume-section-heading font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
            <FiCpu aria-hidden="true" className="resume-heading-icon" />
            <span>Skills</span>
          </h2>
          <p>{skills.join(', ')}</p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-4">
          <h2 className="resume-section-heading font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
            <FiFolder aria-hidden="true" className="resume-heading-icon" />
            <span>Projects</span>
          </h2>
          {projects.map((proj, idx) => (
            <div key={idx} className="mb-2">
              <p className="font-semibold">{proj.title}</p>
              {proj.image && (
                <img
                  className="resume-project-image"
                  src={proj.image}
                  crossOrigin="anonymous"
                  alt={`${proj.title} project preview`}
                />
              )}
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
          <h2 className="resume-section-heading font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
            <FiAward aria-hidden="true" className="resume-heading-icon" />
            <span>Certifications &amp; Awards</span>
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
          <h2 className="resume-section-heading font-bold text-[14pt] border-b pb-1 mb-1 uppercase">
            <FiMessageSquare aria-hidden="true" className="resume-heading-icon" />
            <span>Languages</span>
          </h2>
          <p>{languages.join(', ')}</p>
        </div>
      )}
    </div>
  );

  if (embedded) return paper;

  return (
    <div className="preview-panel">
      <div className="preview-top-actions">
        <button
          type="button"
          disabled={downloading}
          onClick={handleDownload}
          className="secondary-action nav-with-icon"
        >
          <FiDownload aria-hidden="true" />
          <span>{downloading ? 'Generating PDF…' : 'Download as PDF'}</span>
        </button>
        <div className="preview-tools">
          <button type="button" aria-label="Zoom out" onClick={handleZoomOut} className="zoom-action">
            -
          </button>
          <button type="button" aria-label="Zoom in" onClick={handleZoomIn} className="zoom-action">
            +
          </button>
          <button type="button" onClick={handleFit} className="order-btn">
            Fit
          </button>
          <span className="text-sm">{Math.round(zoom * 100)}%</span>
        </div>
      </div>
      {downloadError && (
        <p role="alert" className="form-error">
          {downloadError}
        </p>
      )}

      <div ref={canvasWrapRef} className="preview-canvas-outer">
        <div
          className="preview-canvas-scaled"
          style={{
            width: `${Math.round(A4_WIDTH_PX * zoom)}px`,
            height: `${Math.round(1123 * zoom)}px`,
          }}
        >
          <div
            style={{
              width: `${A4_WIDTH_PX}px`,
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
            }}
          >
            {paper}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
