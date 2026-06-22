import { useEffect, useRef } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Stats from './components/Stats.jsx'
import WhySection from './components/WhySection.jsx'
import Journey from './components/Journey.jsx'
import Mentors from './components/Mentors.jsx'
import Community from './components/Community.jsx'
import Hackathons from './components/Hackathons.jsx'
import Programs from './components/Programs.jsx'
import JoinCTA from './components/JoinCTA.jsx'
import Footer from './components/Footer.jsx'

/* Ambient coral glow that follows the cursor */
function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const onMove = (e) => {
      if (!el) return
      el.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return (
    <div
      ref={ref}
      aria-hidden
      style={{ position: 'fixed', width: '520px', height: '520px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,87,34,.18),transparent 65%)', filter: 'blur(40px)', pointerEvents: 'none', zIndex: 0, left: 0, top: 0, transition: 'transform .25s ease-out' }}
    />
  )
}

export default function App() {
  return (
    <>
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <WhySection />
        <Journey />
        <Mentors />
        <Community />
        <Hackathons />
        <Programs />
        <JoinCTA />
      </main>
      <Footer />
    </>
  )
}
