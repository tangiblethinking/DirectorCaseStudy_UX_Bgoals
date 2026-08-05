import { useEffect, useRef } from 'react'
import plexusLogo from '../assets/plexus-logo.png'

export default function Hero() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w, h, animId

    const resize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Revenue curve data: decline then recovery
    const points = [
      { x: 0.04, y: 0.15 },  // $800M
      { x: 0.12, y: 0.22 },
      { x: 0.22, y: 0.32 },
      { x: 0.32, y: 0.42 },
      { x: 0.42, y: 0.55 },  // midpoint decline
      { x: 0.50, y: 0.65 },  // $350M — trough
      { x: 0.58, y: 0.60 },  // intervention
      { x: 0.66, y: 0.50 },
      { x: 0.74, y: 0.40 },
      { x: 0.82, y: 0.30 },
      { x: 0.90, y: 0.22 },
      { x: 0.97, y: 0.16 },  // recovery
    ]

    let progress = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      progress = Math.min(progress + 0.006, 1)

      const pts = points.map(p => ({ x: p.x * w, y: p.y * h }))
      const visiblePts = Math.ceil(progress * (pts.length - 1))

      if (visiblePts < 1) { animId = requestAnimationFrame(draw); return }

      // Gradient fill under curve
      const grad = ctx.createLinearGradient(0, 0, w, 0)
      grad.addColorStop(0, 'rgba(232, 0, 61, 0.06)')
      grad.addColorStop(0.5, 'rgba(232, 0, 61, 0.04)')
      grad.addColorStop(0.52, 'rgba(14, 148, 130, 0.04)')
      grad.addColorStop(1, 'rgba(14, 148, 130, 0.10)')

      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i <= Math.min(visiblePts, pts.length - 1); i++) {
        const cp = {
          x: (pts[i - 1].x + pts[i].x) / 2,
          y: (pts[i - 1].y + pts[i].y) / 2
        }
        ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, cp.x, cp.y)
      }
      const lastPt = pts[Math.min(visiblePts, pts.length - 1)]
      ctx.lineTo(lastPt.x, h)
      ctx.lineTo(pts[0].x, h)
      ctx.closePath()
      ctx.fillStyle = grad
      ctx.fill()

      // Stroke line — decline = red-ish, recovery = teal
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i <= Math.min(visiblePts, pts.length - 1); i++) {
        const t = i / (pts.length - 1)
        const cp = {
          x: (pts[i - 1].x + pts[i].x) / 2,
          y: (pts[i - 1].y + pts[i].y) / 2
        }
        ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, cp.x, cp.y)
      }
      const lineGrad = ctx.createLinearGradient(0, 0, w, 0)
      lineGrad.addColorStop(0, 'rgba(180, 40, 60, 0.5)')
      lineGrad.addColorStop(0.52, 'rgba(180, 40, 60, 0.3)')
      lineGrad.addColorStop(0.55, 'rgba(14, 148, 130, 0.6)')
      lineGrad.addColorStop(1, 'rgba(14, 148, 130, 0.9)')
      ctx.strokeStyle = lineGrad
      ctx.lineWidth = 2
      ctx.stroke()

      // Labels
      if (progress > 0.1) {
        ctx.font = '600 12px DM Sans, sans-serif'
        ctx.fillStyle = 'rgba(180,40,60,0.7)'
        ctx.fillText('$800M', pts[0].x + 6, pts[0].y - 10)
      }
      if (progress > 0.55) {
        ctx.fillStyle = 'rgba(180,40,60,0.7)'
        ctx.fillText('$350M', pts[5].x + 6, pts[5].y + 18)
      }
      if (progress > 0.85) {
        ctx.fillStyle = 'rgba(14,148,130,0.9)'
        ctx.fillText('Recovery ↑', pts[pts.length - 1].x - 80, pts[pts.length - 1].y - 14)
      }

      // Trough dot
      if (progress > 0.55) {
        ctx.beginPath()
        ctx.arc(pts[5].x, pts[5].y, 4, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(180,40,60,0.8)'
        ctx.fill()
      }

      if (progress < 1) animId = requestAnimationFrame(draw)
    }
    animId = requestAnimationFrame(draw)

    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animId) }
  }, [])

  // Parallax
  useEffect(() => {
    const onScroll = () => {
      if (containerRef.current) {
        const offset = window.scrollY * 0.35
        containerRef.current.style.transform = `translateY(${offset}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section style={{
      position: 'relative', minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      overflow: 'hidden', background: 'var(--white)',
      paddingTop: 80,
    }}>
      {/* Background canvas */}
      <canvas ref={canvasRef} style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        opacity: 0.7,
      }} />

      {/* Subtle grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
        opacity: 0.3,
      }} />

      <div ref={containerRef} className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 720 }}>
          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
            <div style={{
              display: 'inline-flex', background: 'var(--plexus-red)',
              borderRadius: 8, padding: '6px 12px'
            }}>
              <img src={plexusLogo} alt="Plexus Worldwide" style={{ height: 22, width: 'auto' }} />
            </div>
            <span style={{
              fontSize: 12, fontWeight: 500, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: 'var(--text-tertiary)'
            }}>
              UX Strategy · 2024-2026
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(36px, 6vw, 68px)',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            marginBottom: 24,
            letterSpacing: '-0.01em',
          }}>
            Reversing Revenue
            <br />
            <span style={{ color: 'var(--teal-500)' }}>Decline</span> Through
            <br />
            UX-Led Strategy
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 1.8vw, 19px)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: 40,
            maxWidth: 560,
          }}>
            Six years of declining membership. A $250M revenue drop. One research-driven
            intervention that changed the trajectory of a global wellness company.
          </p>

          {/* Key stat pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 48 }}>
            {[
              { icon: 'trending_up', label: '4× Lifecycle Growth', sub: '30 → 120 days' },
              { icon: 'calendar_month', label: '8 Consecutive Months', sub: 'of positive growth' },
              { icon: 'groups', label: '20,000+ Users', sub: 'research participants' },
            ].map((stat) => (
              <div key={stat.label} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid var(--border)',
                borderRadius: 10, padding: '10px 16px',
                backdropFilter: 'blur(8px)',
              }}>
                <span className="material-symbols-rounded" style={{
                  fontSize: 20, color: 'var(--teal-500)'
                }}>{stat.icon}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{stat.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Author credit */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            paddingTop: 24, borderTop: '1px solid var(--border)',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--teal-400), var(--blue-400))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: 14, fontWeight: 600, flexShrink: 0,
            }}>CK</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>Christopher Kenreigh</div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Principal Product Designer · Senior IC Leadership</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        animation: 'bounce 2s ease-in-out infinite',
      }}>
        <span style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Scroll</span>
        <span className="material-symbols-rounded" style={{ fontSize: 20, color: 'var(--text-tertiary)' }}>keyboard_arrow_down</span>
      </div>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
      `}</style>
    </section>
  )
}
