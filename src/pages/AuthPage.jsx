import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';

export default function AuthPage({ mode }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [mode]);
  const signup = mode === 'signup';
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const resetNotice = params.get('reset') === 'success';
  const nextPath = params.get('next');
  const safeNext = nextPath && new URL(nextPath, window.location.origin).origin === window.location.origin ? `${new URL(nextPath, window.location.origin).pathname}${new URL(nextPath, window.location.origin).search}${new URL(nextPath, window.location.origin).hash}` : '/dashboard';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [unverified, setUnverified] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault(); setError(''); setUnverified(false); setBusy(true);
    try {
      await api(`/auth/${signup ? 'signup' : 'signin'}`, { method: 'POST', body: JSON.stringify(form) });
      navigate(signup ? `/verify-email?email=${encodeURIComponent(form.email)}` : safeNext, { replace: true });
    } catch (err) { setError(err.message); setUnverified(!signup && err.message.toLowerCase().includes('verify your email')); } finally { setBusy(false); }
  }

  return <main className="auth-shell">
    <Link className="auth-brand" to="/">devfolio<span>.</span></Link>
    <section className="auth-panel">
      <p className="eyebrow">YOUR WORK, IN ONE PLACE</p>
      <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>
      <p className="auth-intro">{signup ? 'Save your portfolio and pick up where you left off.' : 'Sign in to continue building your portfolio.'}</p>
      {resetNotice && <p role="status" className="success-message">Your password is updated. Sign in with your new password.</p>}
      <form onSubmit={submit} className="auth-form">
        {signup && <label>Your name<input autoComplete="name" required minLength={2} maxLength={80} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>}
        <label>Email address<input type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" autoComplete={signup ? 'new-password' : 'current-password'} required minLength={8} maxLength={128} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /><span className="field-note">At least 8 characters. We never email your password.</span></label>
        {error && <p role="alert" className="form-error">{error}</p>}
        {unverified && <Link className="text-action" to={`/verify-email?email=${encodeURIComponent(form.email)}`}>Send a new verification code</Link>}
        <button className="primary-action" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}</button>
      </form>
      {!signup && <Link className="forgot-link" to="/forgot-password">Forgot your password?</Link>}
      <p className="auth-switch">{signup ? 'Already have an account?' : 'New to Devfolio?'} <Link to={signup ? '/signin' : '/signup'}>{signup ? 'Sign in' : 'Create an account'}</Link></p>
    </section>
    <p className="auth-footnote">Your portfolio data belongs to you. We only use it to provide the service.</p>
  </main>;
}
