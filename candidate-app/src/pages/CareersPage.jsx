import React, { useState, useRef, useEffect } from 'react';
import ApplyForm from '../components/ApplyForm';

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(25px)', transition: `opacity 0.5s ${delay}s ease, transform 0.5s ${delay}s ease` }}>
      {children}
    </div>
  );
}

const openings = [
  { title: 'Relationship Officer', type: 'Full Time', location: 'Multiple Locations', salary: '₹15,000 – ₹25,000/mo', desc: 'Build and maintain client relationships, promote loan products, conduct field visits, and achieve monthly disbursement targets.', skills: ['Communication', 'Sales', 'Customer Service'], exp: '0–2 Years' },
  { title: 'Field Verifier', type: 'Full Time', location: 'Tamil Nadu', salary: '₹12,000 – ₹20,000/mo', desc: 'Conduct field verification of loan applications, assess creditworthiness, verify documents, and submit detailed reports.', skills: ['Field Work', 'Analytical', 'Documentation'], exp: '0–1 Year' },
  { title: 'Branch Manager', type: 'Full Time', location: 'Tamil Nadu', salary: '₹35,000 – ₹55,000/mo', desc: 'Lead branch operations, manage team KPIs, ensure business targets are achieved, and maintain compliance standards.', skills: ['Leadership', 'Finance', 'Operations'], exp: '5+ Years' },
  { title: 'HR Executive', type: 'Full Time', location: 'Head Office', salary: '₹18,000 – ₹28,000/mo', desc: 'Manage end-to-end recruitment, onboarding, employee relations, payroll coordination, and HR policy implementation.', skills: ['Recruitment', 'People Skills', 'MS Office'], exp: '1–3 Years' },
  { title: 'Area Manager', type: 'Full Time', location: 'Tamil Nadu', salary: '₹45,000 – ₹70,000/mo', desc: 'Oversee multiple branches, drive regional growth strategy, mentor branch managers, and deliver zone-level targets.', skills: ['Leadership', 'Strategy', 'Finance'], exp: '7+ Years' },
  { title: 'Disbursement Officer', type: 'Full Time', location: 'Multiple Locations', salary: '₹14,000 – ₹22,000/mo', desc: 'Process approved loan disbursements, maintain accurate records, coordinate with banking teams, and ensure timely fund transfer.', skills: ['Banking', 'Accuracy', 'Coordination'], exp: '1–3 Years' },
];

const perks = [
  { icon: '💰', title: 'Competitive Salary', desc: 'Market-competitive CTC with attractive incentives, performance bonuses and annual increments.' },
  { icon: '📈', title: 'Career Growth', desc: 'Clear career progression paths, internal promotions, and leadership development programs.' },
  { icon: '🎓', title: 'Training & Development', desc: 'Regular skill development programs, product training, and access to online learning resources.' },
  { icon: '🏥', title: 'Health Benefits', desc: 'Medical insurance coverage for you and your family. Health is our priority too.' },
  { icon: '🏠', title: 'Work-Life Balance', desc: 'Fixed working hours, paid leaves, and a supportive work environment that respects your personal time.' },
  { icon: '🎉', title: 'Team Culture', desc: 'A positive, inclusive, and collaborative workplace where every team member is valued.' },
];

const process = [
  { step: '01', title: 'Submit Application', desc: 'Fill out the online application form below with your personal and professional details.' },
  { step: '02', title: 'Document Verification', desc: 'Our HR team will review your application and verify submitted documents within 24 hours.' },
  { step: '03', title: 'Interview', desc: 'Shortlisted candidates will be contacted for a telephonic or in-person interview.' },
  { step: '04', title: 'Offer & Joining', desc: 'Selected candidates receive an offer letter and complete the onboarding process.' },
];

const empStories = [
  { name: 'Karthik R.', role: 'Branch Manager, Salem', story: 'I joined as a Relationship Officer 5 years ago. Today I lead a team of 18. Sindhuja Finance truly grows its people from within!', years: '5 years' },
  { name: 'Meena S.', role: 'Area Manager, Coimbatore', story: 'The training programs here are exceptional. I went from HR Executive to Area Manager in 4 years. The sky is the limit here.', years: '4 years' },
  { name: 'Senthil K.', role: 'Senior RO, Madurai', story: 'Great incentive structure and a supportive manager. My income has doubled since joining. Best career decision of my life.', years: '3 years' },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState('');
  const formRef = useRef(null);

  const scrollToForm = (role = '') => {
    setSelectedRole(role);
    setTimeout(() => { if (formRef.current) formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", paddingTop: '72px' }}>

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #060e2e 0%, #0a1a4e 50%, #1a3a8f 100%)', padding: '100px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.08), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '750px', margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'inline-block', background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: '100px', padding: '6px 18px', marginBottom: '20px', color: '#c9a84c', fontSize: '12px', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase' }}>
            🚀 Now Hiring Across Tamil Nadu
          </div>
          <h1 style={{ fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, color: '#ffffff', marginBottom: '24px', lineHeight: 1.12 }}>
            Build Your Career at<br /><span style={{ color: '#c9a84c' }}>Sindhuja Finance</span>
          </h1>
          <p style={{ fontSize: '18px', color: '#8fa8c8', lineHeight: 1.85, marginBottom: '40px' }}>
            Join a team of <strong style={{ color: '#c5d3e8' }}>500+ dedicated professionals</strong> building a more inclusive financial future for Tamil Nadu. We invest in our people as much as we invest in our customers.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => scrollToForm()} style={{ padding: '16px 40px', borderRadius: '12px', fontWeight: 800, fontSize: '16px', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', color: '#0a1a4e', border: 'none', cursor: 'pointer', boxShadow: '0 8px 30px rgba(201,168,76,0.4)' }}>Apply Now →</button>
            <a href="#openings" style={{ padding: '16px 36px', borderRadius: '12px', fontWeight: 700, fontSize: '16px', border: '2px solid rgba(143,168,200,0.35)', color: '#8fa8c8', textDecoration: 'none', display: 'inline-block' }}>View Openings</a>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section style={{ background: '#f0f4ff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Employee Benefits</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#0a1a4e', marginBottom: '12px' }}>Why Work With Us?</h2>
              <p style={{ color: '#6b87b0', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>We take care of our team so they can take care of our customers.</p>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {perks.map((p, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div style={{ background: '#ffffff', borderRadius: '20px', padding: '36px', boxShadow: '0 4px 20px rgba(10,26,78,0.07)', textAlign: 'center', transition: 'transform 0.3s', height: '100%', cursor: 'default' }}
                  onMouseOver={e => e.currentTarget.style.transform='translateY(-6px)'}
                  onMouseOut={e => e.currentTarget.style.transform='translateY(0)'}>
                  <div style={{ fontSize: '52px', marginBottom: '16px' }}>{p.icon}</div>
                  <h3 style={{ fontWeight: 800, color: '#0a1a4e', marginBottom: '12px', fontSize: '18px' }}>{p.title}</h3>
                  <p style={{ color: '#6b87b0', fontSize: '14px', lineHeight: 1.75 }}>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Employee Stories */}
      <section style={{ background: '#0a1a4e', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Employee Stories</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#ffffff' }}>Hear From Our Team</h2>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {empStories.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ background: 'rgba(143,168,200,0.07)', borderRadius: '20px', padding: '36px', border: '1px solid rgba(201,168,76,0.12)' }}>
                  <div style={{ color: '#c9a84c', fontSize: '48px', opacity: 0.4, marginBottom: '16px', lineHeight: 1 }}>"</div>
                  <p style={{ color: '#8fa8c8', fontSize: '15px', lineHeight: 1.8, marginBottom: '24px', fontStyle: 'italic' }}>{s.story}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a1a4e', fontWeight: 900, fontSize: '18px' }}>{s.name[0]}</div>
                    <div>
                      <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '15px' }}>{s.name}</div>
                      <div style={{ color: '#6b87b0', fontSize: '13px' }}>{s.role}</div>
                    </div>
                    <div style={{ marginLeft: 'auto', background: 'rgba(201,168,76,0.12)', color: '#c9a84c', padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 700 }}>{s.years}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section id="openings" style={{ background: '#ffffff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Now Hiring</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#0a1a4e', marginBottom: '12px' }}>Open Positions</h2>
              <p style={{ color: '#6b87b0', fontSize: '16px' }}>All positions are full-time, based in Tamil Nadu</p>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
            {openings.map((o, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div style={{ background: '#f0f4ff', borderRadius: '20px', padding: '32px', border: '1px solid rgba(10,26,78,0.07)', transition: 'all 0.3s', height: '100%', display: 'flex', flexDirection: 'column' }}
                  onMouseOver={e => { e.currentTarget.style.boxShadow='0 16px 50px rgba(10,26,78,0.12)'; e.currentTarget.style.transform='translateY(-4px)'; }}
                  onMouseOut={e => { e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='translateY(0)'; }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', gap: '12px', flexWrap: 'wrap' }}>
                    <h3 style={{ fontWeight: 800, color: '#0a1a4e', fontSize: '19px' }}>{o.title}</h3>
                    <span style={{ background: 'rgba(201,168,76,0.15)', color: '#b8860b', padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 700, whiteSpace: 'nowrap' }}>{o.type}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '13px', color: '#6b87b0' }}>📍 {o.location}</span>
                    <span style={{ fontSize: '13px', color: '#6b87b0' }}>⏱ {o.exp}</span>
                  </div>
                  <div style={{ background: 'rgba(201,168,76,0.1)', borderRadius: '10px', padding: '10px 16px', marginBottom: '16px' }}>
                    <span style={{ color: '#c9a84c', fontWeight: 800, fontSize: '15px' }}>{o.salary}</span>
                  </div>
                  <p style={{ color: '#6b87b0', fontSize: '14px', lineHeight: 1.75, marginBottom: '20px', flex: 1 }}>{o.desc}</p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                    {o.skills.map((sk, j) => (
                      <span key={j} style={{ background: 'rgba(10,26,78,0.07)', color: '#0a1a4e', padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 600 }}>{sk}</span>
                    ))}
                  </div>
                  <button onClick={() => scrollToForm(o.title)} style={{ width: '100%', padding: '13px', borderRadius: '12px', fontWeight: 800, fontSize: '14px', background: 'linear-gradient(135deg, #0a1a4e, #1a3a8f)', color: '#c9a84c', border: 'none', cursor: 'pointer' }}>
                    Apply for {o.title} →
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section style={{ background: '#0a1a4e', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>How to Apply</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#ffffff' }}>Our Hiring Process</h2>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {process.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ textAlign: 'center', padding: '32px 20px' }}>
                  <div style={{ width: '72px', height: '72px', borderRadius: '50%', margin: '0 auto 24px', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontWeight: 900, color: '#0a1a4e', fontSize: '18px' }}>{p.step}</span>
                  </div>
                  <h3 style={{ color: '#ffffff', fontWeight: 800, fontSize: '17px', marginBottom: '10px' }}>{p.title}</h3>
                  <p style={{ color: '#8fa8c8', fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section ref={formRef} id="apply-form" style={{ background: '#f0f4ff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Application Form</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#0a1a4e', marginBottom: '16px' }}>Start Your Application</h2>
              <p style={{ color: '#6b87b0', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>Fill in your details below. Our HR team will contact you within 24 hours.</p>
            </div>
          </Reveal>
          <div style={{ maxWidth: '560px', margin: '0 auto' }}>
            <ApplyForm preselectedRole={selectedRole} />
          </div>
        </div>
      </section>
    </div>
  );
}
