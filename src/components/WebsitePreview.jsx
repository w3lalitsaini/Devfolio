import '../styles/website.css';
import '../styles/premium.css';
import '../styles/templates16.css';
import { safeExternalUrl } from '../lib/safeUrl';

export default function WebsitePreview({ content, templateId = 'template1' }) {
  const { personalInfo = {}, summary = '', experience = [], education = [], projects = [], skills = [], awards = [], languages = [], theme = {} } = content || {};
  const firstName = personalInfo.name?.trim().split(/\s+/)[0] || 'Hello';
  const links = [['Website', personalInfo.portfolio], ['GitHub', personalInfo.github], ['LinkedIn', personalInfo.linkedin]].map(([label, href]) => [label, safeExternalUrl(href)]).filter(([, href]) => href);
  const customStyle = theme?.accent ? { '--site-accent': theme.accent } : undefined;
  return <article className={`website-preview site-layout-${templateId}`} style={customStyle}>
    <div className="site-preview-nav"><span>{personalInfo.name || 'Your name'}</span><div><a href="#work">Work</a><a href="#about">About</a><a href={`mailto:${encodeURIComponent(personalInfo.email || '')}`}>Contact</a></div></div>
    <section className="site-preview-hero"><p className="eyebrow">{personalInfo.title || 'Independent creative & developer'}{personalInfo.location ? ` · ${personalInfo.location}` : ''}</p><h2>{firstName} builds<br /><em>useful things.</em></h2><p>{summary || 'A short introduction to the work, values and questions that shape what I make.'}</p><div className="site-preview-links">{links.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}</div></section>
    <section className="site-preview-work" id="work"><div className="site-preview-section-title"><p className="eyebrow">SELECTED WORK</p><span>{String(projects.length).padStart(2, '0')} PROJECTS</span></div><div className="site-preview-projects">{projects.map((project, index) => <article className="site-project" key={`${project.title}-${index}`}><div className={`site-project-art site-project-art-${index % 4}`}>{project.image ? <img src={project.image} alt={`${project.title} project`} /> : <span>{String(index + 1).padStart(2, '0')}</span>}</div><div className="site-project-copy"><p>PROJECT {String(index + 1).padStart(2, '0')}</p><h3>{project.title || 'Untitled project'}</h3><span>{project.description || 'Add a sentence about the problem, the approach and the result.'}</span>{safeExternalUrl(project.link) && <a href={safeExternalUrl(project.link)} target="_blank" rel="noreferrer">Visit project ↗</a>}</div></article>)}</div></section>
    <section className="site-preview-about" id="about"><div><p className="eyebrow">A LITTLE ABOUT ME</p><h3>Good work starts with listening.</h3></div><div>{experience.map((item, index) => <article className="site-preview-experience" key={`${item.company}-${index}`}><span>{item.duration}</span><div><strong>{item.role}</strong><small>{item.company}</small><p>{item.description}</p></div></article>)}<div className="site-preview-skills"><p className="eyebrow">TOOLS & PRACTICE</p><div>{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div></div></section>
    <section className="site-preview-contact"><p className="eyebrow">HAVE A GOOD QUESTION?</p><h3>Let’s make something<br /><em>matter.</em></h3><a href={`mailto:${personalInfo.email || ''}`}>{personalInfo.email || 'Add your email'} ↗</a></section>
    <footer className="site-preview-footer"><span>{personalInfo.name || 'Your name'}</span><span>{[personalInfo.location, education[0]?.institute, awards[0], languages[0]].filter(Boolean).join(' · ')}</span></footer>
  </article>;
}
