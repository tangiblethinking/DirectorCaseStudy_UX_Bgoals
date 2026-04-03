import plexusLogo from '../assets/plexus-logo.png'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--text-primary)',
      color: 'var(--white)',
      padding: '48px clamp(20px,5vw,60px)',
    }}>
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center',
          gap: 24, marginBottom: 32,
          paddingBottom: 32,
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              background: 'var(--plexus-red)', borderRadius: 8,
              padding: '6px 12px', display: 'flex', alignItems: 'center'
            }}>
              <img src={plexusLogo} alt="Plexus Worldwide" style={{ height: 22, width: 'auto' }} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>UX Strategy Case Study</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>2018 – 2024</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {['Impact', 'Context', 'Research', 'Findings', 'Strategy', 'Outcomes', 'Roadmap'].map(item => (
              <button
                key={item}
                onClick={() => document.getElementById(item.toLowerCase() === 'findings' ? 'problems' : item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.9)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div style={{
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center', gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--teal-400), var(--blue-400))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 600, color: 'white', flexShrink: 0,
            }}>CK</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Christopher Kaye</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Principal Product Designer · Senior IC Leadership</div>
            </div>
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
            Portfolio case study. All metrics reflect first-phase implementation results.
          </div>
        </div>
      </div>
    </footer>
  )
}
