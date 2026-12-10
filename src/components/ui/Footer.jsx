import { Link } from 'react-router-dom';

export default function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><Link to="/" className="wordmark">devfolio<span>.</span></Link><p>A simple home for your developer work.</p><nav aria-label="Footer navigation"><Link to="/templates">Templates</Link><Link to="/pricing">Pricing</Link><Link to="/contact">Contact</Link><Link to="/dashboard">Your workspace</Link></nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Devfolio</span><span>Built for people who make things.</span></div></footer>;
}
