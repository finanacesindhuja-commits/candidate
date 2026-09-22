import React, { useState } from 'react';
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

const ratesTable = [
  { name: 'Personal Loan', rate: '10.5% - 15.0%', max: '₹5,00,000', tenure: '12 – 48 Months', time: '24 - 48 Hours' },
  { name: 'Business Loan', rate: '12.0% - 18.0%', max: '₹50,00,000', tenure: '12 – 60 Months', time: '3 - 5 Days' },
  { name: 'Micro Finance', rate: '14.0% - 20.0%', max: '₹50,000', tenure: '6 – 24 Months', time: '24 Hours' },
  { name: 'Gold Loan', rate: '8.5% - 12.0%', max: 'Up to 75% Gold Value', tenure: '3 – 12 Months', time: '20 Minutes' },
  { name: 'Home Loan', rate: '8.75% - 11.5%', max: '₹75,00,000', tenure: '60 – 240 Months', time: '5 - 7 Days' },
  { name: 'MSME Loan', rate: '11.0% - 16.0%', max: '₹1,00,00,000', tenure: '12 – 84 Months', time: '3 - 5 Days' },
];

const process = [
  { step: '01', title: 'Apply Online', desc: 'Submit your application through our website or visit any branch.' },
  { step: '02', title: 'Document Review', desc: 'Our team verifies your documents quickly and efficiently.' },
  { step: '03', title: 'Approval', desc: 'Get approval within 24-48 hours for most loan products.' },
  { step: '04', title: 'Disbursement', desc: 'Funds transferred directly to your bank account.' },
];

export default function ServicesPage() {
  const [loanAmount, setLoanAmount] = useState(200000);
  const [interestRate, setInterestRate] = useState(12);
  const [loanTenure, setLoanTenure] = useState(24);

  // EMI calculation
  const monthlyRate = interestRate / (12 * 100);
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTenure)) /
    (Math.pow(1 + monthlyRate, loanTenure) - 1)
  ) || 0;
  const totalPayment = emi * loanTenure;
  const totalInterest = Math.max(0, totalPayment - loanAmount);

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

      {/* ── Advanced Interactive Loan EMI Calculator ── */}
      <section style={{ background: '#ffffff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Interactive Tool</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, color: '#0a1a4e', marginBottom: '16px' }}>Loan EMI Calculator</h2>
            <p style={{ color: '#6b87b0', fontSize: '16px' }}>Plan your finances accurately before applying for a loan.</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #0a1a4e, #0d2060)',
            borderRadius: '28px',
            padding: '40px',
            boxShadow: '0 20px 60px rgba(10,26,78,0.2)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center'
          }}>
            {/* Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ffffff', marginBottom: '10px', fontWeight: 600 }}>
                  <span>Loan Amount</span>
                  <span style={{ color: '#c9a84c', fontWeight: 800 }}>₹{loanAmount.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="2000000"
                  step="10000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#c9a84c', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8fa8c8', fontSize: '12px', marginTop: '4px' }}>
                  <span>₹20,000</span>
                  <span>₹20,00,000</span>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ffffff', marginBottom: '10px', fontWeight: 600 }}>
                  <span>Interest Rate (p.a.)</span>
                  <span style={{ color: '#c9a84c', fontWeight: 800 }}>{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="24"
                  step="0.5"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#c9a84c', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8fa8c8', fontSize: '12px', marginTop: '4px' }}>
                  <span>8%</span>
                  <span>24%</span>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ffffff', marginBottom: '10px', fontWeight: 600 }}>
                  <span>Loan Tenure</span>
                  <span style={{ color: '#c9a84c', fontWeight: 800 }}>{loanTenure} Months ({Math.round(loanTenure/12 * 10)/10} Yrs)</span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="60"
                  step="6"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#c9a84c', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8fa8c8', fontSize: '12px', marginTop: '4px' }}>
                  <span>6 Months</span>
                  <span>60 Months</span>
                </div>
              </div>
            </div>

            {/* Result Display Card */}
            <div style={{
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '24px',
              padding: '36px',
              border: '1px solid rgba(201,168,76,0.3)',
              textAlign: 'center'
            }}>
              <span style={{ color: '#8fa8c8', fontSize: '13px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>Monthly EMI Amount</span>
              <div style={{
                fontSize: 'clamp(36px, 5vw, 48px)',
                fontWeight: 900,
                color: '#c9a84c',
                margin: '12px 0 24px',
                lineHeight: 1
              }}>
                ₹{emi.toLocaleString('en-IN')}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', marginBottom: '28px' }}>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ color: '#8fa8c8', fontSize: '12px' }}>Total Interest</div>
                  <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '16px', marginTop: '4px' }}>₹{totalInterest.toLocaleString('en-IN')}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: '#8fa8c8', fontSize: '12px' }}>Total Amount</div>
                  <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '16px', marginTop: '4px' }}>₹{totalPayment.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <Link to="/careers" style={{
                display: 'block',
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                fontWeight: 800,
                fontSize: '15px',
                background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                color: '#0a1a4e',
                textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(201,168,76,0.35)'
              }}>
                Apply for Loan Online →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Rates and Eligibility Table ── */}
      <section style={{ background: '#f8faff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Transparency First</div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, color: '#0a1a4e', marginBottom: '16px' }}>Rates & Product Comparison</h2>
            <p style={{ color: '#6b87b0', fontSize: '16px' }}>Clear terms with no hidden processing surprises.</p>
          </div>

          <div style={{ overflowX: 'auto', borderRadius: '20px', boxShadow: '0 4px 20px rgba(10,26,78,0.06)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#ffffff', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ background: '#0a1a4e', color: '#c9a84c' }}>
                  <th style={{ padding: '18px 24px', fontWeight: 800, fontSize: '14px', letterSpacing: '1px' }}>LOAN TYPE</th>
                  <th style={{ padding: '18px 24px', fontWeight: 800, fontSize: '14px', letterSpacing: '1px' }}>INTEREST RATE</th>
                  <th style={{ padding: '18px 24px', fontWeight: 800, fontSize: '14px', letterSpacing: '1px' }}>MAX AMOUNT</th>
                  <th style={{ padding: '18px 24px', fontWeight: 800, fontSize: '14px', letterSpacing: '1px' }}>TENURE</th>
                  <th style={{ padding: '18px 24px', fontWeight: 800, fontSize: '14px', letterSpacing: '1px' }}>APPROVAL</th>
                </tr>
              </thead>
              <tbody>
                {ratesTable.map((row, idx) => (
                  <tr key={idx} style={{
                    borderBottom: '1px solid #edf2f7',
                    background: idx % 2 === 0 ? '#ffffff' : '#fcfdff'
                  }}>
                    <td style={{ padding: '18px 24px', fontWeight: 700, color: '#0a1a4e' }}>{row.name}</td>
                    <td style={{ padding: '18px 24px', color: '#059669', fontWeight: 700 }}>{row.rate}</td>
                    <td style={{ padding: '18px 24px', color: '#374151', fontWeight: 600 }}>{row.max}</td>
                    <td style={{ padding: '18px 24px', color: '#6b7280' }}>{row.tenure}</td>
                    <td style={{ padding: '18px 24px', color: '#4f46e5', fontWeight: 600 }}>{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
