import { useEffect } from 'react'

// Cursor aura (small + indigo when slow, big + pink when fast), hero letters
// that push away from the pointer, and parallax via --mx / --my CSS variables.
export default function useCursorFx(fx) {
  useEffect(() => {
    const R = document.documentElement
    const letters = () => [...document.querySelectorAll('.hero h1 .ch')]
    const reset = () => {
      R.style.setProperty('--mx', 0); R.style.setProperty('--my', 0)
      letters().forEach((c) => { c.style.transform = ''; c.style.color = '' })
    }
    if (!fx) { reset(); return }

    const au = document.createElement('div')
    au.className = 'aura'
    document.body.appendChild(au)
    const home = document.getElementById('home')
    let tx = 0, ty = 0, ax = 0, ay = 0, lx = 0, ly = 0, mood = 0, moved = false, lastH = 0, raf, list = []

    const meas = () => {
      list = letters()
      list.forEach((c) => {
        c.style.transform = ''
        const r = c.getBoundingClientRect()
        c._x = r.left + r.width / 2 + scrollX
        c._y = r.top + r.height / 2 + scrollY
      })
    }
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      moved = true; tx = e.clientX; ty = e.clientY
      R.style.setProperty('--mx', ((tx / innerWidth) * 2 - 1).toFixed(3))
      R.style.setProperty('--my', ((ty / innerHeight) * 2 - 1).toFixed(3))
    }
    const onResize = () => { lastH = 0 }

    const tick = () => {
      if (moved) {
        const sp = Math.hypot(tx - lx, ty - ly); lx = tx; ly = ty
        mood += (Math.min(sp / 40, 1) - mood) * 0.06
        ax += (tx - ax) * 0.12; ay += (ty - ay) * 0.12
        const s = 140 + mood * 300, h = 250 + mood * 95, l = 42 + mood * 28
        au.style.cssText = `opacity:.9;width:${s}px;height:${s}px;transform:translate(${ax - s / 2}px,${ay - s / 2}px);background:radial-gradient(circle,hsla(${h},95%,${l}%,.4),transparent 68%)`
        if (home && home.classList.contains('on') && scrollY < 900) {
          const hh = home.offsetHeight
          if (hh !== lastH) { meas(); lastH = hh }
          list.forEach((c) => {
            const dx = tx + scrollX - c._x, dy = ty + scrollY - c._y
            const f = Math.max(0, 1 - Math.hypot(dx, dy) / 150)
            c.style.transform = f > 0 ? `translate(${-dx * 0.14 * f}px,${-dy * 0.14 * f}px) rotate(${(dx > 0 ? -1 : 1) * f * 14}deg) scale(${1 + 0.32 * f})` : ''
            c.style.color = f > 0.15 ? `hsl(${h},85%,${l + 8}%)` : ''
          })
        }
      }
      raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', onMove)
    addEventListener('resize', onResize)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      removeEventListener('resize', onResize)
      au.remove(); reset()
    }
  }, [fx])
}
