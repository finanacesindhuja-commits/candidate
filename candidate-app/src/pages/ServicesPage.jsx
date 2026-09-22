import React from 'react';
import { Link } from '../router/Router';

const services = [
  {
    icon: '💼', title: 'Personal Loans', color: '#4f46e5',
    features: ['Quick disbursement within 48 hours', 'No collateral required', 'Flexible repayment tenure', 'Minimal documentation', 'Competitive interest rates'],
    desc: 'Meet your personal financial needs — from medical emergencies and weddings to education and travel — with our hassle-free personal loan solutions.',
  },
  {
    icon: '🏢', title: 'Business Loans', color: '#059669',
    features: ['Loans up to ₹50 Lakhs', 'Business expansion support', 'Working capital finance', 'Fast processing', 'Dedicated relationship manager'],
    desc: 'Scale your business confidently with our business loan products designed for entrepreneurs, traders, and growing enterprises.',
  },
  {
    icon: '🌾', title: 'Micro Finance', color: '#d97706',
    features: ['Small-ticket loans', 'Group lending support', 'Rural & semi-urban reach', 'Doorstep service', 'Affordable EMIs'],
    desc: 'Empowering grassroots entrepreneurs and self-help groups with accessible micro-credit to build sustainable livelihoods.',
  },
  {
    icon: '🪙', title: 'Gold Loans', color: '#c9a84c',
    features: ['Instant loan against gold', 'Highest per-gram value', 'Safe gold storage', 'No processing fee', 'Flexible repayment'],
    desc: 'Unlock the value of your gold jewelry instantly. Get funds within minutes with our trusted gold loan service.',
  },
  {
    icon: '🏠', title: 'Home Loans', color: '#7c3aed',
    features: ['Loans for purchase & construction', 'Long repayment tenure', 'Tax benefits', 'Balance transfer facility', 'Expert guidance'],
    desc: 'Turn your dream home into reality with our affordable home loan products, tailored for first-time buyers and renovators alike.',
  },
  {
    icon: '🏭', title: 'MSME Loans', color: '#0891b2',
    features: ['Dedicated MSME products', 'Machinery & equipment finance', 'Government scheme linkage', 'Cash flow based lending', 'Online application'],
    desc: 'Fueling the backbone of India\'s economy — micro, small, and medium enterprises — with targeted financial support.',
  },
];

const process = [
  { step: '01', title: 'Apply Online', desc: 'Submit your application through our website or visit any branch.' },
  { step: '02', title: 'Document Review', desc: 'Our team verifies your documents quickly and efficiently.' },
  { step: '03', title: 'Approval', desc: 'Get approval within 24-48 hours for most loan products.' },
  { step: '04', title: 'Disbursement', desc: 'Funds transferred directly to your bank account.' },
];

export default function ServicesPage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", paddingTop: '72px' }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0a1a4e 0%, #1a3a8f 100%)',
        padding: '80px 24px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>Our Services</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, color: '#ffffff', marginBottom: '24px', lineHeight: 1.15 }}>
            Financial Solutions<br />
            <span style={{ color: '#c9a84c' }}>For Every Need</span>
          </h1>
          <p style={{ fontSize: '18px', color: '#8fa8c8', lineHeight: 1.8 }}>
            Comprehensive loan products designed to support individuals, families, and businesses at every stage of life.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ background: '#f0f4ff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
            {services.map((s, i) => (
              <div key={i} style={{
                background: '#ffffff', borderRadius: '24px', overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(10,26,78,0.08)', transition: 'transform 0.3s, box-shadow 0.3s',
              }}
                onMouseOver={e => { e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.boxShadow='0 20px 50px rgba(10,26,78,0.15)'; }}
                onMouseOut={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(10,26,78,0.08)'; }}
              >
                <div style={{ height: '6px', background: `linear-gradient(90deg, ${s.color}, ${s.color}88)` }} />
                <div style={{ padding: '36px' }}>
                  <div style={{ fontSize: '52px', marginBottom: '20px' }}>{s.icon}</div>
                  <h3 style={{ fontWeight: 800, color: '#0a1a4e', marginBottom: '12px', fontSize: '22px' }}>{s.title}</h3>
                  <p style={{ color: '#6b87b0', lineHeight: 1.7, fontSize: '15px', marginBottom: '24px' }}>{s.desc}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {s.features.map((f, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#4a6080', fontSize: '14px', marginBottom: '10px' }}>
                        <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: `${s.color}22`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flex: '0 0 auto' }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ background: '#0a1a4e', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>How It Works</div>
            <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#ffffff' }}>Simple 4-Step Process</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {process.map((p, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '36px 24px' }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%', margin: '0 auto 24px',
                  background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontWeight: 900, color: '#0a1a4e', fontSize: '20px' }}>{p.step}</span>
                </div>
                <h3 style={{ color: '#ffffff', fontWeight: 800, fontSize: '18px', marginBottom: '12px' }}>{p.title}</h3>
                <p style={{ color: '#8fa8c8', fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0a1a4e', marginBottom: '20px' }}>Need Financial Support?</h2>
        <p style={{ fontSize: '18px', color: '#1a3a4e', marginBottom: '36px' }}>Contact us or visit your nearest branch for a free consultation.</p>
        <Link to="/careers" style={{
          padding: '16px 40px', borderRadius: '12px', fontWeight: 800, fontSize: '16px',
          background: '#0a1a4e', color: '#c9a84c', textDecoration: 'none',
        }}>Join Our Team →</Link>
      </section>
    </div>
  );
}
