import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [['Templates', '/templates'], ['How it works', '/service'], ['Pricing', '/pricing']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-inner"><Link to="/" className="wordmark" aria-label="Devfolio home">devfolio<span>.</span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, to]) => <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{label}</NavLink>)}</nav><div className="nav-actions"><Link className="nav-login" to="/signin">Sign in</Link><Link className="nav-cta" to="/signup">Create account</Link></div><button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? 'Close' : 'Menu'}</button></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, to]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}<Link to="/signin" onClick={() => setOpen(false)}>Sign in</Link><Link to="/signup" onClick={() => setOpen(false)}>Create account</Link></nav>}</header>;
}
