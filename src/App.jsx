import { useEffect } from 'react'
import useHashRoute from './hooks/useHashRoute'
import useCursorFx from './hooks/useCursorFx'
import { useSettings } from './context/Settings'
import { templates } from './data/templates'
import Home from './components/Home'
import StudyRoom from './components/StudyRoom'
import PantryPlate from './components/PantryPlate'
import HiringStudy from './components/HiringStudy'
import SetVis from './components/SetVis'
import ProjectTemplate from './components/ProjectTemplate'
import Controls from './components/Controls'

const featured = { 'pantry-plate': PantryPlate, 'study-room': StudyRoom, 'hiring-study': HiringStudy, 'set-vis': SetVis }

export default function App() {
  const route = useHashRoute()
  const { fx } = useSettings()
  const Featured = featured[route]
  const isTpl = !Featured && !!templates[route]
  const isHome = !Featured && !isTpl
  useCursorFx(fx)

  useEffect(() => {
    const el = isHome && route && document.getElementById(route)
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0)
  }, [route, isHome])

  return (
    <>
      <a href="#" className="back" style={{ visibility: isHome ? 'hidden' : 'visible' }}>← Gaby</a>
      <Home active={isHome} />
      {Featured && <Featured />}
      {isTpl && <ProjectTemplate slug={route} />}
      <Controls />
    </>
  )
}
