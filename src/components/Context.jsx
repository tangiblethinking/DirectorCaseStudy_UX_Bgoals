import { useState } from 'react'
import Tooltip from './Tooltip'
import Drawer from './Drawer'

const REVENUE_PILLARS = [
  {
    icon: 'shopping_bag',
    label: 'Product Purchases',
    color: 'var(--teal-500)',
    bg: 'var(--teal-50)',
    tooltip: 'Direct e-commerce sales of health & wellness supplements through the public marketing site and member portal.',
    drawerTitle: 'Product Purchase Engine',
    drawerContent: 'Members and ambassadors purchase supplements directly through the platform. Product discovery and cart completion were two of the highest-friction areas identified in research — directly impacting this revenue stream.',
  },
  {
    icon: 'autorenew',
    label: 'Recurring Subscriptions',
    color: 'var(--blue-500)',
    bg: 'var(--blue-50)',
    tooltip: 'VIP membership subscription model — recurring shipments at discounted pricing. Retention in this tier directly drives predictable revenue.',
    drawerTitle: 'VIP Subscription Model',
    drawerContent: 'VIP Members receive automatic recurring shipments at a discounted rate. This tier had the highest impact on revenue predictability. Churn in the first membership cycle was a primary driver of the overall revenue decline — our research identified onboarding confusion as the root cause.',
  },
  {
    icon: 'hub',
    label: 'Ambassador Networks',
    color: 'var(--cyan-500)',
    bg: 'var(--teal-50)',
    tooltip: 'Ambassadors earn commissions by sharing products and recruiting members. Network growth is the primary growth multiplier for the business.',
    drawerTitle: 'Ambassador Growth Network',
    drawerContent: 'Ambassadors build personal sales networks by sharing products and recruiting new members. Their commissions are tied to product purchases and network depth. The Virtual Office dashboard and product sharing tools are the two most critical UX surfaces for this user group.',
  },
]

const PLATFORMS = [
  { icon: 'language', label: 'Marketing Website', desc: 'Public acquisition & product discovery' },
  { icon: 'storefront', label: 'E-Commerce Platform', desc: 'Cart, checkout, subscription management' },
  { icon: 'dashboard', label: 'Virtual Office', desc: 'Ambassador business management dashboard' },
]

export default function Context() {
  const [drawer, setDrawer] = useState(null)

  return (
    <section id="context" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'start' }}>

          {/* Left: copy */}
          <div>
            <div className="reveal">
              <div className="section-label">Business Context</div>
              <h2 className="section-title">A three-pillar revenue model</h2>
              <p className="section-sub">
                Plexus operates at the intersection of{' '}
                <Tooltip content="Direct-to-consumer health supplements sold online and through members.">
                  direct-to-consumer e-commerce
                </Tooltip>
                {' '}and a{' '}
                <Tooltip content="Network-driven model where ambassadors grow their own sales teams and earn commissions.">
                  network-driven entrepreneurial platform
                </Tooltip>
                . Each revenue stream is interdependent — weakness in one cascades across all three.
              </p>
            </div>

            {/* Platforms */}
            <div className="reveal reveal-delay-2" style={{ marginTop: 40 }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 16 }}>
                Digital Touchpoints
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {PLATFORMS.map((p) => (
                  <div key={p.label} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 16px',
                    background: 'var(--off-white)',
                    borderRadius: 10,
                    border: '1px solid var(--border)',
                  }}>
                    <span className="material-symbols-rounded" style={{ fontSize: 20, color: 'var(--teal-500)', flexShrink: 0 }}>{p.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{p.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Revenue pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {REVENUE_PILLARS.map((pillar, i) => (
              <div
                key={pillar.label}
                className={`reveal reveal-delay-${i + 1}`}
              >
                <button
                  onClick={() => setDrawer(pillar)}
                  style={{
                    width: '100%', textAlign: 'left',
                    background: 'var(--white)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: '20px 20px',
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                    display: 'flex', alignItems: 'center', gap: 16,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = pillar.color
                    e.currentTarget.style.boxShadow = `0 4px 20px ${pillar.bg}`
                    e.currentTarget.style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 10,
                    background: pillar.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <span className="material-symbols-rounded" style={{ fontSize: 22, color: pillar.color }}>{pillar.icon}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{pillar.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{pillar.tooltip.substring(0, 64)}…</div>
                  </div>
                  <span className="material-symbols-rounded" style={{ fontSize: 18, color: 'var(--text-tertiary)' }}>chevron_right</span>
                </button>
              </div>
            ))}

            {/* Interdependence note */}
            <div className="reveal reveal-delay-4" style={{
              padding: '14px 16px',
              background: 'linear-gradient(135deg, var(--teal-50), var(--blue-50))',
              borderRadius: 10,
              border: '1px solid var(--teal-100)',
              fontSize: 13, color: 'var(--teal-700)', lineHeight: 1.5,
            }}>
              <span className="material-symbols-rounded" style={{ fontSize: 16, verticalAlign: 'middle', marginRight: 6 }}>info</span>
              Each stream feeds the others. Churn in subscriptions reduces ambassador earning potential, which reduces network growth, which reduces new member acquisition.
            </div>
          </div>
        </div>
      </div>

      {/* Detail drawer */}
      <Drawer open={!!drawer} onClose={() => setDrawer(null)} title={drawer?.drawerTitle}>
        {drawer && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 12, background: drawer.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: 26, color: drawer.color }}>{drawer.icon}</span>
              </div>
              <span className="chip chip-teal">{drawer.label}</span>
            </div>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 20 }}>
              {drawer.drawerContent}
            </p>
            <div style={{
              padding: '16px',
              background: 'var(--surface)',
              borderRadius: 10,
              fontSize: 13, color: 'var(--text-secondary)'
            }}>
              <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>UX Impact</strong>
              The digital experience of this revenue stream was a primary focus of the research-driven product strategy.
            </div>
          </div>
        )}
      </Drawer>
    </section>
  )
}
