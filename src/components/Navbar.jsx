import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/about', label: 'About Us' },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
          <div className="brand-mark" aria-hidden="true">
            ET
          </div>
          <div className="brand-text">
            <span className="brand-name">{BRAND.name}</span>
            <span className="brand-sub">
              {BRAND.amharicName} · {BRAND.handle}
            </span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={BRAND.tiktokUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-dark"
            style={{ padding: '10px 18px', fontSize: '0.85rem' }}
          >
            TikTok {BRAND.handle}
          </a>
          <a
            href={BRAND.phones[0].href}
            className="btn btn-yellow"
            style={{ padding: '10px 18px', fontSize: '0.85rem' }}
          >
            <Phone size={15} />
            {BRAND.phones[0].display}
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer${menuOpen ? ' open' : ''}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
          <a
            href={BRAND.tiktokUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-dark"
          >
            Visit {BRAND.handle} on TikTok
          </a>
          <a href={BRAND.phones[0].href} className="btn btn-yellow">
            <Phone size={15} />
            Call {BRAND.phones[0].display}
          </a>
        </div>
      </div>
    </header>
  );
}
