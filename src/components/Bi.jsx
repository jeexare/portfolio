import { useSettings } from '../context/Settings'

// Headings with a handwritten word inside, in all three languages
const a = { color: 'var(--sage)' }
const b = { color: 'var(--sage)', fontSize: '1.15em' }
const D = {
  pr: {
    en: <>Come back when I'm working on <span className="hand" style={a}>something</span> new</>,
    es: <>Regresa cuando esté trabajando en<span className="hand" style={a}>algo</span> nuevo</>,
    ko: <>... <span className="hand" style={a}>...</span> ...</>,
  },
  made: {
    en: <>Things I’ve <span className="hand" style={b}>made</span></>,
    es: <>Cositas que he <span className="hand" style={b}>hecho</span></>,
    ko: <>내가 <span className="hand" style={b}>만든</span> 것들</>,
  },
  long: {
    en: <>The <span className="hand" style={b}>longer</span> story</>,
    es: <>Lo que quieres <span className="hand" style={b}>saber</span></>,
    ko: <>조금 더 <span className="hand" style={b}>긴</span> 이야기</>,
  },
}
export default function Bi({ k }) {
  const { lang } = useSettings()
  return D[k][lang]
}
