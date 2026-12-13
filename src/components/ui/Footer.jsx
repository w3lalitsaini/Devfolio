import { Link } from 'react-router-dom';
import {
  FiCode,
  FiCreditCard,
  FiExternalLink,
  FiFileText,
  FiGlobe,
  FiHelpCircle,
  FiInfo,
  FiLayers,
  FiLock,
  FiMail,
  FiShield,
} from 'react-icons/fi';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner footer-expanded">
        <div className="footer-brand">
          <BrandLogo />
          <p>
            Build your professional resume and portfolio website in one focused workspace.
          </p>
          <div className="footer-custom-callout">
            <p className="footer-callout-title">Need a custom website? Let&apos;s work together.</p>
            <div className="footer-callout-links">
              <Link to="/custom-website-development" className="footer-callout-btn nav-with-icon">
                <FiCode aria-hidden="true" />
                <span>Contact Me for Custom Website</span>
              </Link>
              <a
                href="https://w3lalit.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="footer-portfolio-link nav-with-icon"
              >
                <FiExternalLink aria-hidden="true" />
                <span>Visit My Portfolio ↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-column">
          <strong>Product</strong>
          <Link to="/templates/resume" className="nav-with-icon">
            <FiFileText aria-hidden="true" />
            <span>Resume Builder</span>
          </Link>
          <Link to="/templates/website" className="nav-with-icon">
            <FiGlobe aria-hidden="true" />
            <span>Website Builder</span>
          </Link>
          <Link to="/templates" className="nav-with-icon">
            <FiLayers aria-hidden="true" />
            <span>Templates</span>
          </Link>
          <Link to="/service" className="nav-with-icon">
            <FiHelpCircle aria-hidden="true" />
            <span>How it works</span>
          </Link>
          <Link to="/pricing" className="nav-with-icon">
            <FiCreditCard aria-hidden="true" />
            <span>Pricing</span>
          </Link>
        </div>

        <div className="footer-column">
          <strong>Services &amp; Info</strong>
          <Link to="/custom-website-development" className="nav-with-icon">
            <FiCode aria-hidden="true" />
            <span>Custom Website Development</span>
          </Link>
          <a href="https://w3lalit.vercel.app/" target="_blank" rel="noreferrer" className="nav-with-icon">
            <FiExternalLink aria-hidden="true" />
            <span>Lalit Saini Portfolio ↗</span>
          </a>
          <Link to="/about" className="nav-with-icon">
            <FiInfo aria-hidden="true" />
            <span>About</span>
          </Link>
          <Link to="/contact" className="nav-with-icon">
            <FiMail aria-hidden="true" />
            <span>Contact</span>
          </Link>
          <Link to="/faq" className="nav-with-icon">
            <FiHelpCircle aria-hidden="true" />
            <span>Help / FAQ</span>
          </Link>
        </div>

        <div className="footer-column">
          <strong>Legal</strong>
          <Link to="/privacy" className="nav-with-icon">
            <FiLock aria-hidden="true" />
            <span>Privacy Policy</span>
          </Link>
          <Link to="/terms" className="nav-with-icon">
            <FiFileText aria-hidden="true" />
            <span>Terms &amp; Conditions</span>
          </Link>
          <Link to="/cookies" className="nav-with-icon">
            <FiShield aria-hidden="true" />
            <span>Cookie Policy</span>
          </Link>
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
