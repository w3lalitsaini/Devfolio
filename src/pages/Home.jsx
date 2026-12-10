import Landing from '../components/Landing';
import { Link } from 'react-router-dom';
import { portfolioDemos } from '../data/demos';
import '../styles/saas.css';

const workflow = [
  ['01', 'Start with a direction', 'Choose a portfolio website or a resume. Begin from a layout, a role-specific example, or an empty page.'],
  ['02', 'Gather the details that matter', 'Write a concise introduction, add the projects you want people to remember, and explain your role in each one.'],
  ['03', 'Shape the reading experience', 'Adjust the order and wording until someone can understand your work, your decisions, and what you want to do next.'],
  ['04', 'Preview, save and share', 'Review the desktop and mobile presentation, save it to your workspace, publish a public link, or download a resume PDF.'],
];
const faqs = [
  ['Can I build both a portfolio website and a resume?', 'Yes. The editor switches between a responsive project website and an A4 resume with PDF export. Save separate drafts for each.'],
  ['Do I need to finish everything before saving?', 'No. Save a draft as soon as you create an account, return to it later, and keep editing until the story feels complete.'],
  ['How do public portfolio links work?', 'Choose a unique link in the editor and publish when you are ready. You can unpublish it from the same place.'],
  ['Can I add project and profile images?', 'Yes. Upload JPEG, PNG or WebP images from the editor. Images are stored in your Cloudinary account after uploads are configured.'],
  ['Does Devfolio write my experience for me?', 'The editor gives you focused prompts and a live preview. You choose the facts and wording, so the final portfolio reflects your own work.'],
];

export default function Home() {
  return <>
    <Landing />
    <section className="home-section home-workflow"><div className="home-section-heading"><p className="eyebrow">A WORKING PROCESS</p><h2>From first notes to a page you can stand behind.</h2><p>Keep the steps small. The editor helps you see how each detail changes the whole story.</p></div><div className="workflow-grid">{workflow.map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div><Link className="text-action" to="/templates">Explore the examples <span aria-hidden="true">↗</span></Link></section>
    <section className="home-section home-output"><div className="home-section-heading"><p className="eyebrow">TWO WAYS TO INTRODUCE YOUR WORK</p><h2>One workspace, two useful outcomes.</h2><p>Use the format that fits the conversation. Your projects, experience and links stay editable.</p></div><div className="output-cards"><article className="output-card output-website"><p className="eyebrow">PORTFOLIO WEBSITE</p><h3>Give selected work room to breathe.</h3><p>Bring projects, working decisions, experience and a contact route into a responsive public page.</p><ul><li>Curated project stories</li><li>Experience and skill sections</li><li>Custom public link with publish controls</li></ul><Link to="/templates">Browse website examples ↗</Link></article><article className="output-card output-resume"><p className="eyebrow">RESUME & PDF</p><h3>Make your experience easy to scan.</h3><p>Present roles, dates, education, skills and outcomes in a clean A4 layout that exports as PDF.</p><ul><li>Four typographic layouts</li><li>Live preview while editing</li><li>Print-ready PDF download</li></ul><Link to="/templates">Browse resume examples ↗</Link></article></div></section>
    <section className="home-section home-example-section"><div className="home-section-heading"><p className="eyebrow">EXAMPLE WORKSPACES</p><h2>See different ways to tell the story.</h2><p>Examples cover different roles and industries so you can find a useful starting point and adapt it to your own work.</p></div><div className="home-demo-row">{portfolioDemos.slice(0, 3).map(demo => <Link className="home-demo-card" key={demo.id} to={`/create/${demo.template}?type=website&demo=${demo.id}`}><span>{demo.category.toUpperCase()}</span><h3>{demo.name}</h3><p>{demo.content.summary}</p><b>Open this example ↗</b></Link>)}</div><Link className="text-action" to="/templates">See all portfolio and resume examples ↗</Link></section>
    <section className="home-section home-writing"><div><p className="eyebrow">WRITE WITH YOUR OWN EVIDENCE</p><h2>Let the work do the talking.</h2><p>A clear project story gives a reader enough context to understand why it mattered and what you contributed. The editor keeps the writing practical with prompts you can answer from your own experience.</p><Link className="primary-action" to="/templates">Start with a project example ↗</Link></div><div className="writing-prompt-card"><span>PROJECT STORY</span><ol><li>What was difficult for the person or team using it?</li><li>What part did you own, decide, or build?</li><li>What changed after the work shipped?</li></ol><small>Use concrete details you can explain in a conversation.</small></div></section>
    <section className="home-section home-faq"><div className="home-section-heading"><p className="eyebrow">COMMON QUESTIONS</p><h2>Details before you begin.</h2></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    <section className="home-final-cta"><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2>Your next opportunity should find the right work.</h2><p>Pick one example, make it yours, and save a draft to continue when you have more time.</p><Link className="primary-action" to="/templates">Choose your starting point ↗</Link><Link className="text-action" to="/pricing">Compare plans</Link></section>
  </>;
}
