import { useSettings } from '../context/Settings'

// Headings with a handwritten word inside, in all three languages
const a = { color: 'var(--sage)' }
const b = { color: 'var(--sage)', fontSize: '1.15em' }
const D = {
  pr: {
    en: <>Why do printers confuse <span className="hand" style={a}>everyone?</span></>,
    es: <>¿Por qué las impresoras confunden a <span className="hand" style={a}>todo el mundo?</span></>,
    ko: <>프린터는 왜 <span className="hand" style={a}>모두를</span> 헷갈리게 할까?</>,
  },
  made: {
    en: <>Things I’ve <span className="hand" style={b}>made</span></>,
    es: <>Cosas que he <span className="hand" style={b}>hecho</span></>,
    ko: <>내가 <span className="hand" style={b}>만든</span> 것들</>,
  },
  long: {
    en: <>The <span className="hand" style={b}>longer</span> story</>,
    es: <>La historia <span className="hand" style={b}>larga</span></>,
    ko: <>조금 더 <span className="hand" style={b}>긴</span> 이야기</>,
  },
}
export default function Bi({ k }) {
  const { lang } = useSettings()
  return D[k][lang]
}
