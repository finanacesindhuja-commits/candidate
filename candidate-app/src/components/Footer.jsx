import React from 'react';
import { Link } from '../router/Router';

export default function Footer() {
  return (
    <footer style={{ background: '#060e2e', color: '#8fa8c8', padding: '60px 24px 30px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '48px', marginBottom: '48px' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <img src="/logo.png" alt="Sindhuja Finance" style={{ height: '48px', width: '48px', objectFit: 'contain' }} />
              <div>
                <div style={{ color: '#fff', fontWeight: 800, fontSize: '18px' }}>Sindhuja Finance</div>
                <div style={{ color: '#8fa8c8', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }}>Empowering Dreams</div>
              </div>
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.8, color: '#6b87b0' }}>
              A trusted financial partner providing loan solutions, empowering individuals & businesses to grow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '20px', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>Quick Links</h4>
            {[['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Careers', '/careers']].map(([l, t]) => (
              <Link key={t} to={t} style={{ display: 'block', color: '#6b87b0', textDecoration: 'none', marginBottom: '10px', fontSize: '14px', transition: 'color 0.2s' }}
                onMouseOver={e => e.target.style.color='#c9a84c'} onMouseOut={e => e.target.style.color='#6b87b0'}
              >→ {l}</Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '20px', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>Our Services</h4>
            {['Personal Loans', 'Business Loans', 'Micro Finance', 'Gold Loans', 'Home Loans', 'MSME Loans'].map(s => (
              <div key={s} style={{ color: '#6b87b0', marginBottom: '10px', fontSize: '14px' }}>• {s}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#c9a84c', fontWeight: 700, marginBottom: '20px', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>Contact</h4>
            <div style={{ color: '#6b87b0', marginBottom: '12px', fontSize: '14px', lineHeight: 1.7 }}>
              📍 Tamil Nadu, India
            </div>
            <div style={{ color: '#6b87b0', marginBottom: '12px', fontSize: '14px' }}>
              📧 sindhuja.fin@gmail.com
            </div>
            <div style={{ color: '#6b87b0', fontSize: '14px' }}>
              🕐 Mon – Sat: 9:00 AM – 6:00 PM
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(192,192,200,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ fontSize: '13px', color: '#4a6080' }}>© 2024 Sindhuja Finance. All rights reserved.</p>
          <p style={{ fontSize: '13px', color: '#4a6080' }}>Trusted • Transparent • Together</p>
        </div>
      </div>
    </footer>
  );
}
