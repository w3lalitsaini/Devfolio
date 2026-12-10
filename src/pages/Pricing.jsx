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
  return <main className="content-page pricing-page"><p className="eyebrow">PLANS</p><h1>A clear start, room to grow.</h1><p className="page-lede">Build a portfolio website and resume in one workspace. Choose a plan by how many drafts you want to keep.</p>{params.get('billing') === 'success' && <p className="success-message" role="status">Checkout completed. Your plan will update as soon as Stripe confirms the subscription.</p>}{params.get('billing') === 'cancelled' && <p className="page-lede" role="status">Checkout was cancelled. Your current plan is unchanged.</p>}<div className="plan-grid"><article className="plan-card"><p className="eyebrow">FREE</p><h2>For a first portfolio</h2><p className="plan-price">₹0 <span>/ forever</span></p><p className="page-lede">The core tools to create your first complete work sample.</p><ul><li>3 saved website or resume drafts</li><li>All four visual layouts</li><li>12 website and 8 resume examples</li><li>Public portfolio publishing</li><li>Resume PDF export</li><li>Project and profile image uploads</li><li>Email OTP sign-in</li></ul><Link className="primary-action" to="/signup">Create a free account</Link></article><article className="plan-card plan-card-pro"><p className="eyebrow">PRO</p><h2>For a growing body of work</h2><p className="plan-price">{price || 'Subscription'} <span>{price ? `/ ${plan.interval}` : ''}</span></p><p className="page-lede">Keep more versions ready for different roles, clients and opportunities.</p><ul><li>Unlimited saved drafts</li><li>All four visual layouts</li><li>Every website and resume example</li><li>Multiple public portfolio links</li><li>Resume PDF export</li><li>Project and profile image uploads</li><li>Manage subscription and invoices through Stripe</li></ul>{plan?.enabled ? <button className="primary-action" disabled={busy} onClick={checkout}>{busy ? 'Opening secure checkout…' : 'Subscribe securely'}</button> : <p className="field-note">Pro billing is being configured. The free plan is available to start.</p>}</article></div>{error && <p role="alert" className="form-error pricing-error">{error}</p>}<section className="pricing-detail"><p className="eyebrow">PLAN DETAILS</p><h2>Your drafts stay under your control.</h2><div><article><h3>Private until you publish</h3><p>New portfolios start as drafts. Your public URL responds only after you choose Publish in the editor.</p></article><article><h3>Manage billing in one place</h3><p>Pro customers can update payment details, review invoices or cancel through Stripe’s billing portal from account settings.</p></article><article><h3>Images stay in your Cloudinary workspace</h3><p>Uploads are associated with the signed-in account folder. The API checks the file type and size before sending it to your Cloudinary account.</p></article></div></section></main>;
}
