import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  FiCode,
  FiCreditCard,
  FiFileText,
  FiGlobe,
  FiHelpCircle,
  FiLayers,
  FiLayout,
  FiLogIn,
  FiMenu,
  FiShield,
  FiUserPlus,
  FiX,
} from 'react-icons/fi';
import { api } from '../../lib/api';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';

const links = [
  ['Resume Builder', '/templates/resume', FiFileText],
  ['Website Builder', '/templates/website', FiGlobe],
  ['Templates', '/templates', FiLayers],
  ['Custom Websites', '/custom-website-development', FiCode],
  ['Pricing', '/pricing', FiCreditCard],
  ['How it works', '/service', FiHelpCircle],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    api('/auth/me')
      .then(({ user: current }) => {
        if (active) setUser(current);
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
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
      <Link className="nav-login nav-with-icon" to="/dashboard">
        <FiLayout aria-hidden="true" />
        <span>Workspace</span>
      </Link>
      {user.role === 'admin' && (
        <Link className="nav-login nav-with-icon" to="/admin">
          <FiShield aria-hidden="true" />
          <span>Admin</span>
        </Link>
      )}
    </>
  ) : (
    <>
      <Link className="nav-login nav-with-icon" to="/signin">
        <FiLogIn aria-hidden="true" />
        <span>Sign in</span>
      </Link>
      <Link className="nav-cta nav-with-icon" to="/signup">
        <FiUserPlus aria-hidden="true" />
        <span>Get Started</span>
      </Link>
    </>
  );

  return (
    <header className="site-header">
      <div className="nav-inner">
        <BrandLogo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, to, IconComponent]) => {
            const NavIcon = IconComponent;
            return (
              <NavLink
                key={to}
                to={to}
                end={to === '/templates'}
                className={({ isActive }) => `nav-link nav-with-icon${isActive ? ' active' : ''}`}
              >
                <NavIcon className="nav-icon" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          {accountLinks}
        </div>
        <button
          type="button"
          className="menu-toggle nav-with-icon"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-site-nav" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, to, IconComponent]) => {
            const NavIcon = IconComponent;
            return (
              <NavLink key={to} to={to} end={to === '/templates'} className="nav-with-icon" onClick={() => setOpen(false)}>
                <NavIcon aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            );
          })}
          {user ? (
            <>
              <Link to="/dashboard" className="nav-with-icon" onClick={() => setOpen(false)}>
                <FiLayout aria-hidden="true" />
                <span>Workspace</span>
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-with-icon" onClick={() => setOpen(false)}>
                  <FiShield aria-hidden="true" />
                  <span>Admin</span>
                </Link>
              )}
            </>
          ) : (
            <>
              <Link to="/signin" className="nav-with-icon" onClick={() => setOpen(false)}>
                <FiLogIn aria-hidden="true" />
                <span>Sign in</span>
              </Link>
              <Link to="/signup" className="nav-with-icon" onClick={() => setOpen(false)}>
                <FiUserPlus aria-hidden="true" />
                <span>Get Started</span>
              </Link>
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
