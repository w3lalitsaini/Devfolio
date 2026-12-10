import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import templates from './data';
import { portfolioDemos, resumeDemos } from '../data/demos';
import TemplateCard from '../components/ui/TemplateCard';
import '../styles/saas.css';
import '../styles/premium.css';

export default function TemplatesPage() {
  const [params] = useSearchParams();
  const [type, setType] = useState(params.get('type') === 'resume' ? 'resume' : 'website');
  useEffect(() => { setType(params.get('type') === 'resume' ? 'resume' : 'website'); }, [params]);
  const [query, setQuery] = useState('');
  const demos = type === 'website' ? portfolioDemos : resumeDemos;
  const filtered = useMemo(() => demos.filter(item => `${item.name} ${item.category || item.focus}`.toLowerCase().includes(query.toLowerCase())), [demos, query]);
  return <main className="content-page templates-page">
    <div className="page-heading-row"><div><p className="eyebrow">START WITH A REAL EXAMPLE</p><h1>Make the first move easier.</h1><p className="page-lede">Explore working portfolio stories and resume examples. Keep the structure, replace every detail with your own, and refine the result as you go.</p></div><Link className="text-action" to="/dashboard">Your saved work ↗</Link></div>
    <div className="gallery-type-switch" role="group" aria-label="Choose a starting point"><button className={type === 'website' ? 'active' : ''} onClick={() => setType('website')}>Portfolio websites <span>{portfolioDemos.length} examples</span></button><button className={type === 'resume' ? 'active' : ''} onClick={() => setType('resume')}>Resumes <span>{resumeDemos.length} examples</span></button></div>
    <div className="gallery-toolbar"><div><p className="eyebrow">{type === 'website' ? 'PORTFOLIO STORIES' : 'CAREER STARTING POINTS'}</p><p>{type === 'website' ? 'Each example includes a point of view, selected projects and experience.' : 'Role-specific content structures to help you describe outcomes with clarity.'}</p></div><label className="gallery-search"><span className="sr-only">Search examples</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search examples" /></label></div>
    <div className="demo-grid">{filtered.map((demo, index) => <article className={`demo-card demo-card-${index % 4}`} key={demo.id}><div className="demo-card-top"><span>{type === 'website' ? 'PORTFOLIO' : 'RESUME'}</span><span>{String(index + 1).padStart(2, '0')}</span></div><div className="demo-card-art"><span>{demo.content.personalInfo.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</span><small>{demo.content.personalInfo.title}</small></div><div className="demo-card-body"><p className="eyebrow">{demo.category || demo.focus}</p><h2>{demo.name}</h2><p>{demo.content.summary}</p><div className="demo-skills">{demo.content.skills.slice(0, 4).map(skill => <span key={skill}>{skill}</span>)}</div><Link className="primary-action" to={`/create/${demo.template}?type=${type}&demo=${demo.id}`}>Use this example <span aria-hidden="true">↗</span></Link></div></article>)}</div>
    {!filtered.length && <p className="dashboard-empty">No examples match that search. Try a role, field, or skill.</p>}
    <section className="layout-collection"><div><p className="eyebrow">FOUR NEW DIRECTIONS</p><h2>Choose a visual layout.</h2><p className="page-lede">Made for clear reading, deliberate spacing and the details that make each project yours.</p></div><div className="template-grid">{templates.map((template, index) => <article className="template-tile" key={template.id}><TemplateCard {...template} demo={demos[index % demos.length]?.id} portfolioType={type} /><p className="template-index">LAYOUT {String(index + 1).padStart(2, '0')}</p></article>)}</div></section>
  </main>;
}
