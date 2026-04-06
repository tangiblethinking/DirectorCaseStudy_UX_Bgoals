import { useState } from 'react'
import Drawer from './Drawer'

const QUANT_SOURCES = [
  { icon: 'analytics', label: 'Google Analytics', detail: 'Traffic flows, mobile vs desktop split, bounce rates by page' },
  { icon: 'speed', label: 'Mixpanel', detail: 'Event-level behavioral data, feature adoption, session paths' },
  { icon: 'bar_chart', label: 'BI Reporting', detail: 'Revenue, membership tier counts, subscription cohort analysis' },
  { icon: 'thermostat', label: 'Behavioral Heatmaps', detail: 'Click density, scroll depth, rage clicks across key flows' },
  { icon: 'filter_alt', label: 'Funnel Analytics', detail: 'Drop-off rates through signup, cart, and checkout flows' },
]

const QUAL_METHODS = [
  { icon: 'person_search', label: 'Usability Testing', detail: 'Moderated sessions with VIP members and ambassadors on core tasks' },
  { icon: 'mic', label: 'User Interviews', detail: 'In-depth conversations about goals, frustrations, and mental models' },
  { icon: 'task_alt', label: 'Task-Completion Studies', detail: 'Benchmark testing of critical flows: signup, sharing, checkout' },
  { icon: 'route', label: 'Journey Mapping', detail: 'End-to-end experience maps across all four primary personas' },
]

const PERSONAS = [
  { label: 'VIP Subscribers', icon: 'stars', desc: 'Subscription-first customers focused on product value' },
  { label: 'Ambassadors', icon: 'hub', desc: 'Entrepreneur members building referral networks' },
  { label: 'Event Joiners', icon: 'event', desc: 'New members recruited through in-person events' },
  { label: 'Organic Digital', icon: 'search', desc: 'Self-discovered customers via web search' },
]

// Funnel data
const FUNNEL_STEPS = [
  { label: 'Platform Visitors', value: 100, pct: 100 },
  { label: 'Product Discovery', value: 71, pct: 71, drop: '29% dropped — poor search & navigation' },
  { label: 'Membership Signup', value: 44, pct: 44, drop: '27% dropped — confusing tier structure' },
  { label: 'Cart Completion', value: 28, pct: 28, drop: '16% dropped — checkout friction' },
  { label: 'Referral Activity', value: 11, pct: 11, drop: '17% dropped — sharing tools unusable' },
]

export default function Research() {
  const [drawer, setDrawer] = useState(null)
  const [hoveredFunnel, setHoveredFunnel] = useState(null)

  return (
    <section id="research" className="section" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: 56 }}>
          <div className="section-label">Research & Evidence</div>
          <h2 className="section-title">Evidence before solutions</h2>
          <p className="section-sub">
            A large-scale mixed-methods program combining behavioral analytics with direct user insight.
            Over <strong>20,000 users</strong> contributed data across four primary personas.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, marginBottom: 64 }}>
          {/* Quantitative */}
          <div className="reveal">
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
              paddingBottom: 16, borderBottom: '1px solid var(--border)',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, background: 'var(--teal-50)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: 18, color: 'var(--teal-500)' }}>query_stats</span>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Quantitative</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>5 data sources</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {QUANT_SOURCES.map((s) => (
                <button
                  key={s.label}
                  onClick={() => setDrawer(s)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 12px', borderRadius: 8,
                    background: 'var(--white)', border: '1px solid var(--border)',
                    cursor: 'pointer', textAlign: 'left',
                    transition: 'border-color 0.2s, transform 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--teal-300)'; e.currentTarget.style.transform = 'translateX(3px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateX(0)' }}
                >
                  <span className="material-symbols-rounded" style={{ fontSize: 18, color: 'var(--teal-500)', flexShrink: 0 }}>{s.icon}</span>
                  <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{s.label}</span>
                  <span className="material-symbols-rounded" style={{ fontSize: 14, color: 'var(--text-tertiary)', marginLeft: 'auto' }}>info</span>
                </button>
              ))}
            </div>
          </div>

          {/* Qualitative */}
          <div className="reveal reveal-delay-1">
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
              paddingBottom: 16, borderBottom: '1px solid var(--border)',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, background: 'var(--blue-50)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: 18, color: 'var(--blue-500)' }}>forum</span>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Qualitative</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>4 research methods</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {QUAL_METHODS.map((s) => (
                <button
                  key={s.label}
                  onClick={() => setDrawer(s)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 12px', borderRadius: 8,
                    background: 'var(--white)', border: '1px solid var(--border)',
                    cursor: 'pointer', textAlign: 'left',
                    transition: 'border-color 0.2s, transform 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--blue-300)'; e.currentTarget.style.transform = 'translateX(3px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateX(0)' }}
                >
                  <span className="material-symbols-rounded" style={{ fontSize: 18, color: 'var(--blue-500)', flexShrink: 0 }}>{s.icon}</span>
                  <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{s.label}</span>
                  <span className="material-symbols-rounded" style={{ fontSize: 14, color: 'var(--text-tertiary)', marginLeft: 'auto' }}>info</span>
                </button>
              ))}
            </div>
          </div>

          {/* Personas */}
          <div className="reveal reveal-delay-2">
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
              paddingBottom: 16, borderBottom: '1px solid var(--border)',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, background: 'var(--teal-50)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: 18, color: 'var(--teal-500)' }}>badge</span>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Primary Personas</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>4 user archetypes</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {PERSONAS.map((p) => (
                <div key={p.label} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 12px', borderRadius: 8,
                  background: 'var(--white)', border: '1px solid var(--border)',
                }}>
                  <span className="material-symbols-rounded" style={{ fontSize: 18, color: 'var(--teal-500)', flexShrink: 0 }}>{p.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{p.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Funnel Visualization */}
        <div className="reveal" style={{ marginTop: 16 }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 6 }}>
              Research Finding — Membership Funnel
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
              Hover each stage to see the drop-off insight. The funnel reveals where friction was highest.
            </p>
          </div>

          <div style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 16, padding: 'clamp(20px, 4vw, 40px)',
            overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {FUNNEL_STEPS.map((step, i) => (
                <div
                  key={step.label}
                  onMouseEnter={() => setHoveredFunnel(i)}
                  onMouseLeave={() => setHoveredFunnel(null)}
                  style={{ cursor: step.drop ? 'pointer' : 'default' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', width: 24, textAlign: 'right', flexShrink: 0 }}>
                      {i + 1}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: hoveredFunnel === i ? 600 : 400, color: 'var(--text-primary)', flex: 1, transition: 'font-weight 0.2s' }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? 'var(--teal-600)' : i === 4 ? '#c0392b' : 'var(--text-secondary)', minWidth: 36, textAlign: 'right' }}>
                      {step.pct}%
                    </div>
                  </div>
                  <div style={{ paddingLeft: 36 }}>
                    <div style={{
                      height: 28, borderRadius: 4, overflow: 'hidden',
                      background: 'var(--surface)', position: 'relative',
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${step.pct}%`,
                        background: i === 0
                          ? 'linear-gradient(90deg, var(--teal-400), var(--teal-300))'
                          : i === 4
                            ? 'linear-gradient(90deg, #e74c3c, #c0392b)'
                            : `linear-gradient(90deg, var(--teal-${500 - i * 30 < 200 ? 200 : 500 - i * 30}), var(--blue-400))`,
                        transition: 'width 0.8s var(--ease-out)',
                        opacity: hoveredFunnel === i ? 1 : 0.75,
                        borderRadius: 4,
                      }} />
                      {hoveredFunnel === i && step.drop && (
                        <div style={{
                          position: 'absolute', inset: 0,
                          display: 'flex', alignItems: 'center',
                          paddingLeft: `calc(${step.pct}% + 8px)`,
                          fontSize: 11, fontWeight: 500,
                          color: '#c0392b',
                          whiteSpace: 'nowrap',
                          animation: 'fadeIn 0.2s ease',
                        }}>
                          ↓ {step.drop}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, paddingLeft: 36, fontSize: 12, color: 'var(--text-tertiary)' }}>
              Illustrative model based on qualitative + quantitative research synthesis. Hover bars to reveal insights.
            </div>
          </div>
        </div>
      </div>

      <Drawer open={!!drawer} onClose={() => setDrawer(null)} title={drawer?.label}>
        {drawer && (
          <div>
            <div style={{
              padding: '16px', borderRadius: 10, background: 'var(--teal-50)',
              border: '1px solid var(--teal-100)', marginBottom: 20
            }}>
              <span className="material-symbols-rounded" style={{ fontSize: 28, color: 'var(--teal-500)', display: 'block', marginBottom: 8 }}>{drawer.icon}</span>
              <p style={{ fontSize: 14, color: 'var(--teal-700)', lineHeight: 1.7 }}>{drawer.detail}</p>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              This data source contributed to the behavioral evidence base used to identify systemic UX friction points
              and build the product strategy roadmap.
            </p>
          </div>
        )}
      </Drawer>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </section>
  )
}
