import { useState } from 'react'
import { Briefcase, Rocket } from 'lucide-react'

const FILTERS = ['All', 'Internships', 'Startup Roles', 'Campus Ambassador', 'Competitions', 'Fellowships']

const OPPORTUNITIES = [
  {
    id: 1,
    title: 'SDE Intern — Backend',
    company: 'Razorpay',
    location: 'Remote',
    stipend: '₹40k/mo',
    tags: ['Node.js', '6 months'],
    category: 'Internships',
    icon: <Briefcase size={20} color="#FF9800" />
  },
  {
    id: 2,
    title: 'Founding Engineer',
    company: 'Stealth AI Startup',
    location: 'Bangalore',
    stipend: 'Equity + Salary',
    tags: ['Full-time', 'Early stage'],
    category: 'Startup Roles',
    icon: <Rocket size={20} color="#E91E63" />
  },
  {
    id: 3,
    title: 'Frontend Developer Intern',
    company: 'Cred',
    location: 'Bangalore',
    stipend: '₹50k/mo',
    tags: ['React', '3 months'],
    category: 'Internships',
    icon: <Briefcase size={20} color="#FF9800" />
  }
]

export default function Opportunities() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? OPPORTUNITIES : OPPORTUNITIES.filter(o => o.category === activeFilter)

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px', minHeight: '100vh', background: 'transparent' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 44px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(44px,6vw,72px)', lineHeight: 1.05, letterSpacing: '-.03em', color: '#fff', marginBottom: '24px' }}>
          Opportunities that<br />
          <span style={{ color: '#FF5722' }}>actually reach you</span>
        </h1>
        <p style={{ fontSize: '20px', color: '#C9C2BC', maxWidth: '640px', margin: '0 auto 64px', lineHeight: 1.6 }}>
          Internships, startup roles, fellowships and competitions — curated and updated for ambitious students.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '64px' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: '10px 20px', borderRadius: '40px', border: `1px solid ${activeFilter === f ? '#FF5722' : 'rgba(255,255,255,.14)'}`,
                background: activeFilter === f ? '#FF5722' : 'transparent', color: activeFilter === f ? '#fff' : '#C9C2BC',
                fontSize: '15px', fontWeight: 500, cursor: 'pointer', transition: 'all .2s'
              }}
              onMouseOver={e => { if (activeFilter !== f) e.currentTarget.style.color = '#fff' }}
              onMouseOut={e => { if (activeFilter !== f) e.currentTarget.style.color = '#C9C2BC' }}
            >
              {f}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
          {filtered.map(o => (
            <div key={o.id} style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '24px', padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', transition: 'transform .3s, box-shadow .3s, border-color .3s' }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,.3)' }} onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'; e.currentTarget.style.boxShadow = 'none' }}>
              <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  {o.icon}
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{o.title}</h3>
                  <p style={{ color: '#888', fontSize: '15px', marginBottom: '16px', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                    <span style={{ color: '#C9C2BC' }}>{o.company}</span>
                    <span>·</span>
                    <span>{o.location}</span>
                    <span>·</span>
                    <span>Stipend {o.stipend}</span>
                  </p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {o.tags.map(tag => (
                      <span key={tag} style={{ background: 'rgba(255,255,255,.08)', color: '#C9C2BC', fontSize: '13px', fontWeight: 600, padding: '6px 12px', borderRadius: '40px' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button style={{ padding: '12px 32px', borderRadius: '12px', border: 'none', background: '#FF5722', color: '#fff', fontSize: '15px', fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}>
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
