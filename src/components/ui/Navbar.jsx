import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { api } from '../../lib/api';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';

const links = [
  ['Resume Builder', '/templates/resume'],
  ['Website Builder', '/templates/website'],
  ['Templates', '/templates'],
  ['Custom Websites', '/custom-website-development'],
  ['Pricing', '/pricing'],
  ['How it works', '/service'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    api('/auth/me')
      .then(({ user: current }) => { if (active) setUser(current); })
      .catch(() => { if (active) setUser(null); });
    return () => { active = false; };
  }, [location.pathname]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const accountLinks = user ? (
    <>
      <Link className="nav-login" to="/dashboard">Workspace</Link>
      {user.role === 'admin' && <Link className="nav-login" to="/admin">Admin</Link>}
    </>
  ) : (
    <>
      <Link className="nav-login" to="/signin">Sign in</Link>
      <Link className="nav-cta" to="/signup">Get Started</Link>
    </>
  );

  return (
    <header className="site-header">
      <div className="nav-inner">
        <BrandLogo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/templates'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          {accountLinks}
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-site-nav"
          onClick={() => setOpen(value => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-site-nav" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/templates'} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)}>Workspace</Link>
              {user.role === 'admin' && <Link to="/admin" onClick={() => setOpen(false)}>Admin</Link>}
            </>
          ) : (
            <>
              <Link to="/signin" onClick={() => setOpen(false)}>Sign in</Link>
              <Link to="/signup" onClick={() => setOpen(false)}>Get Started</Link>
            </>
          )}
          <div style={{ padding: '10px 2px' }}>
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  );
}
