import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import JoinModal from './components/JoinModal.jsx'
import ScrollToHash from './components/ScrollToHash.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Startups from './pages/Startups.jsx'
import Opportunities from './pages/Opportunities.jsx'
import Dashboard from './pages/Dashboard.jsx'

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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <CursorGlow />
      <ScrollToTop />
      <ScrollToHash />
      <Nav />
      <JoinModal />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/startups" element={<Startups />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
