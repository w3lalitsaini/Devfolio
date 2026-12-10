import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';

export default function AuthFlow({ mode }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token');
  const emailFromUrl = params.get('email') || '';
  const [email, setEmail] = useState(emailFromUrl);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (mode !== 'verify' || !token) return;
    let cancelled = false;
    setBusy(true);
    api('/auth/verify-email', { method: 'POST', body: JSON.stringify({ token }) }).then(() => {
      if (!cancelled) navigate('/dashboard', { replace: true });
    }).catch(err => { if (!cancelled) setError(err.message); }).finally(() => { if (!cancelled) setBusy(false); });
    return () => { cancelled = true; };
  }, [mode, token, navigate]);

  async function submit(event) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'verify') {
        const result = await api('/auth/resend-verification', { method: 'POST', body: JSON.stringify({ email }) });
        setMessage(result.message);
      } else if (mode === 'forgot') {
        const result = await api('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
        setMessage(result.message);
      } else {
        const result = await api('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) });
        setMessage(result.message);
      }
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  const title = mode === 'verify' ? 'Verify your email' : mode === 'forgot' ? 'Reset your password' : 'Choose a new password';
  return <main className="auth-shell"><Link className="auth-brand" to="/">devfolio<span>.</span></Link><section className="auth-panel"><p className="eyebrow">ACCOUNT ACCESS</p><h1>{title}</h1><p className="auth-intro">{mode === 'verify' ? 'Check your inbox for a verification link. You can request another one below.' : mode === 'forgot' ? 'We’ll email a one-time link if an account exists for that address.' : 'Use a password with at least eight characters.'}</p>{busy && mode === 'verify' && token ? <p role="status">Checking your link…</p> : <form className="auth-form" onSubmit={submit}>{(mode === 'verify' || mode === 'forgot') && <label>Email address<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label>}{mode === 'reset' && <label>New password<input type="password" autoComplete="new-password" required minLength={8} maxLength={128} value={password} onChange={event => setPassword(event.target.value)} /></label>}{error && <p role="alert" className="form-error">{error}</p>}{message && <p role="status" className="success-message">{message}</p>}<button className="primary-action" disabled={busy}>{busy ? 'Please wait…' : mode === 'verify' ? 'Resend verification email' : mode === 'forgot' ? 'Send reset link' : 'Update password'}</button></form>}<p className="auth-switch"><Link to="/signin">Back to sign in</Link></p></section></main>;
}
