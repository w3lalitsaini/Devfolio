import { useState } from 'react';
import { usePageMeta } from '../lib/seo';
import { api } from '../lib/api';

const services = [
  ['Business Websites', 'Clean, responsive company websites designed to communicate your services clearly and convert visitors into inquiries.'],
  ['Portfolio Websites', 'Tailored personal websites for developers, designers, and founders who want a custom layout beyond standard templates.'],
  ['Landing Pages', 'Focused product or campaign pages structured around clear messaging, fast load times, and measurable conversion paths.'],
  ['E-commerce Websites', 'Storefronts with product catalogs, cart workflows, order management, and secure payment gateway integration.'],
  ['Custom Web Applications', 'Interactive browser applications built to handle your specific business workflows, user accounts, and data models.'],
  ['Admin Dashboards', 'Role-protected operational panels for managing users, content, orders, inquiries, and reporting.'],
  ['Full-Stack MERN Applications', 'End-to-end applications built with MongoDB, Express, React, and Node.js with clean REST APIs and authentication.'],
  ['Website Redesign', 'Modernizing outdated websites for better typography, mobile responsiveness, accessibility, and maintainability.'],
  ['Performance & SEO Improvements', 'Auditing and improving Core Web Vitals, semantic HTML, metadata, sitemaps, and bundle efficiency.'],
];

const techStack = [
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'Tailwind CSS',
  'Cloudinary',
  'APIs & Integrations',
];

const processSteps = [
  ['01', 'Understand requirements', 'We review your goals, target audience, required pages, and functional scope.'],
  ['02', 'Plan and design', 'I map the information architecture, layout system, and technical structure before writing code.'],
  ['03', 'Develop', 'Clean, maintainable frontend and backend implementation with responsive layouts and validation.'],
  ['04', 'Review and test', 'Cross-device responsiveness checks, form and API testing, and refinement based on your feedback.'],
  ['05', 'Deploy and hand over', 'Production deployment, domain/environment setup, and clear documentation for ongoing use.'],
];

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  websiteType: 'Business Website',
  projectDescription: '',
  requiredFeatures: '',
  estimatedBudget: '',
  expectedTimeline: '',
  referenceWebsite: '',
  companyWebsiteHp: '',
};

export default function CustomWebsiteDevelopment() {
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  usePageMeta({
    title: 'Custom Website Development — Lalit Saini',
    description: 'Need a custom website built for your business? Work directly with Lalit Saini, Full Stack Web Developer, on modern React, Next.js, and MERN web applications.',
    path: '/custom-website-development',
  });

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.projectDescription.trim().length < 20) {
      setError('Please describe your project in at least 20 characters so I can understand what you need.');
      return;
    }

    setBusy(true);
    setError('');
    setSuccess('');

    try {
      const result = await api('/public/inquiries', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSuccess(result?.message || 'Your project inquiry has been submitted. I will review the details and reply by email.');
      setForm(initialForm);
    } catch (err) {
      setError(err.message || 'Unable to submit your inquiry right now. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="content-page">
      {/* Hero */}
      <section className="custom-dev-hero">
        <div>
          <p className="eyebrow">CUSTOM WEBSITE DEVELOPMENT</p>
          <h1>Need a Website Built Specifically for Your Business?</h1>
          <p className="page-lede" style={{ marginTop: '16px', marginBottom: '26px' }}>
            I build modern, responsive, fast, and professional websites designed around your business goals.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#project-inquiry">
              Discuss Your Project <span aria-hidden="true">↗</span>
            </a>
            <a
              className="preview-btn-outline"
              href="https://w3lalit.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              View My Portfolio ↗
            </a>
          </div>
        </div>

        <aside className="custom-dev-identity" aria-label="Developer profile">
          <p className="eyebrow">DEVELOPER</p>
          <h2>Lalit Saini</h2>
          <p>Full Stack Web Developer focused on clean interfaces, reliable backends, and production-ready web applications.</p>
          <div className="custom-dev-tags">
            {techStack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <a
            className="text-action"
            href="https://w3lalit.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            w3lalit.vercel.app ↗
          </a>
        </aside>
      </section>

      {/* Services */}
      <section className="custom-section">
        <div className="custom-section-head">
          <p className="eyebrow">SERVICES</p>
          <h2>What I can build for you.</h2>
          <p>Focused web development services tailored to your requirements, timeline, and maintainability.</p>
        </div>
        <div className="services-grid">
          {services.map(([title, desc]) => (
            <article className="service-card" key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* My Work */}
      <section className="custom-section">
        <div className="custom-section-head">
          <p className="eyebrow">MY WORK</p>
          <h2>Explore my portfolio and live builds.</h2>
          <p>
            You are currently using Devfolio — a full-stack React, Node.js, Express, and MongoDB SaaS application I built. For more of my web development work, live projects, and background, visit my personal portfolio.
          </p>
        </div>
        <div className="hero-actions">
          <a
            className="primary-action"
            href="https://w3lalit.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            Visit w3lalit.vercel.app ↗
          </a>
        </div>
      </section>

      {/* Development Process */}
      <section className="custom-section">
        <div className="custom-section-head">
          <p className="eyebrow">DEVELOPMENT PROCESS</p>
          <h2>A clear, structured way of working.</h2>
        </div>
        <div className="process-grid">
          {processSteps.map(([num, title, desc]) => (
            <article className="process-step" key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Custom Project Inquiry Form */}
      <section className="custom-section" id="project-inquiry">
        <div className="inquiry-layout">
          <div>
            <p className="eyebrow">PROJECT INQUIRY</p>
            <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(26px, 3.4vw, 36px)', letterSpacing: '-0.04em' }}>
              Tell me about your project.
            </h2>
            <p className="page-lede">
              Share what you are looking to build, your goals, and any reference links. I review every inquiry personally and follow up via email.
            </p>
            <div style={{ marginTop: '24px', padding: '18px', border: '1px solid var(--line)', borderRadius: '8px', background: '#fff' }}>
              <p className="eyebrow" style={{ marginBottom: '6px' }}>DIRECT PORTFOLIO</p>
              <p style={{ margin: '0 0 10px', fontSize: '12px', color: 'var(--muted)' }}>
                Want to see more of my work before reaching out?
              </p>
              <a
                className="text-action"
                href="https://w3lalit.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                Open Lalit Saini&apos;s Portfolio ↗
              </a>
            </div>
          </div>

          <div className="inquiry-form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="companyWebsiteHp">Leave this empty</label>
                <input
                  id="companyWebsiteHp"
                  name="companyWebsiteHp"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.companyWebsiteHp}
                  onChange={update('companyWebsiteHp')}
                />
              </div>

              <div className="inquiry-grid">
                <label className="inquiry-field">
                  <span>Full Name *</span>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={update('fullName')}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Email *</span>
                  <input
                    type="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={update('email')}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Phone Number (optional)</span>
                  <input
                    type="tel"
                    maxLength={30}
                    placeholder="+91 ..."
                    value={form.phone}
                    onChange={update('phone')}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Business / Brand Name (optional)</span>
                  <input
                    type="text"
                    maxLength={120}
                    placeholder="Company or brand"
                    value={form.businessName}
                    onChange={update('businessName')}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Website Type *</span>
                  <select value={form.websiteType} onChange={update('websiteType')}>
                    <option value="Business Website">Business Website</option>
                    <option value="Portfolio Website">Portfolio Website</option>
                    <option value="Landing Page">Landing Page</option>
                    <option value="E-commerce Website">E-commerce Website</option>
                    <option value="Custom Web Application">Custom Web Application</option>
                    <option value="Admin Dashboard">Admin Dashboard</option>
                    <option value="Full-Stack MERN Application">Full-Stack MERN Application</option>
                    <option value="Website Redesign">Website Redesign</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="inquiry-field">
                  <span>Estimated Budget (optional)</span>
                  <input
                    type="text"
                    maxLength={80}
                    placeholder="e.g. ₹15,000 – ₹40,000 or $500+"
                    value={form.estimatedBudget}
                    onChange={update('estimatedBudget')}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Expected Timeline (optional)</span>
                  <input
                    type="text"
                    maxLength={80}
                    placeholder="e.g. 2–4 weeks"
                    value={form.expectedTimeline}
                    onChange={update('expectedTimeline')}
                  />
                </label>

                <label className="inquiry-field">
                  <span>Reference Website (optional)</span>
                  <input
                    type="url"
                    maxLength={500}
                    placeholder="https://example.com"
                    value={form.referenceWebsite}
                    onChange={update('referenceWebsite')}
                  />
                </label>

                <label className="inquiry-field full-span">
                  <span>Project Description *</span>
                  <textarea
                    rows={4}
                    required
                    maxLength={3000}
                    placeholder="Describe your business, what the website should achieve, and who it is for."
                    value={form.projectDescription}
                    onChange={update('projectDescription')}
                  />
                </label>

                <label className="inquiry-field full-span">
                  <span>Required Features (optional)</span>
                  <textarea
                    rows={3}
                    maxLength={2000}
                    placeholder="e.g. Contact form, user login, payment gateway, admin panel, blog, SEO setup"
                    value={form.requiredFeatures}
                    onChange={update('requiredFeatures')}
                  />
                </label>
              </div>

              {error && (
                <p role="alert" className="form-error" style={{ marginTop: '16px' }}>
                  {error}
                </p>
              )}
              {success && (
                <p role="status" className="success-message" style={{ marginTop: '16px', padding: '12px', border: '1px solid #b5d1be', borderRadius: '6px', background: '#f2f8f4' }}>
                  {success}
                </p>
              )}

              <div style={{ marginTop: '20px' }}>
                <button type="submit" className="primary-action" disabled={busy}>
                  {busy ? 'Submitting inquiry…' : 'Submit Project Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
