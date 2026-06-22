import { FOOTER_COLS } from '../data.js'

export default function Footer() {
  return (
    <footer className="tm-section" style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,.07)', padding: '54px 44px 40px', maxWidth: '1180px', margin: '0 auto' }}>
      <div className="tm-footer-grid" style={{ display: 'grid', gap: '30px', marginBottom: '44px' }}>
        <div>
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '11px', textDecoration: 'none', color: 'inherit', marginBottom: '16px' }}>
            <span style={{ display: 'grid', placeItems: 'center', width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#FF5722,#FE6D4D)', fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '18px', color: '#fff' }}>T</span>
            <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: '18px' }}>Topper Mantra</span>
          </a>
          <p style={{ color: '#8C857F', fontSize: '14px', lineHeight: 1.55, maxWidth: '300px', margin: 0 }}>
            Bridging the opportunity gap for Tier 2 &amp; Tier 3 students across India.
          </p>
        </div>

        {FOOTER_COLS.map((col) => (
          <div key={col.h}>
            <div style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: '14px', marginBottom: '14px', color: '#F5F3F1' }}>{col.h}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {col.items.map((it) => (
                <a
                  key={it}
                  href="#home"
                  onMouseOver={(e) => (e.currentTarget.style.color = '#FFB59B')}
                  onMouseOut={(e) => (e.currentTarget.style.color = '#8C857F')}
                  style={{ textDecoration: 'none', color: '#8C857F', fontSize: '14px', transition: 'color .2s' }}
                >
                  {it}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,.06)' }}>
        <span style={{ color: '#6E6862', fontSize: '13px' }}>© 2026 Topper Mantra. Made for builders.</span>
        <div style={{ display: 'flex', gap: '10px' }}>
          {['in', 'X', 'IG'].map((s) => (
            <a key={s} href="#home" style={{ width: '36px', height: '36px', borderRadius: '9px', display: 'grid', placeItems: 'center', textDecoration: 'none', color: '#C6BDB6', border: '1px solid rgba(255,255,255,.1)', fontSize: '13px', fontWeight: 600 }}>{s}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
