import { useSettings } from '../context/Settings'

export default function Controls() {
  const { theme, setTheme, lang, setLang, fx, setFx } = useSettings()
  return (
    <div className="ctl" role="group" aria-label="Display settings">
      <button aria-label="Toggle motion effects" aria-pressed={fx} onClick={() => setFx(!fx)}>✦</button>
      <button aria-label="Switch light or dark mode" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? '☀' : '☾'}
      </button>
      {[['en', 'EN'], ['es', 'ES']].map(([k, l]) => (
        <button key={k} aria-pressed={lang === k} onClick={() => setLang(k)}>{l}</button>
      ))}
    </div>
  )
}

// ['ko', '한']