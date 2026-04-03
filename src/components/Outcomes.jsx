import { useState, useRef, useEffect } from 'react'
import { useCounter } from '../hooks'

// Monthly growth data — 8 months of positive growth after intervention
const MONTHS = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']
const BEFORE_DATA = [42, 38, 35, 31, 28, 26, 24, 22] // declining retention index
const AFTER_DATA  = [28, 34, 41, 52, 61, 68, 74, 79] // post-intervention recovery

function TimelineChart({ showAfter }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const w = canvas.width = canvas.offsetWidth * window.devicePixelRatio
    const h = canvas.height = canvas.offsetHeight * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    const cw = canvas.offsetWidth
    const ch = canvas.offsetHeight

    ctx.clearRect(0, 0, cw, ch)

    const pad = { top: 20, right: 20, bottom: 36, left: 36 }
    const chartW = cw - pad.left - pad.right
    const chartH = ch - pad.top - pad.bottom
    const data = showAfter ? AFTER_DATA : BEFORE_DATA
    const maxVal = 100

    // Grid lines
    ctx.strokeStyle = 'rgba(0,0,0,0.06)'
    ctx.lineWidth = 1
    ;[0, 25, 50, 75, 100].forEach(v => {
      const y = pad.top + chartH - (v / maxVal) * chartH
      ctx.beginPath()
      ctx.moveTo(pad.left, y)
      ctx.lineTo(pad.left + chartW, y)
      ctx.stroke()
      ctx.fillStyle = 'rgba(0,0,0,0.35)'
      ctx.font = '10px DM Sans, sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText(v, pad.left - 6, y + 4)
    })

    // X labels
    MONTHS.forEach((m, i) => {
      const x = pad.left + (i / (MONTHS.length - 1)) * chartW
      ctx.fillStyle = 'rgba(0,0,0,0.45)'
      ctx.font = '11px DM Sans, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(m, x, ch - 8)
    })

    // Animated draw
    let progress = 0
    let animId
    const draw = () => {
      ctx.clearRect(0, 0, cw, ch)

      // Re-draw grid
      ctx.strokeStyle = 'rgba(0,0,0,0.06)'
      ctx.lineWidth = 1
      ;[0, 25, 50, 75, 100].forEach(v => {
        const y = pad.top + chartH - (v / maxVal) * chartH
        ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + chartW, y); ctx.stroke()
        ctx.fillStyle = 'rgba(0,0,0,0.35)'
        ctx.font = '10px DM Sans, sans-serif'
        ctx.textAlign = 'right'
        ctx.fillText(v, pad.left - 6, y + 4)
      })
      MONTHS.forEach((m, i) => {
        const x = pad.left + (i / (MONTHS.length - 1)) * chartW
        ctx.fillStyle = 'rgba(0,0,0,0.45)'
        ctx.font = '11px DM Sans, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(m, x, ch - 8)
      })

      progress = Math.min(progress + 0.025, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const visibleCount = Math.ceil(eased * data.length)

      if (visibleCount > 1) {
        // Area fill
        const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH)
        if (showAfter) {
          grad.addColorStop(0, 'rgba(14,148,130,0.18)')
          grad.addColorStop(1, 'rgba(14,148,130,0.02)')
        } else {
          grad.addColorStop(0, 'rgba(200,40,60,0.12)')
          grad.addColorStop(1, 'rgba(200,40,60,0.01)')
        }

        ctx.beginPath()
        ctx.moveTo(pad.left, pad.top + chartH)
        for (let i = 0; i < visibleCount; i++) {
          const x = pad.left + (i / (data.length - 1)) * chartW
          const y = pad.top + chartH - (data[i] / maxVal) * chartH
          if (i === 0) ctx.lineTo(x, y); else ctx.lineTo(x, y)
        }
        const lastX = pad.left + ((visibleCount - 1) / (data.length - 1)) * chartW
        ctx.lineTo(lastX, pad.top + chartH)
        ctx.closePath()
        ctx.fillStyle = grad
        ctx.fill()

        // Line
        ctx.beginPath()
        for (let i = 0; i < visibleCount; i++) {
          const x = pad.left + (i / (data.length - 1)) * chartW
          const y = pad.top + chartH - (data[i] / maxVal) * chartH
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = showAfter ? 'rgba(14,148,130,0.9)' : 'rgba(192,40,60,0.8)'
        ctx.lineWidth = 2.5
        ctx.lineJoin = 'round'
        ctx.stroke()

        // Dots
        for (let i = 0; i < visibleCount; i++) {
          const x = pad.left + (i / (data.length - 1)) * chartW
          const y = pad.top + chartH - (data[i] / maxVal) * chartH
          ctx.beginPath()
          ctx.arc(x, y, 4, 0, Math.PI * 2)
          ctx.fillStyle = showAfter ? 'rgba(14,148,130,1)' : 'rgba(192,40,60,0.9)'
          ctx.fill()
          ctx.strokeStyle = 'white'
          ctx.lineWidth = 1.5
          ctx.stroke()
        }
      }

      if (progress < 1) animId = requestAnimationFrame(draw)
    }
    animId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animId)
  }, [showAfter])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  )
}

function LifecycleCounter() {
  const [value, setValue] = useState(30)
  const targetRef = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true) }, { threshold: 0.5 })
    if (targetRef.current) obs.observe(targetRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let progress = 0
    const animId = setInterval(() => {
      progress = Math.min(progress + 0.018, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(30 + eased * 90))
      if (progress >= 1) clearInterval(animId)
    }, 16)
    return () => clearInterval(animId)
  }, [started])

  const pct = ((value - 30) / 90) * 100

  return (
    <div ref={targetRef} style={{ textAlign: 'center', padding: '32px 24px' }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 24 }}>
        Average Member Lifecycle
      </div>
      <div style={{ position: 'relative', height: 8, background: 'var(--border)', borderRadius: 4, margin: '0 auto 24px', maxWidth: 320 }}>
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 4,
          background: `linear-gradient(90deg, rgba(192,40,60,0.7) 0%, rgba(14,148,130,1) ${pct}%)`,
          width: `${pct}%`,
          transition: 'width 0.05s',
        }} />
        <div style={{
          position: 'absolute', top: '50%', transform: `translateX(-50%) translateY(-50%)`,
          left: `${pct}%`,
          width: 16, height: 16, borderRadius: '50%',
          background: pct > 50 ? 'var(--teal-500)' : 'rgba(192,40,60,0.8)',
          border: '2px solid white',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          transition: 'left 0.05s',
        }} />
      </div>
      <div style={{ fontSize: 56, fontWeight: 300, color: pct > 50 ? 'var(--teal-500)' : 'rgba(192,40,60,0.8)', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 8 }}>days average</div>
      <div style={{
        marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '6px 16px', borderRadius: 100,
        background: pct >= 100 ? 'var(--teal-50)' : 'var(--surface)',
        border: `1px solid ${pct >= 100 ? 'var(--teal-200)' : 'var(--border)'}`,
        fontSize: 13, color: pct >= 100 ? 'var(--teal-700)' : 'var(--text-secondary)',
        transition: 'all 0.5s',
      }}>
        {pct >= 100 ? (
          <><span className="material-symbols-rounded" style={{ fontSize: 16 }}>check_circle</span> 4× improvement achieved</>
        ) : (
          `${Math.round(pct)}% of the way there`
        )}
      </div>
    </div>
  )
}

export default function Outcomes() {
  const [showAfter, setShowAfter] = useState(false)

  return (
    <section id="outcomes" className="section">
      <div className="container">
        <div className="reveal" style={{ marginBottom: 56 }}>
          <div className="section-label">Measurable Outcomes</div>
          <h2 className="section-title">Eight consecutive months of growth</h2>
          <p className="section-sub">
            Following the first phase of implementation, membership behavior shifted
            measurably — reversing a multi-year downward trend.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, marginBottom: 40 }}>

          {/* Animated lifecycle meter */}
          <div className="reveal" style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 16, overflow: 'hidden',
          }}>
            <LifecycleCounter />
          </div>

          {/* Before/After chart */}
          <div className="reveal reveal-delay-1" style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 16, padding: '24px',
            gridColumn: 'span 1',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                  Membership Retention Index
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>8-month window, before vs. after intervention</div>
              </div>
              {/* Toggle */}
              <div style={{
                display: 'flex', borderRadius: 8, overflow: 'hidden',
                border: '1px solid var(--border)', flexShrink: 0,
              }}>
                <button
                  onClick={() => setShowAfter(false)}
                  style={{
                    padding: '6px 14px', fontSize: 12, fontWeight: 500,
                    background: !showAfter ? 'rgba(192,40,60,0.08)' : 'transparent',
                    color: !showAfter ? 'rgba(192,40,60,0.9)' : 'var(--text-tertiary)',
                    borderRight: '1px solid var(--border)', transition: 'all 0.2s',
                  }}
                >Before</button>
                <button
                  onClick={() => setShowAfter(true)}
                  style={{
                    padding: '6px 14px', fontSize: 12, fontWeight: 500,
                    background: showAfter ? 'var(--teal-50)' : 'transparent',
                    color: showAfter ? 'var(--teal-600)' : 'var(--text-tertiary)',
                    transition: 'all 0.2s',
                  }}
                >After</button>
              </div>
            </div>

            <div style={{ height: 200 }}>
              <TimelineChart showAfter={showAfter} />
            </div>

            <div style={{
              marginTop: 12,
              padding: '10px 14px',
              borderRadius: 8,
              background: showAfter ? 'var(--teal-50)' : 'rgba(192,40,60,0.05)',
              border: `1px solid ${showAfter ? 'var(--teal-100)' : 'rgba(192,40,60,0.15)'}`,
              fontSize: 12,
              color: showAfter ? 'var(--teal-700)' : 'rgba(160,30,50,0.9)',
              display: 'flex', alignItems: 'center', gap: 8,
              transition: 'all 0.3s',
            }}>
              <span className="material-symbols-rounded" style={{ fontSize: 16 }}>
                {showAfter ? 'trending_up' : 'trending_down'}
              </span>
              {showAfter
                ? '8 consecutive months of positive membership and subscription growth'
                : '6-year pattern of declining retention — prior to UX-led intervention'}
            </div>
          </div>
        </div>

        {/* Supporting outcomes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {[
            { icon: 'autorenew', label: 'Subscription Growth', desc: 'Adoption increased among both new and existing members', color: 'var(--teal-500)', bg: 'var(--teal-50)' },
            { icon: 'hub', label: 'Referral Activity', desc: 'Ambassador sharing activity increased through redesigned tools', color: 'var(--blue-500)', bg: 'var(--blue-50)' },
            { icon: 'lock_open', label: 'Onboarding Clarity', desc: 'Measurably reduced confusion about membership tier value', color: 'var(--cyan-500)', bg: 'var(--teal-50)' },
            { icon: 'smartphone', label: 'Mobile Performance', desc: 'Drop-off rates on mobile reduced across critical flows', color: 'var(--teal-500)', bg: 'var(--teal-50)' },
          ].map((item, i) => (
            <div key={item.label} className={`reveal reveal-delay-${i}`} style={{
              background: 'var(--white)', border: '1px solid var(--border)',
              borderRadius: 12, padding: '20px',
              display: 'flex', gap: 14,
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span className="material-symbols-rounded" style={{ fontSize: 20, color: item.color }}>{item.icon}</span>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
