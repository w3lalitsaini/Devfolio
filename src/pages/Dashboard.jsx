import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export default function Dashboard() {
  const [portfolios, setPortfolios] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    api('/portfolios').then(({ portfolios: items }) => setPortfolios(items)).catch(err => {
      if (err.message.toLowerCase().includes('sign in')) navigate('/signin?next=%2Fdashboard', { replace: true });
      else setError(err.message);
    });
  }, [navigate]);
  async function signOut() { try { await api('/auth/signout', { method: 'POST' }); navigate('/', { replace: true }); } catch (err) { setError(err.message); } }
  return <main className="content-page dashboard-page"><div className="dashboard-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Your portfolios</h1><p className="page-lede">Pick up a draft or start with a fresh layout.</p></div><button className="text-action" onClick={signOut}>Sign out</button></div>{error && <p role="alert" className="form-error">{error}</p>}<div className="dashboard-grid"><Link to="/templates" className="new-portfolio-card"><span aria-hidden="true">＋</span><strong>Start a portfolio</strong><small>Choose a template and add your work.</small></Link>{portfolios.map(item => <Link className="saved-portfolio-card" key={item._id} to={`/create/${item.template}?portfolio=${item._id}`}><span className="eyebrow">{item.template.replace('template', 'LAYOUT ')}</span><strong>{item.title}</strong><small>Updated {new Date(item.updatedAt).toLocaleDateString()}</small></Link>)}</div>{!portfolios.length && !error && <p className="dashboard-empty">Your saved work will appear here.</p>}</main>;
}
