import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';

export default function Pricing() {
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  useEffect(() => { api('/billing/plan').then(setPlan).catch(err => setError(err.message)); }, []);
  async function checkout() {
    setBusy(true); setError('');
    try { const { url } = await api('/billing/checkout', { method: 'POST', body: JSON.stringify({}) }); window.location.assign(url); }
    catch (err) {
      if (err.message.toLowerCase().includes('sign in')) navigate('/signin?next=%2Fpricing', { replace: true });
      else setError(err.message);
      setBusy(false);
    }
  }
  const price = plan?.enabled && plan.amount != null ? new Intl.NumberFormat(undefined, { style: 'currency', currency: plan.currency.toUpperCase() }).format(plan.amount / 100) : null;
  return <main className="content-page pricing-page"><p className="eyebrow">PLANS</p><h1>Start with what you need.</h1><p className="page-lede">Every account can build, save, publish, and export a portfolio. Pro removes the free draft limit.</p>{params.get('billing') === 'success' && <p className="success-message" role="status">Checkout completed. Your plan will update as soon as the payment confirmation arrives.</p>}{params.get('billing') === 'cancelled' && <p className="page-lede" role="status">Checkout was cancelled. Your current plan is unchanged.</p>}<div className="plan-grid"><article className="plan-card"><p className="eyebrow">FREE</p><h2>For a first portfolio</h2><p className="plan-price">₹0 <span>/ forever</span></p><ul><li>3 saved drafts</li><li>All four layouts</li><li>Public portfolio link</li><li>PDF export</li></ul><Link className="primary-action" to="/signup">Create a free account</Link></article><article className="plan-card plan-card-pro"><p className="eyebrow">PRO</p><h2>For your growing body of work</h2><p className="plan-price">{price || 'Subscription'} <span>{price ? `/ ${plan.interval}` : ''}</span></p><ul><li>Unlimited saved drafts</li><li>All four layouts</li><li>Public portfolio links</li><li>PDF export</li></ul>{plan?.enabled ? <button className="primary-action" disabled={busy} onClick={checkout}>{busy ? 'Opening secure checkout…' : 'Subscribe securely'}</button> : <p className="field-note">Subscription pricing is being set up. The free plan is available now.</p>}</article></div>{error && <p role="alert" className="form-error pricing-error">{error}</p>}</main>;
}
