import { useState } from 'react'
import { useSettings } from '../context/Settings'
import { cards } from '../data/templates'

const tabs = [['all', 'Everything'], ['ux', 'UX'], ['research', 'Research'], ['code', 'Code']]

export default function ProjectGrid() {
  const { tr } = useSettings()
  const [f, setF] = useState('all')
  return (
    <>
      <div className="tabs">
        {tabs.map(([k, l]) => (
          <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{tr(l)}</button>
        ))}
      </div>
      <div className="grid" id="projects">
        {cards.map((p) => (
          <a key={p.slug} className={'card' + (p.featured ? ' big' : '')} data-k={p.kind} href={'#' + p.slug}
             style={{ display: f === 'all' || p.kind === f ? undefined : 'none' }}>
            <small>{p.date} · {p.stack}</small>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </a>
        ))}
      </div>
    </>
  )
}
