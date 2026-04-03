import { useEffect } from 'react'

export default function Drawer({ open, onClose, title, children }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    if (open) document.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])

  return (
    <>
      <div className={`drawer-overlay${open ? ' open' : ''}`} onClick={onClose} />
      <aside className={`drawer${open ? ' open' : ''}`} role="dialog" aria-modal="true">
        <button className="drawer-close" onClick={onClose} aria-label="Close">
          <span className="material-symbols-rounded" style={{ fontSize: 20 }}>close</span>
        </button>
        {title && (
          <h3 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 22,
            color: 'var(--text-primary)',
            marginBottom: 8,
            marginTop: 8,
            paddingRight: 40,
            lineHeight: 1.3
          }}>
            {title}
          </h3>
        )}
        <div style={{ marginTop: 24 }}>{children}</div>
      </aside>
    </>
  )
}
