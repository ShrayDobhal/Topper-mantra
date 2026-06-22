import { Tent, Circle, Mic } from 'lucide-react'

const CARDS = [
  {
    id: 1,
    title: 'Startup Bootcamp',
    desc: 'An intensive 6-week sprint covering ideation, validation, MVPs and go-to-market.',
    icon: <Tent size={24} color="#FF5722" />
  },
  {
    id: 2,
    title: 'Founder Circles',
    desc: 'Small, accountable peer groups of student founders who meet weekly to ship.',
    icon: <Circle size={24} color="#E91E63" />
  },
  {
    id: 3,
    title: 'Pitch Competitions',
    desc: 'Pitch to real judges, sharpen your story and win grants to keep building.',
    icon: <Mic size={24} color="#9C27B0" />
  }
]

export default function Startups() {
  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px', minHeight: '100vh', background: 'transparent' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 44px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(44px,6vw,72px)', lineHeight: 1.05, letterSpacing: '-.03em', color: '#fff', marginBottom: '24px' }}>
          Turn your idea into <span style={{ color: '#FF5722' }}>a real<br/>venture</span>
        </h1>
        <p style={{ fontSize: '20px', color: '#C9C2BC', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.6 }}>
          A student-first incubator with everything you need to go from napkin sketch to first customer — and maybe your first cheque.
        </p>

        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('open-join-modal'))}
          style={{ 
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            padding: '16px 36px', borderRadius: '40px', border: 'none', background: '#FF5722', color: '#fff',
            fontSize: '17px', fontWeight: 700, cursor: 'pointer', transition: 'transform .25s ease, box-shadow .25s ease',
            boxShadow: '0 12px 30px rgba(255,87,34,.25)', marginBottom: '80px'
          }}
          onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(255,87,34,.35)' }}
          onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(255,87,34,.25)' }}
        >
          Apply to the program →
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', textAlign: 'left' }}>
          {CARDS.map(c => (
            <div key={c.id} style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '24px', padding: '40px 32px', transition: 'transform .3s, box-shadow .3s, border-color .3s' }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,.3)' }} onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'; e.currentTarget.style.boxShadow = 'none' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255,87,34,.1)', display: 'grid', placeItems: 'center', marginBottom: '24px' }}>
                {c.icon}
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: '24px', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>{c.title}</h3>
              <p style={{ color: '#C9C2BC', fontSize: '16px', lineHeight: 1.6 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
