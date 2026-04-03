import { useState, useRef, useCallback } from 'react'

export default function Tooltip({ children, content }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const boxRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const boxW = 240
    const vw = window.innerWidth
    let x = e.clientX + 14
    let y = e.clientY - 8
    if (x + boxW > vw - 12) x = e.clientX - boxW - 14
    if (y + 120 > window.innerHeight) y = e.clientY - 120
    setPos({ x, y })
  }, [])

  return (
    <>
      <span
        className="tooltip-trigger"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onMouseMove={handleMouseMove}
      >
        {children}
      </span>
      <div
        ref={boxRef}
        className={`tooltip-box${visible ? ' visible' : ''}`}
        style={{ left: pos.x, top: pos.y }}
      >
        {content}
      </div>
    </>
  )
}
