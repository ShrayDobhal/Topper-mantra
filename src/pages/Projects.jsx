import { useState } from 'react'
import { Users, Hourglass } from 'lucide-react'

const PROJECTS = [
  { id: 1, title: 'Resume Screener with LLMs', desc: 'Build an AI tool that ranks resumes against a job description.', category: 'AI', level: 'Intermediate', team: 3, weeks: 4 },
  { id: 2, title: 'Campus Events Platform', desc: 'A full-stack site for colleges to publish and manage events.', category: 'Web Development', level: 'Beginner', team: 4, weeks: 5 },
  { id: 3, title: 'Habit Tracker (Flutter)', desc: 'A cross-platform mobile app with streaks and reminders.', category: 'App Development', level: 'Intermediate', team: 2, weeks: 3 },
  { id: 4, title: 'Crypto Portfolio Tracker', desc: 'Real-time dashboard pulling data from Coingecko API.', category: 'Web Development', level: 'Intermediate', team: 3, weeks: 3 },
  { id: 5, title: 'Secure Chat Application', desc: 'End-to-end encrypted messaging using WebSockets.', category: 'Cyber Security', level: 'Advanced', team: 4, weeks: 6 },
  { id: 6, title: 'Customer Churn Predictor', desc: 'ML model to identify at-risk users for a SaaS product.', category: 'Data Science', level: 'Intermediate', team: 3, weeks: 5 },
]

const FILTERS = ['All', 'AI', 'Web Development', 'App Development', 'Data Science', 'Cyber Security', 'Blockchain']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === activeFilter)

  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px', minHeight: '100vh', background: 'transparent' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 44px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(44px,6vw,72px)', lineHeight: 1.05, letterSpacing: '-.03em', color: '#fff', marginBottom: '24px' }}>
          Stop watching tutorials.<br />
          <span style={{ color: '#FF5722' }}>Start shipping.</span>
        </h1>
        <p style={{ fontSize: '20px', color: '#C9C2BC', maxWidth: '640px', margin: '0 auto 64px', lineHeight: 1.6 }}>
          Join real, team-based projects with mentors. Build proof-of-work that beats any certificate.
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '32px', textAlign: 'left' }}>
          {filtered.map(p => (
            <div key={p.id} style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '24px', padding: '32px', transition: 'transform .3s, box-shadow .3s, border-color .3s', cursor: 'pointer' }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,.3)' }} onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'; e.currentTarget.style.boxShadow = 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#FF5722', background: 'rgba(255,87,34,.1)', padding: '6px 12px', borderRadius: '20px' }}>{p.category}</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: p.level === 'Beginner' ? '#4CAF50' : p.level === 'Advanced' ? '#F44336' : '#FF9800', background: p.level === 'Beginner' ? 'rgba(76,175,80,.1)' : p.level === 'Advanced' ? 'rgba(244,67,54,.1)' : 'rgba(255,152,0,.1)', padding: '6px 12px', borderRadius: '20px' }}>{p.level}</span>
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: '22px', fontWeight: 700, color: '#fff', marginBottom: '12px', lineHeight: 1.3 }}>{p.title}</h3>
              <p style={{ color: '#C9C2BC', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px', minHeight: '48px' }}>{p.desc}</p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', color: '#888', fontSize: '14px', marginBottom: '24px', fontWeight: 500 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Users size={16} color="#888" /> Team of {p.team}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Hourglass size={16} color="#888" /> {p.weeks} weeks</div>
              </div>

              <button style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,.14)', background: 'transparent', color: '#fff', fontSize: '15px', fontWeight: 700, cursor: 'pointer', transition: 'background .2s' }} onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,.08)' }} onMouseOut={e => { e.currentTarget.style.background = 'transparent' }}>
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
