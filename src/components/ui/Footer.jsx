import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner footer-expanded">
        <div className="footer-brand">
          <Link to="/" className="wordmark">
            devfolio<span>.</span>
          </Link>
          <p>
            Build your professional resume and portfolio website in one focused workspace.
          </p>
          <div className="footer-custom-callout">
            <p className="footer-callout-title">Need a custom website? Let&apos;s work together.</p>
            <div className="footer-callout-links">
              <Link to="/custom-website-development" className="footer-callout-btn">
                Contact Me for Custom Website
              </Link>
              <a
                href="https://w3lalit.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="footer-portfolio-link"
              >
                Visit My Portfolio ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-column">
          <strong>Product</strong>
          <Link to="/templates/resume">Resume Builder</Link>
          <Link to="/templates/website">Website Builder</Link>
          <Link to="/templates">Templates</Link>
          <Link to="/service">How it works</Link>
          <Link to="/pricing">Pricing</Link>
        </div>

        <div className="footer-column">
          <strong>Services &amp; Info</strong>
          <Link to="/custom-website-development">Custom Website Development</Link>
          <a href="https://w3lalit.vercel.app/" target="_blank" rel="noreferrer">
            Lalit Saini Portfolio ↗
          </a>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/faq">Help / FAQ</Link>
        </div>

        <div className="footer-column">
          <strong>Legal</strong>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Devfolio. All rights reserved.</span>
        <span>
          Built by{' '}
          <a href="https://w3lalit.vercel.app/" target="_blank" rel="noreferrer">
            Lalit Saini
          </a>
        </span>
      </div>
    </footer>
  );
}
