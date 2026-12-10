import { Link } from 'react-router-dom';

export default function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><Link to="/" className="wordmark">devfolio<span>.</span></Link><p>A considered home for your projects, experience and next chapter.</p></div><div className="footer-column"><strong>Build</strong><Link to="/templates">Portfolio examples</Link><Link to="/templates?type=resume">Resume examples</Link><Link to="/service">How it works</Link></div><div className="footer-column"><strong>Devfolio</strong><Link to="/pricing">Plans & features</Link><Link to="/contact">Contact</Link><Link to="/dashboard">Your workspace</Link></div><div className="footer-note"><span>Made for thoughtful work.</span><p>Write from experience. Share when you are ready.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Devfolio</span><span>Projects, practice and people.</span></div></footer>;
}
