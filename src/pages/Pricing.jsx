import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';
import { usePageMeta } from '../lib/seo';
import '../styles/premium.css';

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise(resolve => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true); script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Pricing() {
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  usePageMeta({
    title: 'Pricing & Plans',
    description: 'Start free with up to 3 saved drafts, A4 PDF export, and public portfolio publishing, or unlock unlimited drafts with Base.',
    path: '/pricing',
  });
  useEffect(() => { api('/billing/plan').then(setPlan).catch(() => setPlan({ enabled: false })); }, []);

  async function checkout() {
    setBusy(true); setError(''); setNotice('');
    try {
      const checkoutReady = await loadRazorpay();
      if (!checkoutReady) throw new Error('Secure checkout could not load. Check your connection and try again.');
      const order = await api('/billing/checkout', { method: 'POST', body: JSON.stringify({}) });
      const widget = new window.Razorpay({ ...order, handler: async response => {
        try { await api('/billing/verify', { method: 'POST', body: JSON.stringify(response) }); setNotice('Payment verified. Your Base plan is ready.'); setPlan(value => ({ ...value, purchased: true })); }
        catch (err) { setError(err.message); }
        finally { setBusy(false); }
      }, modal: { ondismiss: () => setBusy(false) } });
      widget.on('payment.failed', response => { setError(response.error?.description || 'Payment did not complete. You can try again.'); setBusy(false); });
      widget.open();
    } catch (err) {
      if (err.message.toLowerCase().includes('sign in')) navigate('/signin?next=%2Fpricing', { replace: true });
      else setError(err.message);
      setBusy(false);
    }
  }

  const price = plan?.enabled && plan.amount != null ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: plan.currency || 'INR', maximumFractionDigits: 0 }).format(plan.amount / 100) : null;
  return <main className="content-page pricing-page"><p className="eyebrow">PLANS FOR THE NEXT CHAPTER</p><h1>Start small. Make it yours.</h1><p className="page-lede">Build a portfolio website and resume in one thoughtful workspace. Choose the amount of room and support that fits your work.</p>
    {notice && <p className="success-message" role="status">{notice}</p>}{params.get('billing') === 'cancelled' && <p className="page-lede" role="status">Checkout was closed. Your account remains unchanged.</p>}
    <div className="plan-grid plan-grid-three">
      <article className="plan-card"><p className="eyebrow">01 / FREE</p><h2>Find your footing.</h2><p className="plan-price">₹0 <span>/ forever</span></p><p className="page-lede">A complete first portfolio or resume, without a deadline.</p><ul><li>3 saved website and resume drafts</li><li>All new layouts and examples</li><li>One public portfolio link</li><li>A4 resume PDF export</li><li>Email verification and private drafts</li></ul><Link className="primary-action" to="/signup">Start for free</Link></article>
      <article className="plan-card plan-card-pro"><p className="eyebrow">02 / BASE</p><h2>Keep your work in motion.</h2><p className="plan-price">{price || 'Price configured at checkout'} <span>{price ? `/ ${plan.interval || 'one time'}` : ''}</span></p><p className="page-lede">More room for the different roles, clients and projects you want to show.</p><ul><li>Unlimited saved drafts</li><li>Every website and resume example</li><li>Multiple public portfolio links</li><li>Project and profile image uploads</li><li>Secure Razorpay checkout</li></ul>{plan?.purchased ? <p className="success-message">Base plan active on this account.</p> : plan?.enabled ? <button className="primary-action" disabled={busy} onClick={checkout}>{busy ? 'Opening secure checkout…' : 'Choose Base'}</button> : <p className="field-note">Secure checkout will be available once billing is configured.</p>}</article>
      <article className="plan-card"><p className="eyebrow">03 / CUSTOM</p><h2>Made around your team.</h2><p className="plan-price">Let’s talk</p><p className="page-lede">A tailored setup for studios, schools and teams supporting many portfolios.</p><ul><li>Team workspace and onboarding</li><li>Shared brand and layout guidance</li><li>Volume and support options</li><li>A clear scope before any commitment</li></ul><Link className="primary-action" to="/contact?subject=Custom%20plan">Talk about Custom</Link></article>
    </div>
    {error && <p role="alert" className="form-error pricing-error">{error}</p>}
    <section className="pricing-detail"><p className="eyebrow">CLEAR BY DESIGN</p><h2>Your work stays yours.</h2><div><article><h3>Private until you publish</h3><p>New portfolios start as drafts. A public page appears only after you publish it.</p></article><article><h3>Payments through Razorpay</h3><p>Base checkout opens Razorpay securely. The plan updates only after the backend verifies a captured payment.</p></article><article><h3>Image storage you control</h3><p>Project and profile images go to your Cloudinary account after the upload is checked by the API.</p></article></div></section>
  </main>;
}
