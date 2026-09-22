import React, { useEffect, useRef, useState } from 'react';
import { Link } from '../router/Router';

/* ── Animated Counter ── */
function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const num = parseInt(target.replace(/[^\d]/g, ''));
      let start = 0;
      const step = Math.ceil(num / 60);
      const timer = setInterval(() => {
        start += step;
        if (start >= num) { setCount(num); clearInterval(timer); }
        else setCount(start);
      }, 25);
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Scroll Reveal ── */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(30px)', transition: `opacity 0.6s ${delay}s ease, transform 0.6s ${delay}s ease` }}>
      {children}
    </div>
  );
}

const stats = [
  { value: '10', suffix: '+', label: 'Years of Trust', icon: '🏆' },
  { value: '500', suffix: '+', label: 'Team Members', icon: '👥' },
  { value: '50', suffix: '+', label: 'Branch Offices', icon: '🏢' },
  { value: '100', suffix: 'Cr+', label: 'Loans Disbursed', icon: '💰' },
];

const services = [
  { icon: '💼', title: 'Personal Loans', desc: 'Quick personal loans with minimal documentation. Get funds for medical, education, travel or any personal need.', tag: 'Most Popular' },
  { icon: '🏢', title: 'Business Loans', desc: 'Fuel your business growth with tailored loan solutions for traders, entrepreneurs and growing enterprises.', tag: '' },
  { icon: '🌾', title: 'Micro Finance', desc: 'Empowering grassroots entrepreneurs and self-help groups with affordable micro-credit and doorstep service.', tag: '' },
  { icon: '🏠', title: 'Home Loans', desc: 'Turn your dream home into reality with competitive home loan products and long repayment tenure.', tag: '' },
  { icon: '🪙', title: 'Gold Loans', desc: 'Unlock the value of your gold jewelry instantly. Get funds within minutes at highest per-gram value.', tag: 'Fast' },
  { icon: '🏭', title: 'MSME Loans', desc: 'Dedicated financial support for micro, small and medium enterprises with government scheme linkage.', tag: '' },
];

const testimonials = [
  { name: 'Rajesh Kumar', role: 'Small Business Owner, Coimbatore', text: 'Sindhuja Finance helped me expand my shop with a business loan. The process was incredibly fast and the staff were very supportive throughout.', rating: 5 },
  { name: 'Priya Lakshmi', role: 'Teacher, Salem', text: 'I got a personal loan for my daughter\'s wedding in just 2 days. The interest rate was fair and the repayment was very flexible. Highly recommend!', rating: 5 },
  { name: 'Murugan S.', role: 'Farmer, Madurai', text: 'The micro finance scheme helped me buy farming equipment I could never afford. The team comes to our village directly. Amazing service!', rating: 5 },
  { name: 'Anitha Devi', role: 'Homemaker, Trichy', text: 'Gold loan was instant. I needed emergency money and within 20 minutes I had the cash in hand. Trustworthy and professional staff.', rating: 5 },
];

const faqs = [
  { q: 'What documents are required for a personal loan?', a: 'Aadhaar Card, PAN Card, last 3 months bank statement, latest salary slip (if employed), and passport-size photos. For self-employed, business proof is also needed.' },
  { q: 'How long does loan approval take?', a: 'Most personal and gold loans are approved within 24-48 hours. Business loans may take 3-5 working days based on documentation and verification.' },
  { q: 'What is the minimum and maximum loan amount?', a: 'Loans start from ₹5,000 for micro finance up to ₹50 Lakhs for business loans. The amount depends on your eligibility, income, and loan type.' },
  { q: 'Are there any hidden charges?', a: 'No. Sindhuja Finance believes in complete transparency. All charges including processing fees and interest rates are clearly communicated before loan disbursement.' },
  { q: 'Can I repay the loan before the tenure ends?', a: 'Yes! We offer flexible prepayment options with minimal or zero foreclosure charges depending on the loan product.' },
  { q: 'How to track my loan application?', a: 'After submitting your application, our HR/loan team will contact you within 24 hours via phone or email with your application status and next steps.' },
];

const values = [
  { icon: '🤝', title: 'Trust', desc: 'Building lasting relationships through transparency and integrity in every transaction.' },
  { icon: '⚡', title: 'Speed', desc: 'Fast approvals and disbursements because your time is precious and needs respect.' },
  { icon: '🌟', title: 'Excellence', desc: 'Delivering high-quality financial services with consistency and professionalism.' },
  { icon: '❤️', title: 'Care', desc: 'Treating every customer with genuine empathy and personalized attention.' },
];

export default function HomePage() {
  const [faqOpen, setFaqOpen] = useState(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #060e2e 0%, #0a1a4e 40%, #0d2060 70%, #1a3a8f 100%)',
        position: 'relative', overflow: 'hidden', paddingTop: '72px',
      }}>
        <div style={{ position: 'absolute', top: '-200px', right: '-200px', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-200px', left: '-200px', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(143,168,200,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', width: '100%' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: '100px', padding: '6px 18px', marginBottom: '28px' }}>
              <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c9a84c', animation: 'blink 1.5s ease-in-out infinite' }} />
              <span style={{ color: '#c9a84c', fontSize: '12px', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase' }}>Trusted Since 2014 • Tamil Nadu</span>
            </div>
            <h1 style={{ fontSize: 'clamp(38px, 5vw, 68px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.08, marginBottom: '28px' }}>
              Empowering<br />
              <span style={{ background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 50%, #f5e09a 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Dreams</span>
              <br />Through Smart<br />Finance
            </h1>
            <p style={{ fontSize: '18px', color: '#8fa8c8', lineHeight: 1.85, marginBottom: '44px', maxWidth: '500px' }}>
              Sindhuja Finance provides <strong style={{ color: '#c5d3e8' }}>accessible, transparent, and reliable</strong> financial solutions to individuals, families, and businesses across Tamil Nadu. From personal loans to MSME finance — we've got you covered.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <Link to="/careers" style={{ padding: '16px 36px', borderRadius: '12px', fontWeight: 800, fontSize: '16px', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', color: '#0a1a4e', textDecoration: 'none', boxShadow: '0 8px 30px rgba(201,168,76,0.4)' }}>Join Our Team →</Link>
              <Link to="/services" style={{ padding: '16px 36px', borderRadius: '12px', fontWeight: 700, fontSize: '16px', border: '2px solid rgba(143,168,200,0.35)', color: '#8fa8c8', textDecoration: 'none' }}>Our Services</Link>
            </div>
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {['No Hidden Fees', '24hr Approval', 'Doorstep Service'].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#8fa8c8', fontSize: '14px' }}>
                  <span style={{ color: '#c9a84c', fontWeight: 900, fontSize: '16px' }}>✓</span> {f}
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '340px', height: '340px' }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid rgba(201,168,76,0.15)', animation: 'spin1 12s linear infinite' }} />
              <div style={{ position: 'absolute', inset: '16px', borderRadius: '50%', border: '1px dashed rgba(201,168,76,0.1)', animation: 'spin1 8s linear infinite reverse' }} />
              <div style={{ position: 'absolute', inset: '32px', borderRadius: '50%', background: 'rgba(143,168,200,0.06)', border: '1px solid rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 80px rgba(201,168,76,0.12)' }}>
                <img src="/logo.png" alt="Sindhuja Finance" style={{ width: '180px', height: '180px', objectFit: 'contain', filter: 'drop-shadow(0 0 30px rgba(201,168,76,0.35))' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: '#0d2060', padding: '0 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid rgba(192,192,200,0.1)' }}>
            {stats.map((s, i) => (
              <div key={i} style={{ padding: '48px 24px', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(192,192,200,0.1)' : 'none' }}>
                <div style={{ fontSize: '36px', marginBottom: '8px' }}>{s.icon}</div>
                <div style={{ fontSize: '42px', fontWeight: 900, color: '#c9a84c', marginBottom: '8px', lineHeight: 1 }}>
                  {i === 3 ? '₹' : ''}<CountUp target={s.value} suffix={s.suffix} />
                </div>
                <div style={{ fontSize: '13px', color: '#8fa8c8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ background: '#f0f4ff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>What We Offer</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#0a1a4e', marginBottom: '16px' }}>Our Financial Services</h2>
              <p style={{ fontSize: '17px', color: '#6b87b0', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>Comprehensive loan solutions designed to meet your every financial need — fast, fair, and flexible.</p>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {services.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ background: '#ffffff', borderRadius: '20px', padding: '36px', boxShadow: '0 4px 20px rgba(10,26,78,0.07)', border: '1px solid rgba(10,26,78,0.05)', transition: 'transform 0.3s, box-shadow 0.3s', position: 'relative', height: '100%', cursor: 'default' }}
                  onMouseOver={e => { e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.boxShadow='0 20px 50px rgba(10,26,78,0.15)'; }}
                  onMouseOut={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(10,26,78,0.07)'; }}>
                  {s.tag && <span style={{ position: 'absolute', top: '20px', right: '20px', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', color: '#0a1a4e', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: 800 }}>{s.tag}</span>}
                  <div style={{ fontSize: '52px', marginBottom: '20px' }}>{s.icon}</div>
                  <h3 style={{ fontWeight: 800, color: '#0a1a4e', marginBottom: '12px', fontSize: '20px' }}>{s.title}</h3>
                  <p style={{ color: '#6b87b0', lineHeight: 1.75, fontSize: '15px' }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <Link to="/services" style={{ padding: '14px 36px', borderRadius: '12px', fontWeight: 700, background: 'linear-gradient(135deg, #0a1a4e, #1a3a8f)', color: '#ffffff', textDecoration: 'none', fontSize: '16px' }}>Explore All Services →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ background: '#0a1a4e', padding: '100px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Why Choose Us</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#ffffff', marginBottom: '16px' }}>Built on Core Values</h2>
              <p style={{ color: '#8fa8c8', fontSize: '17px', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>Every decision we make is guided by our commitment to our customers and communities.</p>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {values.map((v, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ background: 'rgba(143,168,200,0.07)', borderRadius: '20px', padding: '40px', border: '1px solid rgba(201,168,76,0.12)', textAlign: 'center' }}>
                  <div style={{ fontSize: '52px', marginBottom: '20px' }}>{v.icon}</div>
                  <h3 style={{ fontWeight: 800, color: '#c9a84c', marginBottom: '14px', fontSize: '22px' }}>{v.title}</h3>
                  <p style={{ color: '#8fa8c8', lineHeight: 1.75, fontSize: '15px' }}>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: '#f0f4ff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Customer Stories</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#0a1a4e' }}>What Our Customers Say</h2>
            </div>
          </Reveal>
          <div style={{ background: '#ffffff', borderRadius: '24px', padding: '48px', boxShadow: '0 8px 40px rgba(10,26,78,0.1)', position: 'relative', minHeight: '220px', transition: 'all 0.4s ease' }}>
            <div style={{ fontSize: '64px', color: '#c9a84c', lineHeight: 1, marginBottom: '20px', opacity: 0.4 }}>"</div>
            <p style={{ color: '#374151', fontSize: '18px', lineHeight: 1.85, marginBottom: '28px', fontStyle: 'italic' }}>{testimonials[slide].text}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'linear-gradient(135deg, #0a1a4e, #1a3a8f)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c9a84c', fontWeight: 900, fontSize: '20px' }}>{testimonials[slide].name[0]}</div>
              <div>
                <div style={{ fontWeight: 800, color: '#0a1a4e', fontSize: '16px' }}>{testimonials[slide].name}</div>
                <div style={{ color: '#6b87b0', fontSize: '13px' }}>{testimonials[slide].role}</div>
              </div>
              <div style={{ marginLeft: 'auto', color: '#c9a84c', fontSize: '20px' }}>{'★'.repeat(testimonials[slide].rating)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '24px' }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? '28px' : '10px', height: '10px', borderRadius: '100px', border: 'none', background: i === slide ? '#c9a84c' : '#c5d3e8', cursor: 'pointer', transition: 'all 0.3s' }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: '#ffffff', padding: '100px 24px' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <div style={{ color: '#c9a84c', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>FAQ</div>
              <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#0a1a4e' }}>Frequently Asked Questions</h2>
            </div>
          </Reveal>
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div style={{ borderRadius: '16px', marginBottom: '12px', overflow: 'hidden', border: '1px solid rgba(10,26,78,0.08)', background: faqOpen === i ? '#0a1a4e' : '#f0f4ff', transition: 'background 0.3s' }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{
                  width: '100%', padding: '22px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: 'none', cursor: 'pointer', background: 'transparent', textAlign: 'left', gap: '16px',
                }}>
                  <span style={{ fontWeight: 700, fontSize: '16px', color: faqOpen === i ? '#c9a84c' : '#0a1a4e', flex: 1 }}>{f.q}</span>
                  <span style={{ fontSize: '22px', color: faqOpen === i ? '#c9a84c' : '#8fa8c8', transform: faqOpen === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.3s', flex: '0 0 auto' }}>+</span>
                </button>
                {faqOpen === i && (
                  <div style={{ padding: '0 28px 24px', color: '#8fa8c8', fontSize: '15px', lineHeight: 1.8 }}>{f.a}</div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)', padding: '100px 24px', textAlign: 'center' }}>
        <Reveal>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, color: '#0a1a4e', marginBottom: '20px' }}>Ready to Join Our Team?</h2>
            <p style={{ fontSize: '18px', color: '#1a3a4e', marginBottom: '44px', lineHeight: 1.7 }}>We're looking for passionate, dedicated individuals to grow with Sindhuja Finance. Explore open positions and start your journey today.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/careers" style={{ padding: '18px 48px', borderRadius: '14px', fontWeight: 800, fontSize: '18px', background: '#0a1a4e', color: '#c9a84c', textDecoration: 'none', boxShadow: '0 8px 30px rgba(10,26,78,0.3)' }}>Apply Now — It's Free</Link>
              <Link to="/about" style={{ padding: '18px 36px', borderRadius: '14px', fontWeight: 700, fontSize: '16px', border: '2px solid rgba(10,26,78,0.3)', color: '#0a1a4e', textDecoration: 'none' }}>About Us</Link>
            </div>
          </div>
        </Reveal>
      </section>

      <style>{`
        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        @keyframes spin1 { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2,1fr) !important; }
          div[style*="grid-template-columns: repeat(auto-fit, minmax(320"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
