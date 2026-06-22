import { LayoutDashboard, Users, Zap, Trophy, Briefcase, MessageSquare, Settings, Compass, Hand } from 'lucide-react'

const MENU = [
  { icon: <LayoutDashboard size={20} />, label: 'Overview', active: true },
  { icon: <Compass size={20} />, label: 'My Mentors' },
  { icon: <Zap size={20} />, label: 'Projects' },
  { icon: <Trophy size={20} />, label: 'Hackathons' },
  { icon: <Briefcase size={20} />, label: 'Opportunities' },
  { icon: <MessageSquare size={20} />, label: 'Community' },
  { icon: <Settings size={20} />, label: 'Settings' },
]

export default function Dashboard() {
  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'transparent', display: 'flex', gap: '32px', padding: '100px 44px 44px', maxWidth: '1280px', margin: '0 auto' }}>
      
      {/* Sidebar */}
      <aside style={{ width: '280px', background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.05)', borderRadius: '24px', padding: '24px', color: '#fff', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#FF5722', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '18px' }}>SD</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '16px' }}>Shray Dobhal</div>
            <div style={{ color: '#888', fontSize: '13px' }}>B.Tech · CSE</div>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          {MENU.map(m => (
            <a key={m.label} href="#" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '14px 16px', borderRadius: '12px', background: m.active ? 'rgba(255,255,255,.08)' : 'transparent', color: m.active ? '#fff' : '#888', textDecoration: 'none', fontWeight: 600, fontSize: '15px', transition: 'all .2s' }} onMouseOver={e => { if (!m.active) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,.04)' } }} onMouseOut={e => { if (!m.active) { e.currentTarget.style.color = '#888'; e.currentTarget.style.background = 'transparent' } }}>
              <span style={{ color: m.active ? '#FF5722' : 'inherit' }}>{m.icon}</span>
              {m.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px' }}>
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,87,34,.1)', color: '#FF5722', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FF5722' }}></span>
              Student Dashboard
            </span>
            <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '40px', color: '#fff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              Welcome back, Shray <span>👋</span>
            </h1>
            <p style={{ color: '#C9C2BC', fontSize: '18px' }}>Here's how your growth is tracking this month.</p>
          </div>
        </div>

        {/* Profile Completion */}
        <div style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '24px', padding: '32px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>Complete your profile</h3>
              <p style={{ color: '#888', fontSize: '15px' }}>A complete profile gets 3x more mentor responses.</p>
            </div>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: '24px', fontWeight: 700, color: '#FF5722' }}>75%</div>
          </div>
          <div style={{ height: '8px', background: 'rgba(255,255,255,.1)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: '75%', height: '100%', background: 'linear-gradient(90deg,#FF5722,#FE6D4D)', borderRadius: '4px' }}></div>
          </div>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
          {[
            { label: 'Events joined', value: '6', change: '▲ 2 this month', color: '#4CAF50' },
            { label: 'Mentor sessions', value: '9', change: '▲ 3 this month', color: '#4CAF50' },
            { label: 'Projects', value: '4', change: '▲ 1 active', color: '#4CAF50' },
            { label: 'Certificates', value: '3', change: '▲ 1 new', color: '#4CAF50' },
          ].map(s => (
            <div key={s.label} style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '24px', padding: '24px' }}>
              <div style={{ fontFamily: "'Space Grotesk'", fontSize: '36px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>{s.value}</div>
              <div style={{ color: '#C9C2BC', fontSize: '15px', fontWeight: 500, marginBottom: '16px' }}>{s.label}</div>
              <div style={{ color: s.color, fontSize: '13px', fontWeight: 600 }}>{s.change}</div>
            </div>
          ))}
        </div>

        {/* Charts & Up Next */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '24px', padding: '32px', minHeight: '300px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
              <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: '20px', fontWeight: 700, color: '#fff' }}>Community activity</h3>
              <span style={{ background: 'rgba(255,87,34,.1)', color: '#FF5722', fontSize: '12px', fontWeight: 600, padding: '4px 10px', borderRadius: '12px' }}>Last 6 weeks</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '160px', padding: '0 10px' }}>
              {/* Fake chart bars */}
              {[40, 20, 60, 90, 50, 70].map((h, i) => (
                <div key={i} style={{ width: '40px', height: `${h}%`, background: '#FF5722', borderRadius: '6px 6px 0 0', opacity: i === 3 ? 1 : 0.6 }}></div>
              ))}
            </div>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '24px', padding: '32px' }}>
            <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '24px' }}>Up next</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)', display: 'grid', placeItems: 'center' }}>
                  <Compass size={20} color="#FF5722" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '16px', color: '#fff', marginBottom: '4px' }}>Mentor call — Aditya Rao</div>
                  <div style={{ color: '#888', fontSize: '14px' }}>Tomorrow · 6:00 PM</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)', display: 'grid', placeItems: 'center' }}>
                  <Trophy size={20} color="#FF5722" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '16px', color: '#fff', marginBottom: '4px' }}>BuildIndia Hackathon</div>
                  <div style={{ color: '#888', fontSize: '14px' }}>Friday · 9:00 AM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}
