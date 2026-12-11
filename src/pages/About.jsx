import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';

export default function About() {
  usePageMeta({
    title: 'About Devfolio',
    description: 'Devfolio gives builders a calm place to shape project stories, publish a portfolio website, and prepare an A4 resume.',
    path: '/about',
  });

  return (
    <main className="content-page policy-page">
      <p className="eyebrow">ABOUT DEVFOLIO</p>
      <h1>Good work deserves a thoughtful introduction.</h1>
      <p className="page-lede">
        Devfolio gives builders a calm place to shape project stories, publish a portfolio and prepare a resume—without starting from a blank page. Built by{' '}
        <a href="https://w3lalit.vercel.app/" target="_blank" rel="noreferrer" style={{ color: 'var(--green)', fontWeight: 600 }}>
          Lalit Saini
        </a>
        .
      </p>
      <div className="about-values">
        <article>
          <span>01</span>
          <h2>Make the work legible</h2>
          <p>Show the context, your contribution and the outcome so a reader can understand what changed.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Keep authorship human</h2>
          <p>Practical prompts help you find the story. The facts, voice and decisions stay yours.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Share on your terms</h2>
          <p>Draft privately, preview the result and publish only when you are ready.</p>
        </article>
      </div>
      <div className="hero-actions">
        <Link className="primary-action" to="/templates">Explore the templates ↗</Link>
        <Link className="text-action" to="/custom-website-development">Need a custom website?</Link>
      </div>
    </main>
  );
}
