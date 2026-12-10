import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Account() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    api('/auth/me').then(({ user: account }) => { if (!cancelled) { setUser(account); setName(account.name); } }).catch(err => {
      if (!cancelled && err.message.toLowerCase().includes('sign in')) navigate('/signin?next=%2Faccount', { replace: true });
      else if (!cancelled) setError(err.message);
    });
    return () => { cancelled = true; };
  }, [navigate]);

  async function saveProfile(event) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try { const { user: updated } = await api('/auth/me', { method: 'PATCH', body: JSON.stringify({ name }) }); setUser(updated); setMessage('Your profile is saved.'); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  async function deleteAccount(event) {
    event.preventDefault(); setBusy(true); setError('');
    try { await api('/auth/me', { method: 'DELETE', body: JSON.stringify({ password }) }); navigate('/', { replace: true }); }
    catch (err) { setError(err.message); setBusy(false); }
  }

  async function manageBilling() {
    setBusy(true); setError('');
    try { const { url } = await api('/billing/portal', { method: 'POST', body: JSON.stringify({}) }); window.location.assign(url); }
    catch (err) { setError(err.message); setBusy(false); }
  }

  return <main className="content-page account-page"><Link className="text-action" to="/dashboard">← Back to your workspace</Link><p className="eyebrow account-eyebrow">ACCOUNT</p><h1>Account settings</h1>{error && <p role="alert" className="form-error">{error}</p>}{user && <><section className="account-card"><h2>Profile</h2><p className="page-lede">Update the name shown in your workspace.</p><form onSubmit={saveProfile} className="account-form"><label className="editor-field"><span>Name</span><input required minLength={2} maxLength={80} value={name} onChange={event => setName(event.target.value)} /></label><label className="editor-field"><span>Email</span><input value={user.email} disabled /></label><button className="primary-action" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>{message && <p role="status" className="success-message">{message}</p>}</form></section><section className="account-card"><p className="eyebrow">SUBSCRIPTION</p><h2>{user.plan === 'pro' ? 'Devfolio Pro' : 'Free plan'}</h2><p className="page-lede">{user.plan === 'pro' ? 'Your plan and invoices are managed securely through Stripe.' : 'Your account can save up to three portfolios and export resume PDFs.'}</p>{user.plan === 'pro' ? <button className="secondary-action" disabled={busy} onClick={manageBilling}>{busy ? 'Opening billing…' : 'Manage plan & invoices'}</button> : <Link className="primary-action" to="/pricing">Compare plans ↗</Link>}</section><section className="account-card danger-card"><h2>Delete account</h2><p>This permanently removes your account and all saved portfolios. An active Stripe subscription is cancelled as part of deletion; Stripe billing history remains in the admin records.</p>{confirmDelete ? <form onSubmit={deleteAccount} className="account-form"><label className="editor-field"><span>Confirm with your password</span><input type="password" autoComplete="current-password" minLength={8} required value={password} onChange={event => setPassword(event.target.value)} /></label><div className="account-actions"><button className="danger-action" disabled={busy}>{busy ? 'Deleting…' : 'Delete account and portfolios'}</button><button className="cancel-action" type="button" onClick={() => { setConfirmDelete(false); setPassword(''); }}>Cancel</button></div></form> : <button className="danger-action" onClick={() => setConfirmDelete(true)}>Delete account…</button>}</section></>}</main>;
}
