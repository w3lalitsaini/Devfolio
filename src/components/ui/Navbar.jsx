import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { api } from '../../lib/api';

const links = [['Templates', '/templates'], ['How it works', '/service'], ['Pricing', '/pricing']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  useEffect(() => { let active = true; api('/auth/me').then(({ user: current }) => { if (active) setUser(current); }).catch(() => { if (active) setUser(null); }); return () => { active = false; }; }, [location.pathname]);
  const accountLinks = user ? <><Link className="nav-login" to="/dashboard">Workspace</Link>{user.role === 'admin' && <Link className="nav-login" to="/admin">Admin</Link>}</> : <><Link className="nav-login" to="/signin">Sign in</Link><Link className="nav-cta" to="/signup">Create account</Link></>;
  return <header className="site-header"><div className="nav-inner"><Link to="/" className="wordmark" aria-label="Devfolio home">devfolio<span>.</span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, to]) => <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{label}</NavLink>)}</nav><div className="nav-actions">{accountLinks}</div><button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? 'Close' : 'Menu'}</button></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, to]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}{user ? <><Link to="/dashboard" onClick={() => setOpen(false)}>Workspace</Link>{user.role === 'admin' && <Link to="/admin" onClick={() => setOpen(false)}>Admin</Link>}</> : <><Link to="/signin" onClick={() => setOpen(false)}>Sign in</Link><Link to="/signup" onClick={() => setOpen(false)}>Create account</Link></>}</nav>}</header>;
}
