import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api';

export function AdminTemplatesPanel({ setError, setNotice }) {
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await api('/admin/templates');
      setItems(res.templates || []);
    } catch (err) {
      setError(err.message);
    }
  }, [setError]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleStatus(tpl, nextAction) {
    if (!tpl._id) {
      setError('Run template seeding on the backend first to manage catalog state.');
      return;
    }
    setBusy(tpl._id);
    setError('');
    try {
      await api(`/admin/templates/${tpl._id}/${nextAction}`, { method: 'POST' });
      setNotice(`Template ${tpl.name} ${nextAction === 'publish' ? 'published' : 'archived'}.`);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy('');
    }
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Key</th>
            <th>Name</th>
            <th>Category</th>
            <th>Renderer</th>
            <th>Status</th>
            <th>Order</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((tpl) => (
            <tr key={tpl.key}>
              <td><code>{tpl.key}</code></td>
              <td><strong>{tpl.name}</strong><small>{tpl.description}</small></td>
              <td>{tpl.category}</td>
              <td><code>{tpl.rendererKey}</code></td>
              <td>{tpl.status}</td>
              <td>{tpl.sortOrder}</td>
              <td>
                {tpl._id ? (
                  tpl.status === 'published' ? (
                    <button type="button" className="cancel-action" disabled={busy === tpl._id} onClick={() => toggleStatus(tpl, 'archive')}>
                      Archive
                    </button>
                  ) : (
                    <button type="button" className="secondary-action" disabled={busy === tpl._id} onClick={() => toggleStatus(tpl, 'publish')}>
                      Publish
                    </button>
                  )
                ) : (
                  <small>Seeded fallback</small>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminCmsPagesPanel({ setError, setNotice }) {
  const [pages, setPages] = useState([]);
  const [form, setForm] = useState({ key: '', title: '', slug: '', body: '' });
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await api('/admin/cms/pages');
      setPages(res.pages || []);
    } catch (err) {
      setError(err.message);
    }
  }, [setError]);

  useEffect(() => {
    load();
  }, [load]);

  async function createPage(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/admin/cms/pages', {
        method: 'POST',
        body: JSON.stringify({
          key: form.key,
          title: form.title,
          slug: form.slug || form.key,
          blocks: form.body ? [{ type: 'richText', heading: form.title, body: form.body }] : [],
        }),
      });
      setForm({ key: '', title: '', slug: '', body: '' });
      setNotice('CMS page draft created.');
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function changeState(page, action) {
    setError('');
    try {
      await api(`/admin/cms/pages/${page._id}/${action}`, { method: 'POST' });
      setNotice(`CMS page ${page.key} ${action}ed.`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <form className="admin-create-form" onSubmit={createPage}>
        <div>
          <p className="eyebrow">WEBSITE CMS</p>
          <h2>Create CMS page</h2>
          <p className="field-note">Drafts remain private until published. Content uses structured safe blocks.</p>
        </div>
        <div className="admin-create-fields">
          <input required placeholder="Key (e.g. home-banner)" value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} />
          <input required placeholder="Page title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Slug (e.g. home-banner)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          <input placeholder="Initial body text" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <button className="primary-action" disabled={busy}>Create draft</button>
        </div>
      </form>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Key</th>
              <th>Title</th>
              <th>Status</th>
              <th>Blocks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pages.map((p) => (
              <tr key={p._id}>
                <td><code>{p.key}</code></td>
                <td>{p.title}</td>
                <td>{p.status}</td>
                <td>{p.blocks?.length || 0}</td>
                <td>
                  {p.status !== 'published' ? (
                    <button type="button" className="secondary-action" onClick={() => changeState(p, 'publish')}>Publish</button>
                  ) : (
                    <button type="button" className="cancel-action" onClick={() => changeState(p, 'archive')}>Archive</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function AdminMediaPanel({ setError, setNotice }) {
  const [media, setMedia] = useState([]);

  const load = useCallback(async () => {
    try {
      const res = await api('/admin/media');
      setMedia(res.media || []);
    } catch (err) {
      setError(err.message);
    }
  }, [setError]);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(item) {
    if (!window.confirm(`Delete media ${item.publicId}? Deletion is blocked if still referenced by a portfolio.`)) return;
    setError('');
    try {
      await api(`/admin/media/${item._id}`, { method: 'DELETE' });
      setNotice('Media asset deleted.');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Preview</th>
            <th>Owner</th>
            <th>Format / Size</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {media.map((m) => (
            <tr key={m._id}>
              <td>
                <img src={m.secureUrl} alt={m.altText || 'Uploaded asset'} style={{ width: '48px', height: '36px', objectFit: 'cover', borderRadius: '4px' }} />
              </td>
              <td>{m.owner?.email || 'Unknown'}</td>
              <td>{m.format?.toUpperCase()} · {Math.round((m.bytes || 0) / 1024)} KB</td>
              <td>{new Date(m.createdAt).toLocaleDateString()}</td>
              <td>
                <button type="button" className="danger-action" onClick={() => remove(m)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminCommunityPanel({ mode, setError, setNotice }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ a: '', b: '', c: '' });
  const endpoint = mode === 'testimonials' ? '/admin/testimonials' : '/admin/announcements';

  const load = useCallback(async () => {
    try {
      const res = await api(endpoint);
      setItems(res[mode] || []);
    } catch (err) {
      setError(err.message);
    }
  }, [endpoint, mode, setError]);

  useEffect(() => {
    load();
  }, [load]);

  async function create(e) {
    e.preventDefault();
    setError('');
    try {
      const payload =
        mode === 'testimonials'
          ? { authorName: form.a, authorRole: form.b, quote: form.c }
          : { title: form.a, message: form.c, linkText: form.b };
      await api(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      setForm({ a: '', b: '', c: '' });
      setNotice(`${mode === 'testimonials' ? 'Testimonial' : 'Announcement'} created.`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function setStatus(item, status) {
    setError('');
    try {
      await api(`${endpoint}/${item._id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
      setNotice('Status updated.');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(item) {
    setError('');
    try {
      await api(`${endpoint}/${item._id}`, { method: 'DELETE' });
      setNotice('Removed.');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <form className="admin-create-form" onSubmit={create}>
        <div>
          <p className="eyebrow">{mode.toUpperCase()}</p>
          <h2>Add {mode === 'testimonials' ? 'testimonial' : 'announcement'}</h2>
        </div>
        <div className="admin-create-fields">
          <input required placeholder={mode === 'testimonials' ? 'Author name' : 'Title'} value={form.a} onChange={(e) => setForm({ ...form, a: e.target.value })} />
          <input placeholder={mode === 'testimonials' ? 'Author role' : 'Link label (optional)'} value={form.b} onChange={(e) => setForm({ ...form, b: e.target.value })} />
          <input required placeholder={mode === 'testimonials' ? 'Quote' : 'Message'} value={form.c} onChange={(e) => setForm({ ...form, c: e.target.value })} />
          <button className="primary-action">Create</button>
        </div>
      </form>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>{mode === 'testimonials' ? 'Author' : 'Title'}</th>
              <th>Content</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td><strong>{item.authorName || item.title}</strong><small>{item.authorRole || item.linkText}</small></td>
                <td style={{ whiteSpace: 'normal', maxWidth: '380px' }}>{item.quote || item.message}</td>
                <td>
                  <select value={item.status} onChange={(e) => setStatus(item, e.target.value)}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </td>
                <td>
                  <button type="button" className="danger-action" onClick={() => remove(item)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function AdminSettingsPanel({ setError, setNotice }) {
  const [brand, setBrand] = useState({ siteName: 'Devfolio', tagline: '', defaultTheme: 'system', accentColor: '#176b4e' });
  const [seo, setSeo] = useState({ defaultTitle: '', defaultDescription: '', allowPortfolioIndexing: true });

  useEffect(() => {
    api('/admin/settings/brand').then((r) => r.data && setBrand((b) => ({ ...b, ...r.data }))).catch((e) => setError(e.message));
    api('/admin/settings/seo').then((r) => r.data && setSeo((s) => ({ ...s, ...r.data }))).catch((e) => setError(e.message));
  }, [setError]);

  async function save(key, data) {
    setError('');
    try {
      await api(`/admin/settings/${key}`, { method: 'PATCH', body: JSON.stringify(data) });
      setNotice(`${key.toUpperCase()} settings saved.`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="why-grid">
      <article className="admin-create-form" style={{ gridTemplateColumns: '1fr', margin: 0 }}>
        <h2>Brand settings</h2>
        <div className="admin-create-fields" style={{ gridTemplateColumns: '1fr' }}>
          <input placeholder="Site name" value={brand.siteName} onChange={(e) => setBrand({ ...brand, siteName: e.target.value })} />
          <input placeholder="Tagline" value={brand.tagline} onChange={(e) => setBrand({ ...brand, tagline: e.target.value })} />
          <select value={brand.defaultTheme} onChange={(e) => setBrand({ ...brand, defaultTheme: e.target.value })}>
            <option value="system">System default</option>
            <option value="light">Light default</option>
            <option value="dark">Dark default</option>
          </select>
          <button type="button" className="primary-action" onClick={() => save('brand', brand)}>Save brand</button>
        </div>
      </article>
      <article className="admin-create-form" style={{ gridTemplateColumns: '1fr', margin: 0 }}>
        <h2>SEO settings</h2>
        <div className="admin-create-fields" style={{ gridTemplateColumns: '1fr' }}>
          <input placeholder="Default SEO title" value={seo.defaultTitle} onChange={(e) => setSeo({ ...seo, defaultTitle: e.target.value })} />
          <input placeholder="Default SEO description" value={seo.defaultDescription} onChange={(e) => setSeo({ ...seo, defaultDescription: e.target.value })} />
          <button type="button" className="primary-action" onClick={() => save('seo', seo)}>Save SEO</button>
        </div>
      </article>
    </div>
  );
}

export function AdminAuditAndSystemPanel({ mode, setError }) {
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (mode === 'audit') {
      api('/admin/audit-logs').then((r) => setLogs(r.auditLogs || [])).catch((e) => setError(e.message));
    } else {
      api('/admin/system-status').then((r) => setStatus(r.status || null)).catch((e) => setError(e.message));
    }
  }, [mode, setError]);

  if (mode === 'system') {
    if (!status) return <p className="page-lede">Loading system status…</p>;
    return (
      <div className="admin-stat-grid">
        {[
          ['Node Runtime', status.nodeVersion],
          ['Email Delivery', status.emailReady ? 'Configured' : 'Not configured'],
          ['Brevo HTTPS API', status.brevoApiConfigured ? 'Configured' : 'Not configured'],
          ['Cloudinary Media', status.cloudinaryReady ? 'Configured' : 'Not configured'],
          ['Razorpay Billing', status.razorpayReady ? 'Configured' : 'Not configured'],
          ['Render Host', status.renderEnv ? 'Active' : 'Local / Other'],
        ].map(([label, val]) => (
          <article key={label}>
            <span>{label}</span>
            <strong>{val}</strong>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Actor</th>
            <th>Action</th>
            <th>Target</th>
            <th>Summary</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{log.actorEmail || 'Admin'}</td>
              <td><code>{log.action}</code></td>
              <td>{log.targetType}</td>
              <td style={{ whiteSpace: 'normal', maxWidth: '340px' }}>{log.summary}</td>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
