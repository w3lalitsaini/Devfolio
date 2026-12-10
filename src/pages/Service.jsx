import { Link } from 'react-router-dom';

export default function Service() {
  return <main className="content-page"><p className="eyebrow">THE EDITOR</p><h1>A focused place to shape your developer portfolio.</h1><p className="page-lede">Start from a clean layout, describe the work in your own words, then keep a private draft in your account or download a PDF to share.</p><div className="detail-steps service-steps"><article><span>01</span><h3>Choose a layout</h3><p>Use one of the available portfolio starting points and adapt the content to your work.</p></article><article><span>02</span><h3>Make it yours</h3><p>Edit your introduction, skills, experience, education, and project links in one place.</p></article><article><span>03</span><h3>Save or export</h3><p>Sign in to save up to three drafts on the free plan, or export the current view as a PDF.</p></article></div><Link className="primary-action" to="/templates">Browse templates <span aria-hidden="true">↗</span></Link></main>;
}
