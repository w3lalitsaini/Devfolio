import templates from './data';
import TemplateCard from '../components/ui/TemplateCard';
import { Link } from 'react-router-dom';

export default function TemplatesPage() {
  return <main className="content-page templates-page"><div className="page-heading-row"><div><p className="eyebrow">THE STARTING POINT</p><h1>Choose a layout.</h1><p className="page-lede">Each one is a different way to introduce your work. You can change every detail in the editor.</p></div><Link className="text-action" to="/dashboard">Your saved work ↗</Link></div><div className="template-grid">{templates.map((template, index) => <article className="template-tile" key={template.id}><TemplateCard {...template} /><p className="template-index">LAYOUT {String(index + 1).padStart(2, '0')}</p></article>)}</div></main>;
}
