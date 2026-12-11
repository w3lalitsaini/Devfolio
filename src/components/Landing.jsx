import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioDemos, resumeDemos } from '../data/demos';
import LiveTemplateThumbnail from './ui/LiveTemplateThumbnail';

export default function Landing() {
  const [previewMode, setPreviewMode] = useState('website');
  const websiteDemo = portfolioDemos[0];
  const resumeDemo = resumeDemos[0];

  return (
    <section className="home-hero-expanded">
      <div className="hero-copy">
        <p className="eyebrow">RESUME &amp; PORTFOLIO WEBSITE BUILDER</p>
        <h1>Build Your Professional Resume and Portfolio Website — All in One Place.</h1>
        <p className="hero-lede">
          Create a clean A4 resume with PDF export and a responsive personal portfolio website from one focused workspace. Pick a template, customize your sections, and publish when you&apos;re ready.
        </p>
        <div className="hero-actions">
          <Link className="primary-action" to="/templates">
            Start Building Free <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-action" to="/templates">
            Explore Templates
          </Link>
        </div>
        <ul className="hero-sublist">
          <li>Free to start, no card required</li>
          <li>Live editor &amp; instant preview</li>
          <li>PDF export &amp; public `/p/` link</li>
        </ul>
      </div>

      <div className="hero-product-frame" aria-label="Interactive product preview">
        <div className="hero-frame-bar">
          <div className="hero-frame-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-frame-tabs" role="tablist" aria-label="Preview mode">
            <button
              type="button"
              role="tab"
              aria-selected={previewMode === 'website'}
              className={previewMode === 'website' ? 'active' : ''}
              onClick={() => setPreviewMode('website')}
            >
              Portfolio Website
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={previewMode === 'resume'}
              className={previewMode === 'resume' ? 'active' : ''}
              onClick={() => setPreviewMode('resume')}
            >
              Resume &amp; PDF
            </button>
          </div>
        </div>
        <div className="hero-frame-body">
          {previewMode === 'website' ? (
            <LiveTemplateThumbnail
              type="website"
              templateId={websiteDemo.template}
              content={websiteDemo.content}
            />
          ) : (
            <LiveTemplateThumbnail
              type="resume"
              templateId={resumeDemo.template}
              content={resumeDemo.content}
            />
          )}
        </div>
      </div>
    </section>
  );
}
