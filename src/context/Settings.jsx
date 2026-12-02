import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { translations } from '../data/i18n'

const Ctx = createContext(null)
export const useSettings = () => useContext(Ctx)

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(() => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  const [lang, setLang] = useState('en')
  const [fx, setFx] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const fxRef = useRef(fx)

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { fxRef.current = fx }, [fx])

  // tr('English text') -> translation if one exists, otherwise the English text
  const tr = useCallback((en) => (lang === 'en' ? en : translations[en]?.[lang] ?? en), [lang])

  return <Ctx.Provider value={{ theme, setTheme, lang, setLang, fx, setFx, fxRef, tr }}>{children}</Ctx.Provider>
}
