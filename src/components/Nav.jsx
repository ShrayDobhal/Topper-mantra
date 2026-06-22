import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Helper to determine if a hash link is active
  const isHashActive = (hash) => {
    if (location.pathname !== '/') return false
    return location.hash === hash
  }

  const LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#why' },
    { label: 'Mentors', href: '/#mentors' },
    { label: 'Community', href: '/#community' },
    { label: 'Hackathons', href: '/#hackathons' },
    { label: 'Projects', href: '/projects' },
    { label: 'Startups', href: '/startups' },
    { label: 'Opportunities', href: '/opportunities' },
    { label: 'Dashboard', href: '/dashboard' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: '84px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 44px', zIndex: 50, transition: 'all .3s ease',
      background: scrolled ? 'rgba(16,13,12,.8)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,.05)' : '1px solid transparent'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '8px',
          background: 'linear-gradient(135deg,#FF5722,#FE6D4D)', display: 'grid', placeItems: 'center',
          color: '#fff', fontWeight: 800, fontSize: '18px', letterSpacing: '-1px'
        }}>T</div>
        <span style={{ color: '#fff', fontSize: '17px', fontWeight: 700, letterSpacing: '-.02em' }}>Topper Mantra</span>
      </Link>

      <div className="tm-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {LINKS.map(l => {
          let isActive = false
          if (l.href.includes('#')) {
            isActive = isHashActive(l.href.split('/')[1])
          } else {
            isActive = location.pathname === l.href && !location.hash
          }

          return (
            <Link
              key={l.href}
              to={l.href}
              onClick={(e) => {
                if (l.href.startsWith('/#') && location.pathname === '/') {
                  e.preventDefault()
                  const targetId = l.href.replace('/#', '')
                  const element = document.getElementById(targetId)
                  if (element) {
                    const y = element.getBoundingClientRect().top + window.scrollY - 84
                    window.scrollTo({ top: y, behavior: 'smooth' })
                    window.history.pushState(null, '', l.href)
                  }
                }
              }}
              style={{
                color: isActive ? '#FF5722' : 'rgba(255,255,255,.6)', textDecoration: 'none',
                fontSize: '14.5px', fontWeight: isActive ? 700 : 500, padding: isActive ? '4px 10px' : '4px 0', borderRadius: '6px',
                background: isActive ? 'rgba(255,87,34,.1)' : 'transparent', transition: 'all .2s ease'
              }}
              onMouseOver={e => { if (!isActive) e.currentTarget.style.color = '#F5F3F1' }}
              onMouseOut={e => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,.6)' }}
            >
              {l.label}
            </Link>
          )
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('open-join-modal'))}
          style={{
            background: 'linear-gradient(135deg,#FF5722,#FE6D4D)', color: '#fff', border: 'none',
            padding: '11px 20px', borderRadius: '11px', fontSize: '14.5px', fontWeight: 700, cursor: 'pointer',
            boxShadow: '0 8px 22px rgba(255,87,34,.4)', transition: 'transform .2s ease'
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'}
          onMouseOut={e => e.currentTarget.style.transform = 'none'}
        >
          Join Community
        </button>

        <button
          className="tm-burger"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: '1px solid rgba(255,255,255,.14)', borderRadius: '10px', width: '42px', height: '42px', color: '#fff', cursor: 'pointer', fontSize: '18px', placeItems: 'center' }}
        >
          ☰
        </button>
      </div>
    </nav>
  )
}
