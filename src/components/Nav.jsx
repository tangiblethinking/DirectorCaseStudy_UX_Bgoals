import { useState, useEffect } from 'react'
import { useScrollProgress, useActiveSection } from '../hooks'
import plexusLogo from '../assets/plexus-logo.png'

const NAV_ITEMS = [
  { id: 'impact',   label: 'Impact' },
  { id: 'context',  label: 'Context' },
  { id: 'research', label: 'Research' },
  { id: 'problems', label: 'Findings' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'roadmap',  label: 'Roadmap' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(NAV_ITEMS.map((n) => n.id))
  useScrollProgress()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <>
      <div id="scroll-progress" />
      <nav style={{
        position: 'fixed', top: 3, left: 0, right: 0, zIndex: 700,
        background: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
        padding: '0 clamp(20px,5vw,60px)',
      }}>
        <div style={{
          maxWidth: 'var(--max-width)', margin: '0 auto',
          display: 'flex', alignItems: 'center', height: 60, gap: 32
        }}>
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
          >
            <div style={{
              background: 'var(--plexus-red)',
              borderRadius: 6,
              padding: '5px 10px',
              display: 'flex', alignItems: 'center'
            }}>
              <img src={plexusLogo} alt="Plexus Worldwide" style={{ height: 20, width: 'auto' }} />
            </div>
            <span style={{
              fontSize: 11, fontWeight: 500, letterSpacing: '0.08em',
              color: 'var(--text-tertiary)', textTransform: 'uppercase', whiteSpace: 'nowrap'
            }}>
              Case Study
            </span>
          </button>

          {/* Desktop nav links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }} className="desktop-nav">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  fontSize: 13, fontWeight: active === item.id ? 600 : 400,
                  color: active === item.id ? 'var(--teal-600)' : 'var(--text-secondary)',
                  padding: '6px 12px',
                  borderRadius: 6,
                  background: active === item.id ? 'var(--teal-50)' : 'transparent',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ marginLeft: 'auto', padding: 8, color: 'var(--text-secondary)' }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: 24 }}>
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{
            borderTop: '1px solid var(--border)',
            background: 'rgba(255,255,255,0.98)',
            padding: '12px 0 16px',
          }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  padding: '12px clamp(20px,5vw,60px)',
                  fontSize: 15, fontWeight: active === item.id ? 600 : 400,
                  color: active === item.id ? 'var(--teal-600)' : 'var(--text-primary)',
                  background: active === item.id ? 'var(--teal-50)' : 'transparent',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (min-width: 769px) { .mobile-menu-btn { display: none; } }
        @media (max-width: 768px) { .desktop-nav { display: none !important; } }
      `}</style>
    </>
  )
}
