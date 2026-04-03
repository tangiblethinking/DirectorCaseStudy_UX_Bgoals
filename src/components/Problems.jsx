import { useState } from 'react'
import Tooltip from './Tooltip'
import Drawer from './Drawer'

const UX_LAWS = {
  hick: { name: "Hick's Law", def: "Time to make a decision increases with the number and complexity of choices. More options → more abandonment." },
  miller: { name: "Miller's Law", def: "People can hold approximately 7 (±2) items in working memory. Cognitive overload leads to errors and drop-off." },
  gestalt: { name: "Gestalt Grouping", def: "Users perceive elements that are close together or visually similar as related. Poor grouping creates confusion." },
  jakob: { name: "Jakob's Law", def: "Users spend most of their time on other sites. They expect your site to work the same as ones they already know." },
}

const PROBLEMS = [
  {
    num: '01',
    icon: 'share',
    color: 'var(--teal-500)',
    bg: 'var(--teal-50)',
    borderColor: 'var(--teal-200)',
    label: 'Friction-Heavy Product Sharing',
    summary: 'Ambassadors couldn\'t reliably share products — the core growth mechanism.',
    details: [
      'Referral attribution was misunderstood — users didn\'t know if links were working',
      'No confirmation messaging after sharing actions',
      'Shareable cart modification was confusing and error-prone',
    ],
    impact: 'Directly throttled the ambassador-driven growth loop — the company\'s primary acquisition engine.',
    laws: [],
    drawerContent: 'Product sharing is how ambassadors grow their business and how Plexus acquires new members. Every point of friction in the sharing flow is a lost referral. Usability testing showed ambassadors frequently abandoning or re-doing share attempts, unsure if their actions had worked.',
  },
  {
    num: '02',
    icon: 'search',
    color: 'var(--blue-500)',
    bg: 'var(--blue-50)',
    borderColor: 'var(--blue-200)',
    label: 'Inefficient Product Discovery',
    summary: 'Users relied on Google to find Plexus products — not the Plexus website.',
    details: [
      'Information architecture didn\'t match user mental models',
      'Inconsistent product categorization',
      'Internal search returned poor results',
    ],
    impact: 'Product pages were reached primarily via external search, bypassing ambassador referral attribution.',
    laws: ['jakob', 'gestalt'],
    drawerContent: 'Analytics confirmed that many product page visits originated from Google, not from internal navigation. This meant ambassador referral links were being bypassed and the platform was not capturing the value of its own discovery surface.',
  },
  {
    num: '03',
    icon: 'help_outline',
    color: 'var(--cyan-500)',
    bg: 'var(--teal-50)',
    borderColor: 'var(--teal-200)',
    label: 'Poorly Communicated Membership Value',
    summary: 'Users couldn\'t understand the difference between VIP and Ambassador tiers.',
    details: [
      'VIP vs Ambassador distinction was unclear at point of signup',
      'Subscription benefits were buried in fine print',
      'Path to Ambassador status was invisible',
    ],
    impact: 'High first-cycle churn — members who didn\'t understand the value proposition cancelled early.',
    laws: ['hick', 'jakob'],
    drawerContent: 'Interview research revealed widespread confusion about membership tiers. Many VIP members didn\'t know they could become ambassadors. Many ambassadors didn\'t understand how their commission structure worked. This confusion was a direct driver of first-cycle cancellations.',
  },
  {
    num: '04',
    icon: 'smartphone',
    color: 'var(--teal-500)',
    bg: 'var(--teal-50)',
    borderColor: 'var(--teal-200)',
    label: 'Under-Optimized Mobile Experience',
    summary: 'Mobile was the dominant platform — but critical flows were designed for desktop.',
    details: [
      'The majority of platform sessions were on mobile devices',
      'Key flows — checkout, sharing, onboarding — were desktop-first in design',
      'Touch targets and navigation patterns were not optimized for thumbs',
    ],
    impact: 'Disproportionate abandonment on mobile, the primary access device for the ambassador segment.',
    laws: ['jakob'],
    drawerContent: 'Heatmap and session data confirmed that mobile traffic dominated — yet several of the highest-stakes flows showed significantly higher drop-off rates on mobile than desktop. The platform had been built desktop-first and never adequately adapted.',
  },
  {
    num: '05',
    icon: 'psychology',
    color: 'var(--blue-500)',
    bg: 'var(--blue-50)',
    borderColor: 'var(--blue-200)',
    label: 'Excessive Cognitive Load',
    summary: 'Navigation, cart configuration, and onboarding violated fundamental usability principles.',
    details: [
      'Navigation structures presented too many simultaneous choices',
      'Cart configuration required excessive decision-making',
      'Membership onboarding had unnecessary complexity at each step',
    ],
    impact: 'Abandonment increased at every stage of the membership lifecycle due to cumulative cognitive friction.',
    laws: ['hick', 'miller', 'gestalt', 'jakob'],
    drawerContent: 'UX heuristic analysis across all primary flows identified violations of Hick\'s Law (choice overload), Miller\'s Law (memory limits exceeded), Gestalt principles (poor visual grouping), and Jakob\'s Law (unexpected interaction patterns). These compounded — users who managed to push through one confusing area were more likely to abandon the next.',
  },
]

export default function Problems() {
  const [drawer, setDrawer] = useState(null)

  return (
    <section id="problems" className="section">
      <div className="container">
        <div className="reveal" style={{ marginBottom: 56 }}>
          <div className="section-label">Insight Synthesis</div>
          <h2 className="section-title">Five systemic friction points</h2>
          <p className="section-sub">
            When quantitative and qualitative data were combined, a clear pattern emerged.
            The company's primary growth mechanism was being obstructed by UX friction at every stage.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {PROBLEMS.map((p, i) => (
            <div
              key={p.num}
              className={`reveal reveal-delay-${Math.min(i, 4)}`}
            >
              <button
                onClick={() => setDrawer(p)}
                style={{
                  width: '100%', textAlign: 'left',
                  background: 'var(--white)',
                  border: `1px solid var(--border)`,
                  borderLeft: `4px solid ${p.color}`,
                  borderRadius: 12,
                  padding: '20px 24px',
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: '0 20px',
                  alignItems: 'center',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = p.bg
                  e.currentTarget.style.borderColor = p.borderColor
                  e.currentTarget.style.borderLeftColor = p.color
                  e.currentTarget.style.transform = 'translateX(4px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--white)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.borderLeftColor = p.color
                  e.currentTarget.style.transform = 'translateX(0)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: 28, color: 'var(--border-strong)', lineHeight: 1 }}>{p.num}</span>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, background: p.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <span className="material-symbols-rounded" style={{ fontSize: 20, color: p.color }}>{p.icon}</span>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{p.label}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{p.summary}</div>
                  {p.laws.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                      {p.laws.map(law => (
                        <span key={law} className="chip chip-teal" style={{ fontSize: 11 }} onClick={e => e.stopPropagation()}>
                          <Tooltip content={`${UX_LAWS[law].name}: ${UX_LAWS[law].def}`}>
                            {UX_LAWS[law].name}
                          </Tooltip>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <span className="material-symbols-rounded" style={{ fontSize: 20, color: 'var(--text-tertiary)', flexShrink: 0 }}>open_in_new</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <Drawer open={!!drawer} onClose={() => setDrawer(null)} title={drawer?.label}>
        {drawer && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: drawer.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-rounded" style={{ fontSize: 24, color: drawer.color }}>{drawer.icon}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.5 }}>Finding {drawer.num}</div>
            </div>

            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24 }}>
              {drawer.drawerContent}
            </p>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 12 }}>
                Key Observations
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {drawer.details.map((d) => (
                  <div key={d} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    <span className="material-symbols-rounded" style={{ fontSize: 16, color: drawer.color, flexShrink: 0, marginTop: 2 }}>check_circle</span>
                    {d}
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              padding: '14px 16px',
              background: 'rgba(232,0,61,0.05)',
              border: '1px solid rgba(232,0,61,0.15)',
              borderRadius: 10,
              fontSize: 13, color: '#7a1828', lineHeight: 1.6
            }}>
              <strong style={{ display: 'block', marginBottom: 4 }}>Business Impact</strong>
              {drawer.impact}
            </div>

            {drawer.laws.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 12 }}>
                  UX Principles Violated
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {drawer.laws.map(law => (
                    <div key={law} style={{ padding: '12px 14px', background: 'var(--teal-50)', borderRadius: 8, border: '1px solid var(--teal-100)' }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--teal-700)', marginBottom: 4 }}>{UX_LAWS[law].name}</div>
                      <div style={{ fontSize: 12, color: 'var(--teal-600)', lineHeight: 1.6 }}>{UX_LAWS[law].def}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </section>
  )
}
