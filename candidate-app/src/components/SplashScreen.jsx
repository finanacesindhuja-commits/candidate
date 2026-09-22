import React, { useEffect, useState } from 'react';

export default function SplashScreen({ onDone }) {
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 1800);
    const t2 = setTimeout(() => onDone(), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      background: 'linear-gradient(135deg, #060e2e 0%, #0a1a4e 50%, #0d2060 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: '24px',
      opacity: fade ? 0 : 1, transition: 'opacity 0.6s ease',
      pointerEvents: fade ? 'none' : 'all',
    }}>
      <div style={{
        width: '120px', height: '120px', borderRadius: '28px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(201,168,76,0.1)', border: '2px solid rgba(201,168,76,0.3)',
        animation: 'splashPulse 1.5s ease-in-out infinite',
        boxShadow: '0 0 60px rgba(201,168,76,0.2)',
      }}>
        <img src="/logo.png" alt="Sindhuja Finance" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ color: '#ffffff', fontWeight: 900, fontSize: '28px', letterSpacing: '-0.5px', marginBottom: '6px' }}>Sindhuja Finance</div>
        <div style={{ color: '#c9a84c', fontSize: '12px', fontWeight: 700, letterSpacing: '4px', textTransform: 'uppercase' }}>Empowering Dreams</div>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: '8px', height: '8px', borderRadius: '50%', background: '#c9a84c',
            animation: `splashDot 1.2s ${i*0.2}s ease-in-out infinite`,
            opacity: 0.3,
          }} />
        ))}
      </div>
      <style>{`
        @keyframes splashPulse {
          0%,100% { transform: scale(1); box-shadow: 0 0 60px rgba(201,168,76,0.2); }
          50% { transform: scale(1.05); box-shadow: 0 0 90px rgba(201,168,76,0.4); }
        }
        @keyframes splashDot {
          0%,100% { opacity: 0.3; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}
