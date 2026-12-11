import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import templateList from '../templates/data';
import {
  AdminAuditAndSystemPanel,
  AdminCmsPagesPanel,
  AdminCommunityPanel,
  AdminMediaPanel,
  AdminSettingsPanel,
  AdminTemplatesPanel,
} from '../components/admin/AdminCmsPanels';
import '../styles/saas.css';

const tabs = [
  ['overview', 'Overview'],
  ['users', 'Users'],
  ['portfolios', 'Portfolios'],
  ['templates', 'Templates'],
  ['cms', 'Website CMS'],
  ['media', 'Media'],
  ['inquiries', 'Inquiries'],
  ['testimonials', 'Testimonials'],
  ['announcements', 'Announcements'],
  ['settings', 'Brand & SEO'],
  ['billing', 'Bills & events'],
  ['audit', 'Audit log'],
  ['system', 'System'],
];
const CORE_TABS = new Set(['overview', 'users', 'portfolios', 'inquiries', 'billing']);

export default function Admin() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [data, setData] = useState({});
  const [overview, setOverview] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState('');
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });
  const [newPortfolio, setNewPortfolio] = useState({ ownerEmail: '', title: '', template: 'template1', portfolioType: 'website' });
  const [page, setPage] = useState(1);
  const [totals, setTotals] = useState({});

  const load = useCallback(async (selected, term = '', pageNumber = 1) => {
    if (!CORE_TABS.has(selected)) return;
    setError('');
    try {
      if (selected === 'overview') { const result = await api('/admin/overview'); setOverview(result.overview); }
      else {
        const query = new URLSearchParams({ page: String(pageNumber), limit: '50', ...(selected !== 'billing' && term ? { search: term } : {}) });
        const result = await api(`/admin/${selected}?${query}`);
        const items = result[selected] || [];
        setData(current => ({ ...current, [selected]: pageNumber > 1 ? [...(current[selected] || []), ...items] : items }));
        setTotals(current => ({ ...current, [selected]: result.total }));
        setPage(pageNumber);
      }
    } catch (err) {
      if (err.message.includes('sign in')) navigate('/signin?next=%2Fadmin', { replace: true });
      else if (err.message.includes('Admin access')) navigate('/dashboard', { replace: true });
      else setError(err.message);
    }
  }, [navigate]);
  useEffect(() => { load(tab, '', 1); }, [tab, load]);

  async function updateUser(user, patch) {
    setBusy(user._id); setError('');
    try { const result = await api(`/admin/users/${user._id}`, { method: 'PATCH', body: JSON.stringify(patch) }); setNotice(result.message || 'User updated.'); await load('users', search, page); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }
  async function deleteUser(user) {
    if (!window.confirm(`Delete ${user.email} and their saved portfolios? Razorpay payment history remains available for reference.`)) return;
    setBusy(user._id); setError('');
    try { await api(`/admin/users/${user._id}`, { method: 'DELETE' }); setData(current => ({ ...current, users: current.users.filter(item => item._id !== user._id) })); setNotice('User and portfolios deleted.'); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }
  async function createUser(event) {
    event.preventDefault(); setBusy('create'); setError(''); setNotice('');
    try { const result = await api('/admin/users', { method: 'POST', body: JSON.stringify(newUser) }); setNotice(result.message); setNewUser({ name: '', email: '', password: '' }); await load('users', search, 1); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }
  async function updatePortfolio(item, patch) {
    setBusy(item._id); setError('');
    try { const { portfolio } = await api(`/admin/portfolios/${item._id}`, { method: 'PATCH', body: JSON.stringify(patch) }); setData(current => ({ ...current, portfolios: current.portfolios.map(row => row._id === item._id ? { ...row, ...portfolio } : row) })); setNotice('Portfolio updated.'); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }
  async function createPortfolio(event) {
    event.preventDefault(); setBusy('portfolio-create'); setError(''); setNotice('');
    try { await api('/admin/portfolios', { method: 'POST', body: JSON.stringify(newPortfolio) }); setNotice('Draft created for the account.'); setNewPortfolio({ ownerEmail: '', title: '', template: 'template1', portfolioType: 'website' }); await load('portfolios', search, 1); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }
  async function deletePortfolio(item) {
    if (!window.confirm(`Delete “${item.title}”?`)) return;
    setBusy(item._id); setError('');
    try { await api(`/admin/portfolios/${item._id}`, { method: 'DELETE' }); setData(current => ({ ...current, portfolios: current.portfolios.filter(row => row._id !== item._id) })); setNotice('Portfolio deleted.'); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }
  async function updateInquiry(item, patch) {
    setBusy(item._id); setError('');
    try { const { inquiry } = await api(`/admin/inquiries/${item._id}`, { method: 'PATCH', body: JSON.stringify(patch) }); setData(current => ({ ...current, inquiries: current.inquiries.map(row => row._id === item._id ? { ...row, ...inquiry } : row) })); setNotice('Inquiry updated.'); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }
  async function deleteInquiry(item) {
    if (!window.confirm(`Delete inquiry from ${item.fullName}?`)) return;
    setBusy(item._id); setError('');
    try { await api(`/admin/inquiries/${item._id}`, { method: 'DELETE' }); setData(current => ({ ...current, inquiries: current.inquiries.filter(row => row._id !== item._id) })); setNotice('Inquiry deleted.'); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }

  const rows = data[tab] || [];
  return <main className="content-page admin-page"><div className="page-heading-row"><div><p className="eyebrow">DEVFOLIO OPERATIONS</p><h1>Admin workspace</h1><p className="page-lede">Manage accounts and portfolios; review billing events and service activity.</p></div><Link className="text-action" to="/dashboard">Back to workspace ↗</Link></div>
    <nav className="admin-tabs" aria-label="Admin sections" style={{ overflowX: 'auto', flexWrap: 'nowrap' }}>{tabs.map(([id, label]) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => { setTab(id); setNotice(''); }}>{label}</button>)}</nav>
    {error && <p role="alert" className="form-error">{error}</p>}{notice && <p role="status" className="success-message">{notice}</p>}
    {tab === 'overview' && overview && <><div className="admin-stat-grid">{[['Accounts', overview.users], ['Verified', overview.verifiedUsers], ['Portfolios', overview.portfolios], ['Published', overview.published], ['Paid accounts', overview.paid], ['Custom inquiries', overview.inquiries || 0], ['Recorded paid', `${((overview.billing?.paid || 0) / 100).toFixed(2)} ${String(overview.billing?.currency || '').toUpperCase()}`]].map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}</div><p className="admin-note">Payment totals come from verified Razorpay captures and should be reconciled with your Razorpay dashboard.</p></>}
    {tab === 'users' && <><form className="admin-create-form" onSubmit={createUser}><div><p className="eyebrow">ADD AN ACCOUNT</p><h2>Create a user</h2><p className="field-note">Use a one-time password and share it securely. The user must verify their email before signing in.</p></div><div className="admin-create-fields"><input aria-label="User name" placeholder="Full name" minLength={2} maxLength={80} required value={newUser.name} onChange={event => setNewUser({ ...newUser, name: event.target.value })} /><input aria-label="User email" type="email" placeholder="Email address" maxLength={254} required value={newUser.email} onChange={event => setNewUser({ ...newUser, email: event.target.value })} /><input aria-label="Temporary password" type="password" placeholder="Temporary password (12+ chars)" minLength={12} maxLength={128} required value={newUser.password} onChange={event => setNewUser({ ...newUser, password: event.target.value })} /><button className="primary-action" disabled={busy === 'create'}>Create & send OTP</button></div></form><div className="admin-table-toolbar"><h2>Accounts <span>{rows.length}</span></h2><div><input placeholder="Search name or email" value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => event.key === 'Enter' && (event.preventDefault(), load('users', search))} /><button className="secondary-action" onClick={() => load('users', search)}>Search</button></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Account</th><th>Verified</th><th>Role</th><th>Plan</th><th>Created</th><th>Actions</th></tr></thead><tbody>{rows.map(user => <tr key={user._id}><td><strong>{user.name}</strong><input className="admin-inline-title" aria-label={`Email for ${user.name}`} type="email" defaultValue={user.email} onBlur={event => event.target.value !== user.email && updateUser(user, { email: event.target.value })} /><small>{user.emailVerifiedAt ? 'Email verified' : 'Awaiting OTP'}</small></td><td>{user.emailVerifiedAt ? 'Verified' : 'Awaiting OTP'}</td><td><select value={user.role} onChange={event => updateUser(user, { role: event.target.value })} disabled={busy === user._id}><option value="user">User</option><option value="admin">Admin</option></select></td><td><select value={user.plan} onChange={event => updateUser(user, { plan: event.target.value })} disabled={busy === user._id}><option value="free">Free</option><option value="base">Base</option><option value="custom">Custom</option></select></td><td>{new Date(user.createdAt).toLocaleDateString()}</td><td><button className="danger-action" disabled={busy === user._id} onClick={() => deleteUser(user)}>Delete</button></td></tr>)}</tbody></table></div></>}
    {tab === 'portfolios' && <><form className="admin-create-form" onSubmit={createPortfolio}><div><p className="eyebrow">ADD A DRAFT</p><h2>Create a portfolio</h2><p className="field-note">The account owner can complete its content from their workspace.</p></div><div className="admin-create-fields"><input type="email" aria-label="Portfolio owner email" placeholder="Owner email" required value={newPortfolio.ownerEmail} onChange={event => setNewPortfolio({ ...newPortfolio, ownerEmail: event.target.value })} /><input aria-label="Portfolio title" placeholder="Portfolio title" required maxLength={100} value={newPortfolio.title} onChange={event => setNewPortfolio({ ...newPortfolio, title: event.target.value })} /><select aria-label="Portfolio format" value={newPortfolio.portfolioType} onChange={event => setNewPortfolio({ ...newPortfolio, portfolioType: event.target.value })}><option value="website">Website</option><option value="resume">Resume</option></select><select aria-label="Portfolio layout" value={newPortfolio.template} onChange={event => setNewPortfolio({ ...newPortfolio, template: event.target.value })}>{templateList.map(tpl => <option key={tpl.id} value={tpl.id}>{tpl.name}</option>)}</select><button className="primary-action" disabled={busy === 'portfolio-create'}>Create private draft</button></div></form><div className="admin-table-toolbar"><h2>Portfolios <span>{rows.length}</span></h2><div><input placeholder="Search title or slug" value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => event.key === 'Enter' && (event.preventDefault(), load('portfolios', search))} /><button className="secondary-action" onClick={() => load('portfolios', search)}>Search</button></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Portfolio</th><th>Owner</th><th>Format</th><th>Public</th><th>Updated</th><th>Actions</th></tr></thead><tbody>{rows.map(item => <tr key={item._id}><td><strong>{item.title}</strong><small>{item.slug ? `/p/${item.slug}` : 'No public URL'}</small></td><td>{item.owner?.name}<small>{item.owner?.email}</small></td><td>{item.portfolioType || 'website'}</td><td><select aria-label={`Publishing status for ${item.title}`} value={String(item.published)} onChange={event => updatePortfolio(item, { published: event.target.value === 'true' })}><option value="true">Published</option><option value="false">Private</option></select></td><td>{new Date(item.updatedAt).toLocaleDateString()}</td><td><input aria-label={`Title for ${item.title}`} className="admin-inline-title" defaultValue={item.title} onBlur={event => event.target.value !== item.title && updatePortfolio(item, { title: event.target.value })} /><button className="danger-action" onClick={() => deletePortfolio(item)}>Delete</button></td></tr>)}</tbody></table></div></>}
    {tab === 'inquiries' && <><div className="admin-table-toolbar"><h2>Custom Website Inquiries <span>{rows.length}</span></h2><div><input placeholder="Search name, email, or type" value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => event.key === 'Enter' && (event.preventDefault(), load('inquiries', search))} /><button className="secondary-action" onClick={() => load('inquiries', search)}>Search</button></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Contact</th><th>Website Type</th><th>Project Details</th><th>Budget / Timeline</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>{rows.map(item => <tr key={item._id}><td><strong>{item.fullName}</strong><small>{item.email}</small>{item.phone && <small>{item.phone}</small>}{item.businessName && <small>{item.businessName}</small>}</td><td>{item.websiteType}</td><td style={{ whiteSpace: 'normal', minWidth: '240px', maxWidth: '340px' }}>{item.projectDescription}{item.requiredFeatures && <small>Features: {item.requiredFeatures}</small>}{item.referenceWebsite && <small><a href={item.referenceWebsite} target="_blank" rel="noreferrer">Reference ↗</a></small>}</td><td>{item.estimatedBudget || '—'}<small>{item.expectedTimeline || 'No timeline'}</small></td><td><select aria-label={`Status for ${item.fullName}`} value={item.status} disabled={busy === item._id} onChange={event => updateInquiry(item, { status: event.target.value })}><option value="new">New</option><option value="reviewed">Reviewed</option><option value="replied">Replied</option><option value="archived">Archived</option></select></td><td>{new Date(item.createdAt).toLocaleDateString()}</td><td><button className="danger-action" disabled={busy === item._id} onClick={() => deleteInquiry(item)}>Delete</button></td></tr>)}</tbody></table></div></>}
    {tab === 'templates' && <AdminTemplatesPanel setError={setError} setNotice={setNotice} />}
    {tab === 'cms' && <AdminCmsPagesPanel setError={setError} setNotice={setNotice} />}
    {tab === 'media' && <AdminMediaPanel setError={setError} setNotice={setNotice} />}
    {tab === 'testimonials' && <AdminCommunityPanel mode="testimonials" setError={setError} setNotice={setNotice} />}
    {tab === 'announcements' && <AdminCommunityPanel mode="announcements" setError={setError} setNotice={setNotice} />}
    {tab === 'settings' && <AdminSettingsPanel setError={setError} setNotice={setNotice} />}
    {tab === 'audit' && <AdminAuditAndSystemPanel mode="audit" setError={setError} />}
    {tab === 'system' && <AdminAuditAndSystemPanel mode="system" setError={setError} />}
    {tab === 'billing' && <><div className="admin-table-toolbar"><h2>Invoices & billing events <span>{rows.length}</span></h2><p>Razorpay payment events, including capture status and transaction references.</p></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Customer</th><th>Invoice</th><th>Event</th><th>Status</th><th>Amount</th><th>Date</th><th>Link</th></tr></thead><tbody>{rows.map(item => <tr key={item._id}><td>{item.user?.name || 'Former account'}<small>{item.customerEmail}</small></td><td>{item.invoiceId || 'Checkout'}</td><td>{item.eventType}</td><td>{item.status}</td><td>{((item.amountPaid || item.amountDue || 0) / 100).toFixed(2)} {String(item.currency || '').toUpperCase()}</td><td>{item.eventCreatedAt ? new Date(item.eventCreatedAt).toLocaleDateString() : '—'}</td><td>{item.hostedInvoiceUrl && <a href={item.hostedInvoiceUrl} target="_blank" rel="noreferrer">View invoice ↗</a>}</td></tr>)}</tbody></table></div></>}
    {tab !== 'overview' && rows.length < (totals[tab] || 0) && <button className="secondary-action admin-load-more" onClick={() => load(tab, tab === 'billing' ? '' : search, page + 1)}>Load next 50 records</button>}
  </main>;
}
