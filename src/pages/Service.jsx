import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';
import '../styles/saas.css';

const steps = [
  ['01', 'Pick a starting point', 'Choose a portfolio story to adapt, a resume example for your role, or a visual layout you want to make your own.'],
  ['02', 'Write from what you know', 'Add your responsibilities, decisions, collaborators and outcomes. Short, specific detail helps readers understand your contribution.'],
  ['03', 'Review the complete page', 'The editor keeps your writing beside a live preview. Change the layout, check every link and see what needs more context.'],
  ['04', 'Keep it private or share it', 'Save work in your account. Publish a unique portfolio address when you are ready, or download your resume as a PDF.'],
];

export default function Service() {
  usePageMeta({
    title: 'How It Works',
    description: 'Learn how Devfolio helps you build a resume and portfolio website in four structured steps.',
    path: '/service',
  });
  return <main className="content-page service-page"><div className="service-intro"><p className="eyebrow">HOW DEVFOLIO WORKS</p><h1>A thoughtful introduction to the work you do.</h1><p className="page-lede">Devfolio gives you one place to build a project website and a resume. The structure is ready; the perspective and evidence come from you.</p><div className="service-actions"><Link className="primary-action" to="/templates">Explore examples ↗</Link><Link className="text-action" to="/pricing">Compare plans</Link></div></div>
    <section className="service-detail-section"><p className="eyebrow">A PRACTICAL WORKFLOW</p><h2>Build it in steps that leave room to think.</h2><div className="service-step-list">{steps.map(([number, title, body]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
    <section className="service-detail-section service-tools"><div><p className="eyebrow">A USEFUL SET OF TOOLS</p><h2>Spend time on the story, not the setup.</h2></div><div className="service-feature-grid"><article><h3>Real role-based examples</h3><p>Use examples across engineering, design, climate, civic tech, healthcare, education and more as writing references.</p></article><article><h3>Live preview</h3><p>See how headings, project descriptions, images and links fit together before you save or publish.</p></article><article><h3>Project images</h3><p>Upload project and profile images to your own Cloudinary account through a signed, authenticated upload.</p></article><article><h3>Private drafts</h3><p>Keep a work in progress private. Publish only when the details and public link are ready.</p></article><article><h3>Resume export</h3><p>Use A4 layouts and download a PDF for a job application or an offline conversation.</p></article><article><h3>Account control</h3><p>See saved projects, manage your plan, verify access with email codes and remove your account when needed.</p></article></div></section>
    <section className="service-writing"><div><p className="eyebrow">EDITORIAL GUIDANCE</p><h2>Show the thinking behind the result.</h2></div><p>For each project, name the people it served, the part you owned and what changed after the work shipped. If the outcome is still unfolding, explain what you learned or what the next measure will be. Clear context gives a reader a better starting point for a conversation.</p></section>
    <section className="service-final"><p className="eyebrow">READY TO START</p><h2>Begin with one project worth explaining.</h2><Link className="primary-action" to="/templates">Choose a portfolio or resume example ↗</Link></section>
  </main>;
}
