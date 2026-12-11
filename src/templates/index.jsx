import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import localTemplates from './data';
import { portfolioDemos, resumeDemos } from '../data/demos';
import TemplateCard from '../components/ui/TemplateCard';
import LiveTemplateThumbnail from '../components/ui/LiveTemplateThumbnail';
import WebsitePreview from '../components/WebsitePreview';
import ResumePreview from '../components/ResumePreview';
import { api } from '../lib/api';
import { usePageMeta } from '../lib/seo';
import '../styles/saas.css';
import '../styles/premium.css';

const FILTER_TAGS = [
  'All',
  'Minimal',
  'Modern',
  'Professional',
  'Creative',
  'Student',
  'Developer',
  'Designer',
  'Business',
];

function matchesTag(item, tag) {
  if (tag === 'All') return true;
  if (Array.isArray(item.tags) && item.tags.some((t) => t.toLowerCase() === tag.toLowerCase())) return true;
  const hay = `${item.name} ${item.category || ''} ${item.focus || ''} ${item.description || ''} ${item.content?.personalInfo?.title || ''} ${item.content?.summary || ''}`.toLowerCase();
  if (tag === 'Minimal') return item.template === 'template1' || item.template === 'template2' || hay.includes('minimal') || hay.includes('clean');
  if (tag === 'Modern') return item.template === 'template1' || item.template === 'template4' || hay.includes('product') || hay.includes('modern');
  if (tag === 'Professional') return item.template === 'template2' || hay.includes('engineer') || hay.includes('analyst') || hay.includes('operations');
  if (tag === 'Creative') return item.template === 'template3' || hay.includes('design') || hay.includes('creative') || hay.includes('brand');
  if (tag === 'Student') return hay.includes('student') || hay.includes('graduate') || hay.includes('intern') || hay.includes('junior');
  if (tag === 'Developer') return hay.includes('developer') || hay.includes('engineer') || hay.includes('stack') || hay.includes('backend') || hay.includes('frontend');
  if (tag === 'Designer') return hay.includes('design') || hay.includes('ux') || hay.includes('ui');
  if (tag === 'Business') return hay.includes('product') || hay.includes('business') || hay.includes('consult') || hay.includes('strategy');
  return hay.includes(tag.toLowerCase());
}

export default function TemplatesPage({ defaultType }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const resolvedType = defaultType || (params.get('type') === 'resume' ? 'resume' : 'website');
  const [type, setType] = useState(resolvedType);
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [previewItem, setPreviewItem] = useState(null);
  const [catalog, setCatalog] = useState(localTemplates);

  useEffect(() => {
    setType(defaultType || (params.get('type') === 'resume' ? 'resume' : 'website'));
  }, [defaultType, params]);

  useEffect(() => {
    let active = true;
    api('/templates')
      .then((res) => {
        if (active && Array.isArray(res?.templates) && res.templates.length > 0) {
          setCatalog(
            res.templates.map((t) => {
              const fallback = localTemplates.find((l) => l.id === t.key) || {};
              return { ...fallback, ...t, id: t.key || t.id };
            })
          );
        }
      })
      .catch(() => {
        // Keep local catalog fallback
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!previewItem) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  usePageMeta({
    title: type === 'resume' ? 'Resume Templates' : 'Portfolio Website Templates',
    description:
      type === 'resume'
        ? 'Browse 16 A4 resume templates with live previews and PDF export.'
        : 'Browse 16 responsive portfolio website templates for developers, designers, students, and professionals.',
    path: defaultType ? `/templates/${defaultType}` : '/templates',
  });

  const demos = type === 'website' ? portfolioDemos : resumeDemos;

  const filteredDemos = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = demos.filter((item) => {
      const textMatch =
        !q ||
        `${item.name} ${item.category || item.focus || ''} ${item.content?.summary || ''} ${(item.content?.skills || []).join(' ')}`
          .toLowerCase()
          .includes(q);
      return textMatch && matchesTag(item, activeTag);
    });
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [demos, query, activeTag, sortBy]);

  const filteredLayouts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = catalog.filter((tpl) => {
      const textMatch =
        !q ||
        `${tpl.name} ${tpl.description || ''} ${tpl.category || ''} ${(tpl.tags || []).join(' ')}`.toLowerCase().includes(q);
      return textMatch && matchesTag(tpl, activeTag);
    });
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [catalog, query, activeTag, sortBy]);

  const switchType = (nextType) => {
    setType(nextType);
    if (defaultType) navigate(`/templates/${nextType}`);
  };

  return (
    <main className="content-page templates-page">
      <div className="page-heading-row">
        <div>
          <p className="eyebrow">16 DISTINCT TEMPLATES</p>
          <h1>{type === 'resume' ? 'Resume templates ready for PDF export.' : 'Portfolio website templates built for clarity.'}</h1>
          <p className="page-lede">
            Explore 16 distinct layouts and role-based examples. Preview any design, then customize every section in the live editor.
          </p>
        </div>
        <Link className="text-action" to="/dashboard">Your saved work ↗</Link>
      </div>

      <div className="gallery-type-switch" role="group" aria-label="Choose template category">
        <button type="button" className={type === 'website' ? 'active' : ''} onClick={() => switchType('website')}>
          Portfolio websites <span>{catalog.length} layouts</span>
        </button>
        <button type="button" className={type === 'resume' ? 'active' : ''} onClick={() => switchType('resume')}>
          Resumes <span>{catalog.length} layouts</span>
        </button>
      </div>

      <div className="gallery-filters-bar">
        <div className="filter-pills" role="group" aria-label="Filter templates by style or role">
          {FILTER_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`filter-pill${activeTag === tag ? ' active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="gallery-controls">
          <label className="gallery-search">
            <span className="sr-only">Search templates</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search role, skill, or name"
            />
          </label>
          <select
            aria-label="Sort templates"
            className="gallery-select"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="name">Sort: Name (A–Z)</option>
          </select>
        </div>
      </div>

      <section style={{ marginBottom: '56px' }}>
        <div className="template-grid">
          {filteredLayouts.map(({ key: _tplKey, ...template }, index) => (
            <article className="template-tile" key={template.id}>
              <TemplateCard
                {...template}
                demo={demos[index % demos.length]?.id}
                portfolioType={type}
                onPreview={setPreviewItem}
              />
              <p className="template-index">
                LAYOUT {String(index + 1).padStart(2, '0')} · v{template.version || 1}
              </p>
            </article>
          ))}
        </div>
        {!filteredLayouts.length && (
          <p className="dashboard-empty">
            No layouts match your current filter. Try clearing the search or selecting &ldquo;All&rdquo;.
          </p>
        )}
      </section>

      <section className="layout-collection">
        <div>
          <p className="eyebrow">ROLE-BASED STARTER EXAMPLES</p>
          <h2>Start with realistic sample content.</h2>
          <p className="page-lede">
            Pick an example tailored to your career stage, keep the structure, and replace the details with your own.
          </p>
        </div>
        <div className="demo-grid">
          {filteredDemos.map((demo) => (
            <article className="demo-card" key={demo.id}>
              <div className="demo-thumb-box">
                <LiveTemplateThumbnail type={type} templateId={demo.template} content={demo.content} />
              </div>
              <div className="demo-card-body">
                <p className="eyebrow">
                  {type === 'website' ? 'WEBSITE' : 'RESUME'} · {demo.category || demo.focus}
                </p>
                <h2>{demo.name}</h2>
                <p>{demo.content.summary}</p>
                <div className="demo-skills">
                  {(demo.content.skills || []).slice(0, 4).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
                <div className="demo-card-actions">
                  <Link className="primary-action" to={`/create/${demo.template}?type=${type}&demo=${demo.id}`}>
                    Use Template <span aria-hidden="true">↗</span>
                  </Link>
                  <button
                    type="button"
                    className="preview-btn-outline"
                    onClick={() => setPreviewItem({ templateId: demo.template, type, name: demo.name, demoObj: demo })}
                  >
                    Preview
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {previewItem && (
        <div
          className="template-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewItem.name}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="template-modal">
            <div className="template-modal-header">
              <div>
                <h2>{previewItem.name}</h2>
                <p>
                  {previewItem.type === 'resume' ? 'A4 Resume Layout' : 'Responsive Portfolio Website'} ·{' '}
                  {previewItem.templateId.replace('template', 'Layout ')}
                </p>
              </div>
              <div className="template-modal-actions">
                <Link
                  className="primary-action"
                  to={`/create/${previewItem.templateId}?type=${previewItem.type}&demo=${previewItem.demoObj?.id || ''}`}
                >
                  Use Template ↗
                </Link>
                <button type="button" className="preview-btn-outline" onClick={() => setPreviewItem(null)}>
                  Close
                </button>
              </div>
            </div>
            <div className="template-modal-body">
              {previewItem.type === 'resume' ? (
                <ResumePreview resumeData={previewItem.demoObj?.content} templateId={previewItem.templateId} embedded />
              ) : (
                <WebsitePreview content={previewItem.demoObj?.content} templateId={previewItem.templateId} />
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
