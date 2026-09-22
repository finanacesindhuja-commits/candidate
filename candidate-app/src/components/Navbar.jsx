import React, { useState, useEffect } from 'react';
import { Link, useRouter } from '../router/Router';
import QRCodeModal from './QRCodeModal';

const NAV_LINKS = [
  { label: 'Home',       to: '/' },
  { label: 'About Us',  to: '/about' },
  { label: 'Services',  to: '/services' },
  { label: 'Careers',   to: '/careers' },
];

export default function Navbar() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [path]);

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    background: scrolled ? 'rgba(10,26,78,0.97)' : '#0a1a4e',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
    transition: 'all 0.3s ease',
    borderBottom: '1px solid rgba(192,192,200,0.15)',
  };

  const isActive = (to) => to === '/' ? path === '/' : path.startsWith(to);

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        {/* Logo + Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img src="/logo.png" alt="Sindhuja Finance" style={{ height: '44px', width: '44px', objectFit: 'contain', filter: 'brightness(1.1)' }} />
          <div>
            <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '18px', lineHeight: 1.1, letterSpacing: '-0.3px' }}>Sindhuja Finance</div>
            <div style={{ color: '#8fa8c8', fontSize: '10px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Empowering Dreams</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={to} to={to} style={{
              padding: '8px 18px', borderRadius: '8px', fontWeight: 600, fontSize: '14px',
              color: isActive(to) ? '#ffffff' : '#9ab0d0',
              background: isActive(to) ? 'rgba(192,192,210,0.18)' : 'transparent',
              textDecoration: 'none', transition: 'all 0.2s',
              borderBottom: isActive(to) ? '2px solid #c9a84c' : '2px solid transparent',
            }}>{label}</Link>
          ))}
          <button
            onClick={() => setShowQR(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 14px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(201,168,76,0.35)',
              color: '#c9a84c', fontWeight: 700, fontSize: '13px', cursor: 'pointer',
              marginLeft: '8px', transition: 'all 0.2s',
            }}
            title="Scan QR Code to Open on Mobile"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            QR
          </button>
          <Link to="/careers" style={{
            marginLeft: '12px', padding: '10px 22px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
            color: '#0a1a4e', fontWeight: 800, fontSize: '14px', textDecoration: 'none',
            boxShadow: '0 4px 15px rgba(201,168,76,0.35)',
          }}>Apply Now</Link>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: '8px',
          display: 'none', flexDirection: 'column', gap: '5px',
        }} className="hamburger" aria-label="Menu">
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: '24px', height: '2px',
              background: '#ffffff', borderRadius: '2px', transition: 'all 0.3s',
              transform: open ? (i===0 ? 'rotate(45deg) translate(5px,5px)' : i===1 ? 'scaleX(0)' : 'rotate(-45deg) translate(5px,-5px)') : 'none',
              opacity: open && i===1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{
          background: '#0d2060', borderTop: '1px solid rgba(192,192,200,0.15)',
          padding: '16px 24px 24px',
        }}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '14px 16px', marginBottom: '4px',
              color: isActive(to) ? '#c9a84c' : '#9ab0d0', fontWeight: 600,
              textDecoration: 'none', borderRadius: '10px',
              background: isActive(to) ? 'rgba(201,168,76,0.1)' : 'transparent',
              fontSize: '16px',
            }}>{label}</Link>
          ))}
          <button
            onClick={() => { setOpen(false); setShowQR(true); }}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              width: '100%', marginTop: '8px', padding: '12px 16px', borderRadius: '10px',
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(201,168,76,0.35)',
              color: '#c9a84c', fontWeight: 700, fontSize: '15px', cursor: 'pointer',
            }}
          >
            📱 Scan / Share QR Code
          </button>
          <Link to="/careers" onClick={() => setOpen(false)} style={{
            display: 'block', marginTop: '8px', padding: '14px 16px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
            color: '#0a1a4e', fontWeight: 800, fontSize: '16px', textAlign: 'center',
            textDecoration: 'none',
          }}>Apply Now</Link>
        </div>
      )}

      <QRCodeModal
        isOpen={showQR}
        onClose={() => setShowQR(false)}
        url={typeof window !== 'undefined' ? `${window.location.origin}/careers` : ''}
      />

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
