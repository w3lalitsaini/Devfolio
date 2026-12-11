import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Landing from '../components/Landing';
import LiveTemplateThumbnail from '../components/ui/LiveTemplateThumbnail';
import { portfolioDemos, resumeDemos } from '../data/demos';
import { api } from '../lib/api';
import { usePageMeta } from '../lib/seo';
import '../styles/saas.css';

const workflow = [
  ['01', 'Choose a template', 'Start with a portfolio website or resume template tailored to your role, or open a clean layout.'],
  ['02', 'Add your information', 'Fill in your introduction, experience, projects, education, skills, certifications, and links.'],
  ['03', 'Customize the design', 'Switch layouts in the editor, adjust accent colors for websites, and review the live preview.'],
  ['04', 'Download or publish', 'Export your resume as an A4 PDF or publish your portfolio to a clean public URL.'],
];

const features = [
  ['01', 'Professional templates', 'Four distinct typographic and layout directions for both resumes and portfolio websites.'],
  ['02', 'Live resume preview', 'See every line of your A4 resume update immediately as you type and reorder sections.'],
  ['03', 'Portfolio website builder', 'Turn your projects, bio, experience, and contact details into a responsive web page.'],
  ['04', 'Customizable sections', 'Add, edit, or reorder experience, projects, education, skills, awards, and languages.'],
  ['05', 'A4 PDF export', 'Download print-ready A4 PDFs with clean page breaks and legible typography.'],
  ['06', 'Responsive websites', 'Published portfolios adapt cleanly across mobile phones, tablets, and desktop screens.'],
  ['07', 'Public sharing', 'Publish or unpublish your portfolio at any time with your own custom `/p/your-name` link.'],
  ['08', 'Secure accounts', 'Email OTP verification, password reset flows, and authenticated draft storage.'],
  ['09', 'Cloud media support', 'Upload profile photos and project cover images validated by the API and stored via Cloudinary.'],
  ['10', 'User dashboard', 'Manage saved resume and website drafts, open the editor, or remove old drafts from one place.'],
];

const audiences = [
  ['Students & Freshers', 'Present academic projects, internships, certifications, and coursework clearly without fighting document formatting.'],
  ['Job Seekers', 'Keep an A4 resume ready for applications alongside a live portfolio link you can include on every submission.'],
  ['Developers', 'Showcase technical projects, live links, GitHub repositories, and system architecture in a fast, readable layout.'],
  ['Designers & Freelancers', 'Highlight case studies, project visuals, and your contact details in an editorial layout that puts work first.'],
];

const whyDevfolio = [
  ['One structured dataset, two outputs', 'Your experience, projects, and skills live in one workspace — switch between a portfolio website and an A4 resume anytime.'],
  ['Private drafts until you publish', 'Every project starts private in your workspace. Nothing goes live until you set a public link and click Publish.'],
  ['No bloated page builders', 'Skip fighting nested grid settings. Focus on clear writing, accurate project context, and clean presentation.'],
  ['Honest, predictable pricing', 'Start free with up to 3 saved drafts and PDF export. Upgrade only if you need unlimited drafts via Razorpay.'],
];

const faqs = [
  ['Is Devfolio free?', 'Yes. Free accounts include up to 3 saved website or resume drafts, all 4 layout templates, A4 PDF export, and public portfolio publishing.'],
  ['Can I download my resume?', 'Yes. In the Resume Builder, click Download as PDF to export an A4-formatted PDF of your resume directly from your browser.'],
  ['Can I create multiple resumes?', 'Yes. Free accounts can save up to 3 drafts (resumes or websites combined), and Base plan accounts can save unlimited drafts.'],
  ['Can I publish my portfolio?', 'Yes. Choose a unique public slug in the editor and click Publish to make your portfolio live at /p/your-slug. You can unpublish anytime.'],
  ['Can I customize templates?', 'Yes. You can switch between the 4 layout templates inside the editor, customize website accent colors, and upload profile and project images.'],
  ['Is my information secure?', 'Accounts use email OTP verification, hashed passwords, and HTTP-only session cookies. Drafts remain private unless you explicitly publish them.'],
  ['Can I use Devfolio on mobile?', 'Yes. Both the marketing site, template gallery, editor (with Edit/Preview tabs), and published portfolios are responsive on mobile screens.'],
  ['Can I request a custom website?', 'Yes. If you need a bespoke website or full-stack web application built for your business, visit our Custom Website Development page to submit an inquiry.'],
];

export default function Home() {
  const [plan, setPlan] = useState(null);

  usePageMeta({
    title: 'Resume & Portfolio Website Builder',
    description: 'Build your professional resume and portfolio website in one place. Choose from clean templates, customize your content, export A4 PDFs, and publish your public link.',
    path: '/',
  });

  useEffect(() => {
    api('/billing/plan').then(setPlan).catch(() => setPlan({ enabled: false }));
  }, []);

  const basePrice = plan?.enabled && plan.amount != null
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: plan.currency || 'INR', maximumFractionDigits: 0 }).format(plan.amount / 100)
    : null;

  return (
    <>
      <Landing />

      {/* Product Showcase: Resume Builder & Website Builder */}
      <section className="home-section home-band-tinted" style={{ maxWidth: 'none', paddingLeft: 'max(26px, calc((100% - 1160px) / 2))', paddingRight: 'max(26px, calc((100% - 1160px) / 2))' }}>
        <div className="home-section-heading">
          <p className="eyebrow">TWO PRODUCTS, ONE WORKSPACE</p>
          <h2>Everything you need to present your career online and on paper.</h2>
          <p>Build a scannable A4 resume for job applications and a dedicated portfolio website for deeper project stories.</p>
        </div>

        <div className="showcase-split" style={{ marginBottom: '64px' }}>
          <div className="showcase-copy">
            <p className="eyebrow">01 / RESUME BUILDER</p>
            <h3>Structured A4 resumes with live preview and PDF export.</h3>
            <p>
              Organize your summary, experience, education, projects, skills, certifications, and languages with instant formatting and clean page breaks.
            </p>
            <ul className="showcase-list">
              <li>Live A4 preview with zoom controls while you edit</li>
              <li>Four typographic resume layouts you can switch anytime</li>
              <li>Section navigation and entry reordering</li>
              <li>Print-ready PDF export with one click</li>
            </ul>
            <Link className="primary-action" to="/templates/resume">
              Open Resume Builder <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="showcase-visual-card">
            <div className="showcase-visual-header">
              <span>RESUME PREVIEW · A4</span>
              <span>PDF READY</span>
            </div>
            <div className="showcase-visual-viewport">
              <LiveTemplateThumbnail
                type="resume"
                templateId={resumeDemos[1].template}
                content={resumeDemos[1].content}
              />
            </div>
          </div>
        </div>

        <div className="showcase-split reverse">
          <div className="showcase-copy">
            <p className="eyebrow">02 / WEBSITE BUILDER</p>
            <h3>Personal portfolio websites with custom public links.</h3>
            <p>
              Present your bio, selected projects with cover images, work history, and contact links on a responsive web page you control.
            </p>
            <ul className="showcase-list">
              <li>Four distinct editorial website layouts</li>
              <li>Custom accent color &amp; Cloudinary image uploads</li>
              <li>Clean public URL at `/p/your-name`</li>
              <li>Publish or unpublish drafts with one click</li>
            </ul>
            <Link className="primary-action" to="/templates/website">
              Open Website Builder <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="showcase-visual-card">
            <div className="showcase-visual-header">
              <span>WEBSITE PREVIEW · RESPONSIVE</span>
              <span>/p/your-name</span>
            </div>
            <div className="showcase-visual-viewport">
              <LiveTemplateThumbnail
                type="website"
                templateId={portfolioDemos[1].template}
                content={portfolioDemos[1].content}
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="home-section">
        <div className="home-section-heading">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>From blank page to published portfolio in four steps.</h2>
          <p>No complicated setup. Start from a role-based example or a clean template and refine at your own pace.</p>
        </div>
        <div className="workflow-grid">
          {workflow.map(([number, title, body]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <Link className="text-action" to="/service">
          Read the full workflow <span aria-hidden="true">↗</span>
        </Link>
      </section>

      {/* Template Showcase */}
      <section className="home-section home-band-white" style={{ maxWidth: 'none', paddingLeft: 'max(26px, calc((100% - 1160px) / 2))', paddingRight: 'max(26px, calc((100% - 1160px) / 2))' }}>
        <div className="home-section-heading">
          <p className="eyebrow">TEMPLATE SHOWCASE</p>
          <h2>Real layouts built for readability.</h2>
          <p>Preview actual resume and portfolio website templates before opening the editor.</p>
        </div>
        <div className="home-demo-row">
          {portfolioDemos.slice(0, 3).map(demo => (
            <article className="demo-card" key={demo.id}>
              <div className="demo-thumb-box">
                <LiveTemplateThumbnail type="website" templateId={demo.template} content={demo.content} />
              </div>
              <div className="demo-card-body">
                <p className="eyebrow">WEBSITE · {demo.category}</p>
                <h3>{demo.name}</h3>
                <p>{demo.content.summary}</p>
                <div className="demo-card-actions" style={{ marginTop: '14px' }}>
                  <Link className="primary-action" to={`/create/${demo.template}?type=website&demo=${demo.id}`}>
                    Use Template ↗
                  </Link>
                  <Link className="text-action" to="/templates/website">
                    Preview all
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Link className="text-action" to="/templates">
          Browse all website &amp; resume templates <span aria-hidden="true">↗</span>
        </Link>
      </section>

      {/* Features */}
      <section className="home-section">
        <div className="home-section-heading">
          <p className="eyebrow">FEATURES</p>
          <h2>Built around what actually ships your work.</h2>
          <p>Every feature in Devfolio is backed by the live editor, account storage, and export pipeline.</p>
        </div>
        <div className="features-grid">
          {features.map(([num, title, desc]) => (
            <article className="feature-item" key={num}>
              <span className="feature-item-num">{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Who Is It For */}
      <section className="home-section home-band-tinted" style={{ maxWidth: 'none', paddingLeft: 'max(26px, calc((100% - 1160px) / 2))', paddingRight: 'max(26px, calc((100% - 1160px) / 2))' }}>
        <div className="home-section-heading">
          <p className="eyebrow">WHO IS IT FOR</p>
          <h2>Designed for people building their next opportunity.</h2>
        </div>
        <div className="audience-grid">
          {audiences.map(([title, desc]) => (
            <article className="audience-card" key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Why Choose Devfolio */}
      <section className="home-section">
        <div className="home-section-heading">
          <p className="eyebrow">WHY DEVFOLIO</p>
          <h2>Focused on clarity, privacy, and ownership.</h2>
        </div>
        <div className="why-grid">
          {whyDevfolio.map(([title, desc]) => (
            <article className="why-card" key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing Summary */}
      <section className="home-section home-band-white" style={{ maxWidth: 'none', paddingLeft: 'max(26px, calc((100% - 1160px) / 2))', paddingRight: 'max(26px, calc((100% - 1160px) / 2))' }}>
        <div className="home-section-heading">
          <p className="eyebrow">PRICING</p>
          <h2>Start free. Upgrade only when you need more drafts.</h2>
          <p>Transparent plans backed by our Razorpay billing integration.</p>
        </div>
        <div className="plan-grid plan-grid-three">
          <article className="plan-card">
            <p className="eyebrow">01 / FREE</p>
            <h2>Starter</h2>
            <p className="plan-price">₹0 <span>/ forever</span></p>
            <ul>
              <li>Up to 3 saved resume or website drafts</li>
              <li>All 4 website and resume layouts</li>
              <li>A4 PDF resume export</li>
              <li>Public `/p/` portfolio publishing</li>
            </ul>
            <Link className="primary-action" to="/signup">Start Building Free</Link>
          </article>
          <article className="plan-card plan-card-pro">
            <p className="eyebrow">02 / BASE</p>
            <h2>Unlimited Workspace</h2>
            <p className="plan-price">
              {basePrice || 'Configured at checkout'}{' '}
              <span>{basePrice ? `/ ${plan?.interval || 'one time'}` : ''}</span>
            </p>
            <ul>
              <li>Unlimited saved resume and website drafts</li>
              <li>All templates and theme customizations</li>
              <li>Cloudinary profile &amp; project image uploads</li>
              <li>Verified Razorpay one-time checkout</li>
            </ul>
            <Link className="primary-action" to="/pricing">View Base Plan</Link>
          </article>
          <article className="plan-card">
            <p className="eyebrow">03 / CUSTOM</p>
            <h2>Custom Website Development</h2>
            <p className="plan-price">Project-based</p>
            <ul>
              <li>Bespoke website or web app built for you</li>
              <li>Custom design, SEO, and backend APIs</li>
              <li>Direct collaboration with Lalit Saini</li>
            </ul>
            <Link className="primary-action" to="/custom-website-development">Discuss Your Project</Link>
          </article>
        </div>
      </section>

      {/* Custom Website Development Callout */}
      <section className="home-section">
        <div className="home-custom-banner">
          <div>
            <p className="eyebrow">BESPOKE WEB DEVELOPMENT</p>
            <h3>Need a custom website built specifically for your business?</h3>
            <p>
              Beyond the self-service Devfolio builder, I design and develop custom business websites, SaaS applications, dashboards, and e-commerce platforms.
            </p>
          </div>
          <div className="home-custom-banner-actions">
            <Link className="primary-action" to="/custom-website-development">
              Request Custom Website
            </Link>
            <a
              className="preview-btn-outline"
              href="https://w3lalit.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Visit My Portfolio ↗
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="home-section home-faq">
        <div className="home-section-heading">
          <p className="eyebrow">FAQ</p>
          <h2>Common questions before you start.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="home-final-cta">
        <p className="eyebrow">READY WHEN YOU ARE</p>
        <h2>Build your resume and portfolio website today.</h2>
        <p>Start with a template, customize your story, and share your work with confidence.</p>
        <Link className="primary-action" to="/templates">
          Start Building Free <span aria-hidden="true">↗</span>
        </Link>
        <Link className="text-action" to="/pricing">
          Compare plans
        </Link>
      </section>
    </>
  );
}
