import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../context/Settings'

// Mini game: click the water to drop a crumb, the duck swims over and eats it.
export default function Pond() {
  const { fxRef } = useSettings()
  const pb = useRef(null), pd = useRef(null), dropRef = useRef(null)
  const [fed, setFed] = useState(0)

  useEffect(() => {
    const box = pb.current, duck = pd.current
    const said = ['quack', 'mmm', 'more?', 'quack!', 'yum']
    let crumbs = [], n = 0, px = 60, py = 120, dir = 1, wx = 200, wy = 150, vis = false, raf
    const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting })
    io.observe(box)

    const rip = (x, y) => {
      const r = document.createElement('i'); r.className = 'rip'
      r.style.left = x + 'px'; r.style.top = y + 'px'; box.appendChild(r)
      setTimeout(() => r.remove(), 1200)
    }
    const crumb = (x, y) => {
      const c = document.createElement('i'); c.className = 'crumb'
      c.style.left = x + 'px'; c.style.top = y + 'px'; box.appendChild(c)
      crumbs.push(c); rip(x, y)
      setTimeout(() => { const i = crumbs.indexOf(c); if (i > -1) { crumbs.splice(i, 1); c.remove() } }, 9000)
    }
    const onDown = (e) => { const r = box.getBoundingClientRect(); crumb(e.clientX - r.left, e.clientY - r.top) }
    box.addEventListener('pointerdown', onDown)
    dropRef.current = () => crumb(40 + Math.random() * (box.clientWidth - 80), 40 + Math.random() * (box.clientHeight - 80))

    const swim = () => {
      if (vis) {
        const W = box.clientWidth, H = box.clientHeight, t = crumbs[0]
        if (t) { wx = parseFloat(t.style.left) - 48; wy = parseFloat(t.style.top) - 36 }
        else if (fxRef.current && Math.random() < 0.01) { wx = Math.random() * (W - 110); wy = Math.random() * (H - 80) }
        const dx = wx - px, dy = wy - py, d = Math.hypot(dx, dy), sp = t ? 3.2 : 0.9
        if (d > 1) { px += (dx / d) * Math.min(sp, d); py += (dy / d) * Math.min(sp, d); if (Math.abs(dx) > 4) dir = dx > 0 ? 1 : -1 }
        duck.style.transform = `translate(${px}px,${py}px) scaleX(${dir})`
        if (t && d < 10) {
          crumbs.shift(); t.remove(); n++; setFed(n)
          const s = document.createElement('i'); s.className = 'say'; s.textContent = said[n % said.length]
          s.style.left = px + 40 + 'px'; s.style.top = py - 6 + 'px'; box.appendChild(s)
          setTimeout(() => s.remove(), 1100)
        }
      }
      raf = requestAnimationFrame(swim)
    }
    swim()
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); box.removeEventListener('pointerdown', onDown)
      crumbs.forEach((c) => c.remove())
    }
  }, [fxRef])

  return (
<section className="sec" id="pond"><div className="w"><div className="sp" style={{alignItems: 'end', marginBottom: 34}}><h2 className="h2b">Feed the <span className="hand" style={{color: 'var(--sage)', fontSize: '1.15em'}}>duck</span></h2><p style={{maxWidth: '40ch', color: 'var(--mute)'}}>A tiny break. Click the water to drop a crumb and watch it get chased.</p></div><div className="pond" id="pondbox" ref={pb} role="img" aria-label="Duck pond game: click the water to drop a crumb"><div className="pduck" id="pduck" ref={pd}><svg viewBox="0 0 200 150" role="img" aria-label="Halftone rubber duck"><defs><pattern id="dp" width={4} height={4} patternUnits="userSpaceOnUse"><rect width={4} height={4} fill="#a9a3e8" /><circle cx={2} cy={2} r="1.1" fill="#fff4f9" opacity=".55" /></pattern></defs><g stroke="#241a3d" strokeWidth={6} strokeLinejoin="round" fill="url(#dp)"><path d="M52 98L14 78L40 122Z" /><ellipse cx={96} cy={108} rx={62} ry={38} /><circle cx={138} cy={56} r={30} /><path d="M112 66L160 70L150 108L104 100Z" /></g><g fill="url(#dp)"><path d="M52 98L14 78L40 122Z" /><ellipse cx={96} cy={108} rx={62} ry={38} /><circle cx={138} cy={56} r={30} /><path d="M112 66L160 70L150 108L104 100Z" /></g><path d="M164 52Q192 54 194 64Q184 74 162 68Z" fill="#f4dfa8" stroke="#241a3d" strokeWidth="3.5" strokeLinejoin="round" /><path d="M72 108Q96 84 128 106Q104 132 72 108Z" fill="none" stroke="#241a3d" strokeWidth="3.5" /><circle cx={146} cy={48} r="3.6" fill="#241a3d" /><path d="M24 146q18-8 36 0t36 0t36 0t36 0" fill="none" stroke="#241a3d" strokeWidth={3} opacity=".45" /></svg></div></div><div className="pinfo"><span id="fed" aria-live="polite">fed: {fed}</span><button className="pbtn" id="drop" onClick={() => dropRef.current?.()}>Drop a crumb</button></div></div></section>
  )
}
