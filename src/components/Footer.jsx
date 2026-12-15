import { Link } from 'react-router-dom';
import { Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: '16px' }}>
              <div
                className="brand-mark"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#0A0A0A',
                }}
                aria-hidden="true"
              >
                ET
              </div>
              <div className="brand-text">
                <span className="brand-name" style={{ color: '#FFFFFF' }}>
                  {BRAND.name}
                </span>
                <span className="brand-sub" style={{ color: '#A3A3A3' }}>
                  {BRAND.amharicName} · Automotive Interior Studio
                </span>
              </div>
            </div>
            <p style={{ color: '#A3A3A3', maxWidth: '360px', fontSize: '0.92rem' }}>
              Custom car seat covers, headliner restoration, door panel trimming, and full cabin
              upholstery in Addis Ababa.
            </p>
          </div>

          <div>
            <div className="footer-heading">Pages</div>
            <ul className="footer-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <a href={BRAND.tiktokUrl} target="_blank" rel="noreferrer">
                  TikTok {BRAND.handle} <ArrowUpRight size={13} style={{ display: 'inline' }} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Workshop Contact</div>
            <ul className="footer-list">
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color="#FFD400" />
                <span>{BRAND.location}</span>
              </li>
              {BRAND.phones.map((phone) => (
                <li key={phone.display} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Phone size={15} color="#FFD400" />
                  <a href={phone.href}>{phone.display}</a>
                </li>
              ))}
              <li style={{ fontSize: '0.84rem' }}>{BRAND.hours}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.amharicName}). All rights reserved.
          </span>
          <span>
            TikTok:{' '}
            <a
              href={BRAND.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#FFD400', fontWeight: 600 }}
            >
              {BRAND.handle}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
