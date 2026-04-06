const ROADMAP_ITEMS = [
  { icon: 'palette', label: 'Full UI Modernization', desc: 'Complete visual system update across all digital platforms', phase: 'Phase 2' },
  { icon: 'trending_up', label: 'Advanced Social Selling', desc: 'Ambassador tools for social media sharing and attribution', phase: 'Phase 2' },
  { icon: 'share', label: 'Enhanced Referral Tools', desc: 'Expanded product sharing with deep-link attribution', phase: 'Phase 2' },
  { icon: 'shopping_cart_checkout', label: 'One-Click Checkout', desc: 'Reduce cart abandonment with streamlined purchase flow', phase: 'Phase 2' },
  { icon: 'key', label: 'Simplified Authentication & SSO', desc: 'Reduce login friction across all member touchpoints', phase: 'Phase 2' },
  { icon: 'smartphone', label: 'Deep Mobile Optimization', desc: 'Native-quality experience across all ambassador workflows', phase: 'Phase 2' },
]

const NORTH_STARS = [
  { icon: 'person_add', label: 'Join Effortlessly' },
  { icon: 'shopping_bag', label: 'Purchase Seamlessly' },
  { icon: 'business_center', label: 'Build a Business' },
]

export default function Roadmap() {
  return (
    <section id="roadmap" className="section" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: 56 }}>
          <div className="section-label">Strategic Roadmap</div>
          <h2 className="section-title">Phase 2: Full ecosystem modernization</h2>
          <p className="section-sub">
            With the highest-impact friction points addressed, the next phase focuses on modernizing
            the full digital ecosystem and making it effortless to be a Plexus member or ambassador.
          </p>
        </div>

        {/* North star objectives */}
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 16 }}>
            Long-Term Objective
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {NORTH_STARS.map((ns, i) => (
              <div key={ns.label} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '14px 20px',
                background: 'var(--white)', border: '1px solid var(--border)',
                borderRadius: 100,
                fontSize: 14, fontWeight: 500, color: 'var(--text-primary)',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: `linear-gradient(135deg, var(--teal-${400 + i * 100 > 600 ? 600 : 400 + i * 100}), var(--blue-400))`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <span className="material-symbols-rounded" style={{ fontSize: 16, color: 'white' }}>{ns.icon}</span>
                </div>
                {ns.label}
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {ROADMAP_ITEMS.map((item, i) => (
            <div
              key={item.label}
              className={`reveal reveal-delay-${Math.min(i, 4)}`}
              style={{
                background: 'var(--white)', border: '1px solid var(--border)',
                borderRadius: 12, padding: '20px 20px',
                display: 'flex', alignItems: 'flex-start', gap: 14,
                transition: 'all 0.25s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--teal-200)'
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(14,148,130,0.08)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 10, background: 'var(--teal-50)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: 20, color: 'var(--teal-500)' }}>{item.icon}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{item.label}</div>
                  <span className="chip chip-teal" style={{ fontSize: 10, flexShrink: 0 }}>{item.phase}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

              </div>
    </section>
  )
}
