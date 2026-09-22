import React from 'react';
import { Link } from '../router/Router';

const timeline = [
  { year: '2014', title: 'Foundation', desc: 'Sindhuja Finance was established with a vision to bring accessible financial services to every household.' },
  { year: '2016', title: 'Expansion', desc: 'Opened 10+ branches across Tamil Nadu, reaching rural and semi-urban communities.' },
  { year: '2019', title: 'Digital Growth', desc: 'Launched digital application systems, reducing loan processing time by 60%.' },
  { year: '2022', title: 'Scale Up', desc: 'Crossed ₹50 Crore in loan disbursements and expanded team to 300+ members.' },
  { year: '2024', title: 'Today', desc: 'Serving 50+ branches, 500+ employees, and thousands of satisfied customers across the state.' },
];

const team_values = [
  { icon: '🎯', title: 'Our Mission', desc: 'To provide transparent, fast, and affordable financial solutions that empower every individual and business to achieve their goals and build a secure future.' },
  { icon: '🔭', title: 'Our Vision', desc: 'To become the most trusted financial institution in South India, known for our commitment to customers, ethical practices, and community development.' },
  { icon: '💎', title: 'Our Promise', desc: 'Every customer who walks through our door deserves honesty, respect, and the best possible financial guidance — no exceptions.' },
];

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", paddingTop: '72px' }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0a1a4e 0%, #1a3a8f 100%)',
        padding: '80px 24px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>About Us</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, color: '#ffffff', marginBottom: '24px', lineHeight: 1.15 }}>
            A Decade of Trust &<br />
            <span style={{ color: '#c9a84c' }}>Financial Empowerment</span>
          </h1>
          <p style={{ fontSize: '18px', color: '#8fa8c8', lineHeight: 1.8 }}>
            Since 2014, Sindhuja Finance has been committed to making financial services accessible, transparent, and empowering for all.
          </p>
        </div>
      </section>

      {/* Story */}
      <section style={{ background: '#ffffff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>Our Story</div>
            <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#0a1a4e', marginBottom: '24px', lineHeight: 1.2 }}>Who We Are</h2>
            <p style={{ color: '#6b87b0', lineHeight: 1.9, fontSize: '16px', marginBottom: '20px' }}>
              Sindhuja Finance is a leading financial services company based in Tamil Nadu, India. Founded with the belief that every person deserves access to quality financial support, we have grown from a small office to a network spanning 50+ branches.
            </p>
            <p style={{ color: '#6b87b0', lineHeight: 1.9, fontSize: '16px', marginBottom: '20px' }}>
              We specialize in personal loans, business loans, micro-finance, gold loans, home loans, and MSME financing — always with competitive interest rates and a human touch that sets us apart from banks.
            </p>
            <p style={{ color: '#6b87b0', lineHeight: 1.9, fontSize: '16px' }}>
              Our team of 500+ dedicated professionals works tirelessly to ensure every customer gets the financial solution they need, quickly and ethically.
            </p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              width: '100%', maxWidth: '400px', background: 'linear-gradient(135deg, #0a1a4e, #1a3a8f)',
              borderRadius: '24px', padding: '48px', textAlign: 'center',
              boxShadow: '0 20px 60px rgba(10,26,78,0.3)',
            }}>
              <img src="/logo.png" alt="Sindhuja Finance" style={{ width: '120px', height: '120px', objectFit: 'contain', marginBottom: '24px' }} />
              <div style={{ color: '#ffffff', fontWeight: 900, fontSize: '24px', marginBottom: '8px' }}>Sindhuja Finance</div>
              <div style={{ color: '#c9a84c', fontWeight: 600, fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>Est. 2014 • Tamil Nadu</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section style={{ background: '#f0f4ff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#0a1a4e' }}>Our Purpose</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {team_values.map((v, i) => (
              <div key={i} style={{
                background: '#ffffff', borderRadius: '20px', padding: '40px',
                boxShadow: '0 4px 20px rgba(10,26,78,0.08)',
                borderTop: '4px solid #c9a84c',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>{v.icon}</div>
                <h3 style={{ fontWeight: 800, color: '#0a1a4e', marginBottom: '16px', fontSize: '22px' }}>{v.title}</h3>
                <p style={{ color: '#6b87b0', lineHeight: 1.8, fontSize: '15px' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ background: '#0a1a4e', padding: '100px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Our Journey</div>
            <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#ffffff' }}>Milestones</h2>
          </div>
          {timeline.map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: '24px', marginBottom: '40px', alignItems: 'flex-start' }}>
              <div style={{ flex: '0 0 auto', width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontWeight: 900, color: '#0a1a4e', fontSize: '14px' }}>{t.year}</span>
              </div>
              <div style={{ paddingTop: '16px' }}>
                <h4 style={{ color: '#c9a84c', fontWeight: 800, fontSize: '18px', marginBottom: '8px' }}>{t.title}</h4>
                <p style={{ color: '#8fa8c8', lineHeight: 1.7, fontSize: '15px' }}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#f0f4ff', padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0a1a4e', marginBottom: '20px' }}>Want to Be Part of Our Story?</h2>
        <p style={{ fontSize: '18px', color: '#6b87b0', marginBottom: '36px' }}>Join our growing team and help us empower more lives.</p>
        <Link to="/careers" style={{
          padding: '16px 40px', borderRadius: '12px', fontWeight: 800, fontSize: '16px',
          background: 'linear-gradient(135deg, #0a1a4e, #1a3a8f)', color: '#c9a84c',
          textDecoration: 'none', boxShadow: '0 8px 30px rgba(10,26,78,0.2)',
        }}>View Open Positions →</Link>
      </section>

      <style>{`
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
