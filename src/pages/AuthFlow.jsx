import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';

export default function AuthFlow({ mode }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [mode]);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState(params.get('email') || '');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [sent, setSent] = useState(mode === 'verify' && Boolean(params.get('email')));
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(mode === 'verify' && params.get('email') ? 60 : 0);

  useEffect(() => { if (cooldown <= 0) return undefined; const timer = window.setTimeout(() => setCooldown(value => Math.max(0, value - 1)), 1000); return () => window.clearTimeout(timer); }, [cooldown]);

  async function submit(event) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'verify') {
        if (!sent) {
          const result = await api('/auth/resend-otp', { method: 'POST', body: JSON.stringify({ email }) });
          setMessage(result.message); setSent(true); setCooldown(60); return;
        }
        await api('/auth/verify-email', { method: 'POST', body: JSON.stringify({ email, code }) });
        navigate('/dashboard', { replace: true });
      } else if (mode === 'forgot' && !sent) {
        const result = await api('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
        setMessage(result.message); setSent(true); setCooldown(60);
      } else {
        await api('/auth/reset-password', { method: 'POST', body: JSON.stringify({ email, code, password }) });
        navigate('/signin?reset=success', { replace: true });
      }
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function resend() {
    if (cooldown > 0) return;
    setBusy(true); setError(''); setMessage('');
    try { const endpoint = mode === 'forgot' ? '/auth/forgot-password' : '/auth/resend-otp'; const result = await api(endpoint, { method: 'POST', body: JSON.stringify({ email }) }); setMessage(result.message); setCooldown(60); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  const title = mode === 'verify' ? 'Verify your email' : mode === 'forgot' ? 'Reset your password' : 'Choose a new password';
  const emailOnly = mode === 'forgot' && !sent;
  const needsCode = sent && (mode === 'verify' || mode === 'forgot');
  return <main className="auth-shell"><Link className="auth-brand" to="/">devfolio<span>.</span></Link><section className="auth-panel"><p className="eyebrow">ACCOUNT ACCESS</p><h1>{title}</h1><p className="auth-intro">{mode === 'verify' ? 'Enter the six-digit code from your inbox. It expires in 10 minutes.' : mode === 'forgot' ? 'We’ll send a one-time code to the email on your account.' : 'Use the code we emailed you and choose a new password.'}</p><form className="auth-form" onSubmit={submit}>
    {(mode === 'verify' || emailOnly) && <label>Email address<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label>}
    {needsCode && <><label>Six-digit code<input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" minLength={6} maxLength={6} required value={code} onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} /></label>{mode === 'forgot' && <label>New password<input type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={password} onChange={event => setPassword(event.target.value)} /></label>}</>}
    {mode === 'reset' && <><label>Email address<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label><label>Six-digit code<input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" minLength={6} maxLength={6} required value={code} onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} /></label><label>New password<input type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={password} onChange={event => setPassword(event.target.value)} /></label></>}
    {error && <p role="alert" className="form-error">{error}</p>}{message && <p role="status" className="success-message">{message}</p>}
    <button className="primary-action" disabled={busy}>{busy ? 'Please wait…' : mode === 'verify' ? (sent ? 'Verify email' : 'Send verification code') : mode === 'forgot' ? (sent ? 'Set new password' : 'Send reset code') : 'Update password'}</button>
    {needsCode && <button type="button" className="text-action resend-code" onClick={resend} disabled={busy || cooldown > 0}>{cooldown ? `Resend code in ${cooldown}s` : 'Resend code'}</button>}
  </form><p className="auth-switch"><Link to="/signin">Back to sign in</Link></p></section></main>;
}
