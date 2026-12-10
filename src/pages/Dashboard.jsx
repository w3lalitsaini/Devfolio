import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Dashboard() {
  const [portfolios, setPortfolios] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState('');
  const [busyId, setBusyId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    api('/portfolios').then(({ portfolios: items }) => { if (!cancelled) setPortfolios(items); }).catch(err => {
      if (cancelled) return;
      if (err.message.toLowerCase().includes('sign in')) navigate('/signin?next=%2Fdashboard', { replace: true });
      else setError(err.message);
    }).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [navigate]);

  async function deletePortfolio(id) {
    setBusyId(id); setError('');
    try { await api(`/portfolios/${id}`, { method: 'DELETE' }); setPortfolios(items => items.filter(item => item._id !== id)); setDeleting(''); }
    catch (err) { setError(err.message); }
    finally { setBusyId(''); }
  }
  async function signOut() {
    try { await api('/auth/signout', { method: 'POST' }); navigate('/', { replace: true }); }
    catch (err) { setError(err.message); }
  }

  return <main className="content-page dashboard-page"><div className="dashboard-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Your portfolios</h1><p className="page-lede">Pick up a draft or start with a fresh layout.</p></div><div className="dashboard-actions"><Link className="text-action" to="/account">Account settings</Link><button className="text-action" onClick={signOut}>Sign out</button></div></div>{error && <p role="alert" className="form-error">{error}</p>}{loading ? <p className="dashboard-empty" role="status">Loading your portfolios…</p> : <div className="dashboard-grid"><Link to="/templates" className="new-portfolio-card"><span aria-hidden="true">＋</span><strong>Start a portfolio</strong><small>Choose a layout and add your work.</small></Link>{portfolios.map(item => <article className="saved-portfolio-card" key={item._id}><Link className="portfolio-card-link" to={`/create/${item.template}?portfolio=${item._id}`}><span className="eyebrow">{item.template.replace('template', 'LAYOUT ')}</span><strong>{item.title}</strong><small>Updated {new Date(item.updatedAt).toLocaleDateString()}</small><span className="card-open">Open editor ↗</span></Link>{item.published && <Link className="public-link" to={`/p/${item.slug}`} target="_blank">Public page ↗</Link>}{deleting === item._id ? <div className="delete-confirm"><span>Delete this draft?</span><button disabled={busyId === item._id} onClick={() => deletePortfolio(item._id)}>{busyId === item._id ? 'Deleting…' : 'Yes, delete'}</button><button onClick={() => setDeleting('')}>Cancel</button></div> : <button className="remove-entry" onClick={() => setDeleting(item._id)}>Delete draft</button>}</article>)}</div>}{!loading && !portfolios.length && !error && <p className="dashboard-empty">Your saved work will appear here.</p>}</main>;
}
