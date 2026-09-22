import React from 'react';
import { Link } from '../router/Router';

const stats = [
  { value: '10+', label: 'Years of Trust' },
  { value: '500+', label: 'Team Members' },
  { value: '50+', label: 'Branch Offices' },
  { value: '₹100Cr+', label: 'Loans Disbursed' },
];

const services = [
  { icon: '💼', title: 'Personal Loans', desc: 'Quick personal loans with minimal documentation and fast approval.' },
  { icon: '🏢', title: 'Business Loans', desc: 'Fuel your business growth with our tailored business loan solutions.' },
  { icon: '🌾', title: 'Micro Finance', desc: 'Empowering small entrepreneurs with affordable micro-credit.' },
  { icon: '🏠', title: 'Home Loans', desc: 'Make your dream home a reality with easy home loan options.' },
  { icon: '🪙', title: 'Gold Loans', desc: 'Get instant funds against your gold at best interest rates.' },
  { icon: '🏭', title: 'MSME Loans', desc: 'Dedicated financial support for micro, small & medium enterprises.' },
];

const values = [
  { icon: '🤝', title: 'Trust', desc: 'Building lasting relationships through transparency and integrity.' },
  { icon: '⚡', title: 'Speed', desc: 'Fast approvals and disbursements because your time matters.' },
  { icon: '🌟', title: 'Excellence', desc: 'High standards in every service we deliver to our clients.' },
  { icon: '❤️', title: 'Care', desc: 'Treating every customer with empathy and genuine care.' },
];

export default function HomePage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* ── Hero ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #0a1a4e 0%, #0d2060 50%, #1a3a8f 100%)',
        position: 'relative', overflow: 'hidden', paddingTop: '72px',
      }}>
        {/* bg decoration */}
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(201,168,76,0.06)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-150px', left: '-150px', width: '600px', height: '600px', borderRadius: '50%', background: 'rgba(143,168,200,0.05)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: '100px', padding: '6px 16px', marginBottom: '28px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c9a84c' }} />
              <span style={{ color: '#c9a84c', fontSize: '12px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>Trusted Finance Partner</span>
            </div>
            <h1 style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.1, marginBottom: '24px' }}>
              Empowering <br />
              <span style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Dreams</span>
              {' '}Through<br />
              Smart Finance
            </h1>
            <p style={{ fontSize: '18px', color: '#8fa8c8', lineHeight: 1.8, marginBottom: '40px', maxWidth: '480px' }}>
              Sindhuja Finance provides accessible, transparent, and reliable financial solutions to individuals, families, and businesses across Tamil Nadu.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/careers" style={{
                padding: '16px 36px', borderRadius: '12px', fontWeight: 800, fontSize: '16px',
                background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', color: '#0a1a4e',
                textDecoration: 'none', boxShadow: '0 8px 30px rgba(201,168,76,0.4)',
                transition: 'transform 0.2s', display: 'inline-block',
              }}>Join Our Team →</Link>
              <Link to="/services" style={{
                padding: '16px 36px', borderRadius: '12px', fontWeight: 700, fontSize: '16px',
                border: '2px solid rgba(143,168,200,0.4)', color: '#8fa8c8',
                textDecoration: 'none', transition: 'all 0.2s', display: 'inline-block',
              }}>Our Services</Link>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              width: '320px', height: '320px', borderRadius: '50%',
              background: 'rgba(143,168,200,0.08)', border: '2px solid rgba(201,168,76,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 80px rgba(201,168,76,0.15)',
            }}>
              <img src="/logo.png" alt="Sindhuja Finance" style={{ width: '220px', height: '220px', objectFit: 'contain', filter: 'drop-shadow(0 0 30px rgba(201,168,76,0.3))' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background: '#0d2060', padding: '0 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid rgba(192,192,200,0.1)' }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                padding: '40px 24px', textAlign: 'center',
                borderRight: i < 3 ? '1px solid rgba(192,192,200,0.1)' : 'none',
              }}>
                <div style={{ fontSize: '40px', fontWeight: 900, color: '#c9a84c', marginBottom: '8px' }}>{s.value}</div>
                <div style={{ fontSize: '14px', color: '#8fa8c8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section style={{ background: '#f0f4ff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>What We Offer</div>
            <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#0a1a4e', marginBottom: '16px' }}>Our Financial Services</h2>
            <p style={{ fontSize: '18px', color: '#6b87b0', maxWidth: '500px', margin: '0 auto' }}>Comprehensive loan solutions designed to meet your every financial need.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {services.map((s, i) => (
              <div key={i} style={{
                background: '#ffffff', borderRadius: '20px', padding: '36px',
                boxShadow: '0 4px 20px rgba(10,26,78,0.08)',
                border: '1px solid rgba(10,26,78,0.06)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'default',
              }}
                onMouseOver={e => { e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow='0 20px 40px rgba(10,26,78,0.15)'; }}
                onMouseOut={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(10,26,78,0.08)'; }}
              >
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>{s.icon}</div>
                <h3 style={{ fontWeight: 800, color: '#0a1a4e', marginBottom: '12px', fontSize: '20px' }}>{s.title}</h3>
                <p style={{ color: '#6b87b0', lineHeight: 1.7, fontSize: '15px' }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/services" style={{
              padding: '14px 36px', borderRadius: '12px', fontWeight: 700,
              background: 'linear-gradient(135deg, #0a1a4e, #1a3a8f)', color: '#ffffff',
              textDecoration: 'none', fontSize: '16px',
            }}>View All Services →</Link>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ background: '#0a1a4e', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Why Choose Us</div>
            <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#ffffff', marginBottom: '16px' }}>Built on Core Values</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {values.map((v, i) => (
              <div key={i} style={{
                background: 'rgba(143,168,200,0.07)', borderRadius: '20px', padding: '36px',
                border: '1px solid rgba(201,168,76,0.15)', textAlign: 'center',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>{v.icon}</div>
                <h3 style={{ fontWeight: 800, color: '#c9a84c', marginBottom: '12px', fontSize: '22px' }}>{v.title}</h3>
                <p style={{ color: '#8fa8c8', lineHeight: 1.7, fontSize: '15px' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)',
        padding: '80px 24px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#0a1a4e', marginBottom: '20px' }}>Ready to Join Our Team?</h2>
          <p style={{ fontSize: '18px', color: '#1a3a4e', marginBottom: '40px', lineHeight: 1.7 }}>
            We're looking for passionate, dedicated individuals to grow with Sindhuja Finance. Explore open positions and start your journey today.
          </p>
          <Link to="/careers" style={{
            padding: '18px 48px', borderRadius: '14px', fontWeight: 800, fontSize: '18px',
            background: '#0a1a4e', color: '#c9a84c', textDecoration: 'none',
            boxShadow: '0 8px 30px rgba(10,26,78,0.3)',
          }}>Apply Now — It's Free</Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          section > div { grid-template-columns: 1fr !important; }
          h1 { font-size: 36px !important; }
          div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </div>
  );
}
