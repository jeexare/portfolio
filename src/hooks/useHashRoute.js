import { useEffect, useState } from 'react'

// Tiny hash router: #study-room, #some-project, #about ...
// Swap for react-router later if you want real URLs.
export default function useHashRoute() {
  const [route, setRoute] = useState(() => location.hash.slice(1))
  useEffect(() => {
    const onHash = () => setRoute(location.hash.slice(1))
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      e.preventDefault()
      if (a.dataset.none !== undefined) return // placeholder links
      const h = a.getAttribute('href').slice(1)
      setRoute(h)
      try { location.hash = h } catch { /* some hosts block this */ }
    }
    addEventListener('hashchange', onHash)
    document.addEventListener('click', onClick)
    return () => { removeEventListener('hashchange', onHash); document.removeEventListener('click', onClick) }
  }, [])
  return route
}
