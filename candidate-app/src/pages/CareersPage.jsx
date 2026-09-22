import React, { useState } from 'react';
import ApplyForm from '../components/ApplyForm';

const openings = [
  { title: 'Relationship Officer', type: 'Full Time', location: 'Tamil Nadu', desc: 'Build and maintain client relationships, promote loan products, and achieve monthly targets.', skills: ['Communication', 'Sales', 'Customer Service'] },
  { title: 'Verifier', type: 'Full Time', location: 'Tamil Nadu', desc: 'Conduct field verification of loan applications, assess creditworthiness, and maintain records.', skills: ['Field Work', 'Analytical', 'Documentation'] },
  { title: 'Branch Manager', type: 'Full Time', location: 'Tamil Nadu', desc: 'Lead branch operations, manage team performance, and ensure business targets are achieved.', skills: ['Leadership', 'Finance', 'Operations'] },
  { title: 'HR Executive', type: 'Full Time', location: 'Tamil Nadu', desc: 'Manage recruitment, onboarding, employee relations, and HR administration.', skills: ['Recruitment', 'People Skills', 'MS Office'] },
  { title: 'Area Manager', type: 'Full Time', location: 'Tamil Nadu', desc: 'Oversee multiple branches, drive regional growth, and mentor branch managers.', skills: ['Leadership', 'Strategy', 'Finance'] },
  { title: 'Disbursement Officer', type: 'Full Time', location: 'Tamil Nadu', desc: 'Process and disburse approved loans, maintain disbursement records, and coordinate with banking teams.', skills: ['Banking', 'Accuracy', 'Coordination'] },
];

const perks = [
  { icon: '💰', title: 'Competitive Salary', desc: 'Market-competitive compensation with performance bonuses.' },
  { icon: '📈', title: 'Career Growth', desc: 'Clear career progression paths and internal promotions.' },
  { icon: '🎓', title: 'Training', desc: 'Regular training and skill development programs.' },
  { icon: '🏥', title: 'Health Benefits', desc: 'Medical insurance coverage for you and your family.' },
];

export default function CareersPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", paddingTop: '72px' }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0a1a4e 0%, #1a3a8f 100%)',
        padding: '80px 24px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>Careers</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, color: '#ffffff', marginBottom: '24px', lineHeight: 1.15 }}>
            Grow With<br />
            <span style={{ color: '#c9a84c' }}>Sindhuja Finance</span>
          </h1>
          <p style={{ fontSize: '18px', color: '#8fa8c8', lineHeight: 1.8, marginBottom: '36px' }}>
            Join a team of 500+ dedicated professionals building a more inclusive financial future for Tamil Nadu.
          </p>
          <button onClick={() => { setShowForm(true); window.scrollTo({ top: document.getElementById('apply-form').offsetTop - 100, behavior: 'smooth' }); }} style={{
            padding: '16px 40px', borderRadius: '12px', fontWeight: 800, fontSize: '16px',
            background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', color: '#0a1a4e',
            border: 'none', cursor: 'pointer', boxShadow: '0 8px 30px rgba(201,168,76,0.4)',
          }}>Apply Now →</button>
        </div>
      </section>

      {/* Perks */}
      <section style={{ background: '#f0f4ff', padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0a1a4e' }}>Why Work With Us?</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {perks.map((p, i) => (
              <div key={i} style={{ background: '#ffffff', borderRadius: '20px', padding: '36px', boxShadow: '0 4px 20px rgba(10,26,78,0.08)', textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>{p.icon}</div>
                <h3 style={{ fontWeight: 800, color: '#0a1a4e', marginBottom: '12px', fontSize: '18px' }}>{p.title}</h3>
                <p style={{ color: '#6b87b0', fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section style={{ background: '#ffffff', padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Now Hiring</div>
            <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0a1a4e' }}>Open Positions</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
            {openings.map((o, i) => (
              <div key={i} style={{
                background: '#f0f4ff', borderRadius: '20px', padding: '32px',
                border: '1px solid rgba(10,26,78,0.08)', transition: 'all 0.3s',
              }}
                onMouseOver={e => { e.currentTarget.style.background='#0a1a4e'; e.currentTarget.querySelectorAll('*').forEach(el => { if (el.dataset.light) el.style.color='#8fa8c8'; }); }}
                onMouseOut={e => { e.currentTarget.style.background='#f0f4ff'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                  <h3 style={{ fontWeight: 800, color: '#0a1a4e', fontSize: '20px' }}>{o.title}</h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ background: 'rgba(201,168,76,0.15)', color: '#b8860b', padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 700 }}>{o.type}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6b87b0', fontSize: '13px', marginBottom: '16px' }}>
                  📍 {o.location}
                </div>
                <p style={{ color: '#6b87b0', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>{o.desc}</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                  {o.skills.map((sk, j) => (
                    <span key={j} style={{ background: 'rgba(10,26,78,0.08)', color: '#0a1a4e', padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 600 }}>{sk}</span>
                  ))}
                </div>
                <button onClick={() => { setShowForm(true); setTimeout(() => { const el = document.getElementById('apply-form'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100); }} style={{
                  width: '100%', padding: '12px', borderRadius: '10px', fontWeight: 700, fontSize: '14px',
                  background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', color: '#0a1a4e',
                  border: 'none', cursor: 'pointer',
                }}>Apply for this Role</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section id="apply-form" style={{ background: '#f0f4ff', padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Application Form</div>
            <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0a1a4e', marginBottom: '16px' }}>Start Your Application</h2>
            <p style={{ color: '#6b87b0', fontSize: '16px' }}>Fill in your details below. Our HR team will contact you soon.</p>
          </div>
          <div style={{ maxWidth: '560px', margin: '0 auto' }}>
            <ApplyForm />
          </div>
        </div>
      </section>
    </div>
  );
}
