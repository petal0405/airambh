import { useState } from 'react'

export default function Accordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <div className="accordion">
      {items.map((it, i) => (
        <div className={`acc-item ${openIdx === i ? 'open' : ''}`} key={it.q}>
          <button className="acc-q" aria-expanded={openIdx === i} onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
            {it.q}
            <span>{openIdx === i ? '−' : '+'}</span>
          </button>
          {openIdx === i && <div className="acc-a">{it.a}</div>}
        </div>
      ))}
    </div>
  )
}
