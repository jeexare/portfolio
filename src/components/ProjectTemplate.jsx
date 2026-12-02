import { templates, templateOrder } from '../data/templates'

// One template, seven looks. Fill the dashed boxes; bullets come from data/projects.js
export default function ProjectTemplate({ slug }) {
  const x = templates[slug], t = x.theme
  const nextSlug = templateOrder[(templateOrder.indexOf(slug) + 1) % templateOrder.length]
  const next = templates[nextSlug]
  return (
    <article id="tpl" className="pg tp on"
      style={{ '--tb': t.bg, '--ti': t.ink, '--ta': t.accent, '--hf': t.font, '--sh': t.shape }}>
      <div className="ph"><div className="w">
        <div>
          <p className="tag">{x.kind.toUpperCase()} · {x.date}</p>
          <h1>{x.name}</h1>
          <p className="lead">{x.desc}</p>
          <div className="chips" style={{ marginTop: 22 }}>
            {x.stack.split(' · ').map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
        <div className="tart" style={{ background: `${t.pattern},${t.accent}` }} />
      </div></div>

      <section className="sec"><div className="w sp">
        <h2 className="lbl">What it is</h2>
        <div className="ph0">Template: 2–3 sentences on the problem, who it’s for, and your role.</div>
      </div></section>

      <section className="sec"><div className="w sp">
        <h2 className="lbl">What I built</h2>
        <ul className="bl">{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      </div></section>

      <section className="sec"><div className="w">
        <h2 className="lbl" style={{ marginBottom: 30 }}>Screenshots</h2>
        <div className="shots"><div>Drop a screenshot here</div><div>Detail or mobile view</div><div>Before / after?</div></div>
      </div></section>

      <section className="sec"><div className="w sp">
        <h2 className="lbl">What I learned</h2>
        <div className="ph0">Template: one thing that surprised you, and what you’d change next time.</div>
      </div></section>

      <section className="sec"><div className="w">
        <a className="tbtn f" href="#" data-none="1">GitHub (add link)</a>
        <a className="tbtn" href="#" data-none="1">Live demo (add link)</a>
        <a className="tbtn" href={'#' + nextSlug}>Next: {next.name} →</a>
      </div></section>
    </article>
  )
}
