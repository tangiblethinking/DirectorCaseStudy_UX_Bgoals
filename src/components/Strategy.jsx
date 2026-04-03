import { useState } from 'react'
import Drawer from './Drawer'

const PRIORITIES = [
  {
    num: '1',
    icon: 'person_add',
    color: 'var(--teal-500)',
    bg: 'var(--teal-50)',
    label: 'Simplify Membership Acquisition',
    summary: 'Clarify tiers. Streamline onboarding. Reduce first-cycle churn.',
    improvements: [
      { icon: 'layers', text: 'Redesigned tier-selection flow with clear value comparison' },
      { icon: 'bolt', text: 'Reduced onboarding steps by eliminating unnecessary decision points' },
      { icon: 'star', text: 'Made Ambassador upgrade path visible from day one' },
    ],
    drawerTitle: 'Membership Acquisition Strategy',
    drawerContent: 'The redesigned onboarding flow addressed the most critical first-cycle churn driver: confusion about membership value. By making tier benefits explicit and the progression to Ambassador status visible, members were far more likely to stay through their first subscription cycle.',
  },
  {
    num: '2',
    icon: 'share',
    color: 'var(--blue-500)',
    bg: 'var(--blue-50)',
    label: 'Enable Frictionless Product Sharing',
    summary: 'Make it dramatically easier to share products and referral links.',
    improvements: [
      { icon: 'link', text: 'Simplified referral link generation — one tap, always works' },
      { icon: 'shopping_cart', text: 'Shareable product carts with clear attribution confirmation' },
      { icon: 'notifications_active', text: 'Real-time confirmation messaging for all share actions' },
    ],
    drawerTitle: 'Product Sharing Strategy',
    drawerContent: 'The redesigned sharing system directly enabled the member-driven growth loop. Every improvement was measured against a single criterion: does it make it faster and more reliable for an ambassador to share a product with a prospect? Referral activity increased directly as friction decreased.',
  },
  {
    num: '3',
    icon: 'dashboard',
    color: 'var(--cyan-500)',
    bg: 'var(--teal-50)',
    label: 'Strengthen Entrepreneur Visibility',
    summary: 'Give ambassadors the data and tools to actively grow their business.',
    improvements: [
      { icon: 'bar_chart', text: 'Sales volume and commission dashboards rebuilt for clarity' },
      { icon: 'emoji_events', text: 'Rank advancement progress made visible and motivating' },
      { icon: 'account_tree', text: 'Network genealogy visualized for strategic growth decisions' },
    ],
    drawerTitle: 'Ambassador Dashboard Strategy',
    drawerContent: 'Ambassadors are entrepreneurs. They need clear, actionable data to grow their business. The Virtual Office dashboard was redesigned to surface the most important metrics — commissions, rank, referrals, network depth — in a format that encouraged action rather than confusion.',
  },
]

const CROSS_FUNCTIONAL = [
  { icon: 'code', label: 'Engineering', desc: 'Architecture & implementation' },
  { icon: 'campaign', label: 'Marketing', desc: 'Member communication & messaging' },
  { icon: 'sell', label: 'Sales', desc: 'Ambassador enablement' },
  { icon: 'insert_chart', label: 'Analytics', desc: 'Measurement & instrumentation' },
  { icon: 'inventory_2', label: 'Product', desc: 'Roadmap & prioritization' },
]

export default function Strategy() {
  const [drawer, setDrawer] = useState(null)

  return (
    <section id="strategy" className="section" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: 56 }}>
          <div className="section-label">Product Strategy</div>
          <h2 className="section-title">Three priorities, measurable outcomes</h2>
          <p className="section-sub">
            Research findings were translated into a UX-driven product strategy focused on
            strengthening the company's core growth engine — aligning initiatives with business
            outcomes rather than isolated feature requests.
          </p>
        </div>

        {/* Strategic pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 64 }}>
          {PRIORITIES.map((p, i) => (
            <button
              key={p.num}
              className={`reveal reveal-delay-${i}`}
              onClick={() => setDrawer(p)}
              style={{
                textAlign: 'left', cursor: 'pointer',
                background: 'var(--white)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: '28px 24px',
                transition: 'all 0.3s',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 12px 40px rgba(14,148,130,0.12)`
                e.currentTarget.style.borderColor = 'var(--teal-200)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.borderColor = 'var(--border)'
              }}
            >
              {/* Number watermark */}
              <div style={{
                position: 'absolute', top: -8, right: 16,
                fontFamily: 'var(--font-serif)',
                fontSize: 80, fontWeight: 700,
                color: 'var(--border)',
                lineHeight: 1, userSelect: 'none',
              }}>{p.num}</div>

              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12, background: p.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16
                }}>
                  <span className="material-symbols-rounded" style={{ fontSize: 24, color: p.color }}>{p.icon}</span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>{p.label}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>{p.summary}</div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {p.improvements.map((imp) => (
                    <div key={imp.text} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
                      <span className="material-symbols-rounded" style={{ fontSize: 15, color: p.color, flexShrink: 0, marginTop: 1 }}>{imp.icon}</span>
                      {imp.text}
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 20, fontSize: 12, color: 'var(--teal-600)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span className="material-symbols-rounded" style={{ fontSize: 14 }}>open_in_new</span>
                  View implementation details
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Cross-functional execution */}
        <div className="reveal" style={{
          background: 'var(--white)', border: '1px solid var(--border)',
          borderRadius: 16, padding: '32px',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'start' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 8 }}>
                Cross-Functional Execution
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--text-primary)', marginBottom: 12 }}>
                UX as a strategic partner
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 480 }}>
                As Principal Product Designer operating as a senior IC, I led research, discovery, design direction,
                and executive communication — positioning UX at the center of business decision-making.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 200 }}>
              {CROSS_FUNCTIONAL.map((t) => (
                <div key={t.label} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 12px', borderRadius: 8,
                  background: 'var(--off-white)', border: '1px solid var(--border)',
                }}>
                  <span className="material-symbols-rounded" style={{ fontSize: 16, color: 'var(--teal-500)' }}>{t.icon}</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{t.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Drawer open={!!drawer} onClose={() => setDrawer(null)} title={drawer?.drawerTitle}>
        {drawer && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: drawer.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-rounded" style={{ fontSize: 24, color: drawer.color }}>{drawer.icon}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Strategic Priority {drawer.num}</div>
            </div>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24 }}>{drawer.drawerContent}</p>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 12 }}>
              Key Experience Improvements
            </div>
            {drawer.improvements.map((imp) => (
              <div key={imp.text} style={{
                display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px',
                background: drawer.bg, borderRadius: 8, border: `1px solid var(--border)`, marginBottom: 8
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: 20, color: drawer.color, flexShrink: 0 }}>{imp.icon}</span>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{imp.text}</div>
              </div>
            ))}
          </div>
        )}
      </Drawer>
    </section>
  )
}
