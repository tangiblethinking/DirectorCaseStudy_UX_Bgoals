import { useCounter } from '../hooks'

function MetricCard({ value, unit, prefix, label, sub, icon, delay }) {
  const { count, ref } = useCounter(value, 2000)

  return (
    <div
      ref={ref}
      className="reveal card"
      style={{ transitionDelay: `${delay}ms`, textAlign: 'center', padding: '32px 24px' }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        background: 'var(--teal-50)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 16px',
      }}>
        <span className="material-symbols-rounded" style={{ fontSize: 24, color: 'var(--teal-500)' }}>{icon}</span>
      </div>
      <div style={{ fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1, marginBottom: 4 }}>
        {prefix && <span style={{ fontSize: '0.55em', fontWeight: 400, color: 'var(--text-secondary)' }}>{prefix}</span>}
        {count}
        {unit && <span style={{ fontSize: '0.55em', fontWeight: 400, color: 'var(--teal-500)' }}>{unit}</span>}
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{sub}</div>
    </div>
  )
}

export default function Impact() {
  return (
    <section id="impact" className="section" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div className="section-label">Executive Impact</div>
          <h2 className="section-title">Results that reversed six years of decline</h2>
          <p className="section-sub">
            Within the first phase of implementation, four key indicators shifted direction —
            stabilizing the business model and establishing momentum for sustained growth.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20,
        }}>
          <MetricCard
            value={4} unit="×" label="Lifecycle Increase"
            sub="Average member: 30 → 120 days"
            icon="timeline" delay={0}
          />
          <MetricCard
            value={8} unit=" mo" label="Consecutive Growth"
            sub="Month-over-month retention gains"
            icon="show_chart" delay={100}
          />
          <MetricCard
            value={20000} label="Research Participants"
            sub="Users contributing behavioral data"
            icon="groups" delay={200}
          />
          <MetricCard
            value={45} prefix="$" unit="M" label="Revenue Recovered"
            sub="From $300M trough toward $600M"
            icon="trending_up" delay={300}
          />
        </div>

        {/* Before/After banner */}
        <div className="reveal" style={{
          marginTop: 40,
          background: 'var(--white)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '28px 32px',
          display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center',
        }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 8 }}>Before</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 32, fontWeight: 300, color: '#c0392b' }}>$300M</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4 }}>Revenue floor after<br />6 years of decline</div>
            </div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 20px',
            background: 'var(--teal-50)',
            borderRadius: 100,
            color: 'var(--teal-700)',
            fontSize: 13, fontWeight: 600,
          }}>
            <span className="material-symbols-rounded" style={{ fontSize: 18 }}>arrow_forward</span>
            Product Focused/UX-Led Intervention
          </div>
          <div style={{ flex: 1, minWidth: 200, textAlign: 'right' }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 8 }}>After Phase 1</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12 }}>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4, textAlign: 'right' }}>8 months of<br />continuous growth</div>
              <div style={{ fontSize: 32, fontWeight: 300, color: 'var(--teal-500)' }}>↑</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
