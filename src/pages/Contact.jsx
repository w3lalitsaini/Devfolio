import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';

export default function Contact() {
  usePageMeta({
    title: 'Contact',
    description: 'Get in touch for Devfolio support or request custom website development with Lalit Saini.',
    path: '/contact',
  });

  return (
    <main className="content-page contact-page">
      <p className="eyebrow">CONTACT</p>
      <h1>Questions, support, or custom website inquiries.</h1>
      <p className="page-lede">
        For Devfolio bug reports or feature suggestions, open an issue on GitHub (please omit passwords or private data). If you are looking to hire Lalit Saini for custom website development, use the dedicated project inquiry form.
      </p>
      <div className="hero-actions" style={{ marginTop: '24px' }}>
        <Link className="primary-action" to="/custom-website-development">
          Custom Website Inquiry <span aria-hidden="true">↗</span>
        </Link>
        <a
          className="preview-btn-outline"
          href="https://github.com/w3lalitsaini/Devfolio/issues/new"
          target="_blank"
          rel="noreferrer"
        >
          Open a GitHub issue ↗
        </a>
        <a
          className="text-action"
          href="https://w3lalit.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          Visit Lalit Saini&apos;s Portfolio ↗
        </a>
      </div>
    </main>
  );
}
