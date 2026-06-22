import { useState, useEffect } from 'react'
import axios from 'axios'
import { X } from 'lucide-react'

export default function JoinModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', domain: 'Web Development' })
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('open-join-modal', handleOpen)
    return () => window.removeEventListener('open-join-modal', handleOpen)
  }, [])

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      await axios.post('/api/community/join', formData)
      setStatus('success')
      setTimeout(() => {
        setIsOpen(false)
        setStatus('idle')
        setFormData({ name: '', email: '', domain: 'Web Development' })
      }, 3000)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.response?.data?.error || 'Something went wrong')
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, display: 'grid', placeItems: 'center',
      background: 'rgba(16,13,12,.8)', backdropFilter: 'blur(8px)', padding: '20px'
    }}>
      <div style={{
        background: '#1A1614', border: '1px solid rgba(255,255,255,.1)', borderRadius: '24px',
        width: '100%', maxWidth: '440px', padding: '40px', position: 'relative',
        boxShadow: '0 40px 80px rgba(0,0,0,.5)'
      }}>
        <button
          onClick={() => setIsOpen(false)}
          style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ width: '64px', height: '64px', background: 'rgba(255,87,34,.1)', color: '#FF5722', borderRadius: '50%', display: 'grid', placeItems: 'center', margin: '0 auto 24px', fontSize: '32px' }}>✓</div>
            <h3 style={{ fontFamily: "'Space Grotesk'", fontSize: '24px', color: '#fff', marginBottom: '8px' }}>Welcome aboard!</h3>
            <p style={{ color: '#aaa', lineHeight: 1.5 }}>You're now part of the ecosystem. Check your email for next steps.</p>
          </div>
        ) : (
          <>
            <h2 style={{ fontFamily: "'Space Grotesk'", fontSize: '32px', color: '#fff', marginBottom: '8px', letterSpacing: '-.02em' }}>Join Community</h2>
            <p style={{ color: '#aaa', marginBottom: '32px', lineHeight: 1.5 }}>Bring your ambition, we'll bring the ecosystem.</p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: '#E7E1DC', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>Full Name</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: '12px', color: '#fff', fontSize: '16px', outline: 'none' }}
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label style={{ display: 'block', color: '#E7E1DC', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>Email Address</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  style={{ width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: '12px', color: '#fff', fontSize: '16px', outline: 'none' }}
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label style={{ display: 'block', color: '#E7E1DC', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>Interested Domain</label>
                <select
                  value={formData.domain}
                  onChange={e => setFormData({ ...formData, domain: e.target.value })}
                  style={{ width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: '12px', color: '#fff', fontSize: '16px', outline: 'none', appearance: 'none' }}
                >
                  <option value="Web Development">Web Development</option>
                  <option value="App Development">App Development</option>
                  <option value="AI / ML">AI / ML</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Cyber Security">Cyber Security</option>
                </select>
              </div>

              {status === 'error' && <p style={{ color: '#FF5722', fontSize: '14px', margin: 0 }}>{errorMsg}</p>}

              <button
                disabled={status === 'loading'}
                type="submit"
                style={{
                  marginTop: '12px', width: '100%', padding: '16px', borderRadius: '12px', border: 'none',
                  background: 'linear-gradient(135deg,#FF5722,#FE6D4D)', color: '#fff', fontSize: '16px',
                  fontWeight: 700, cursor: status === 'loading' ? 'not-allowed' : 'pointer', opacity: status === 'loading' ? 0.7 : 1,
                  boxShadow: '0 8px 24px rgba(255,87,34,.3)'
                }}
              >
                {status === 'loading' ? 'Joining...' : 'Apply Now →'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
