import { templates, templateOrder } from '../data/templates'

// One template, seven looks. Fill the dashed boxes; bullets come from data/projects.js
export default function ProjectTemplate({ slug }) {
  const x = templates[slug], t = x.theme
  const nextSlug = templateOrder[(templateOrder.indexOf(slug) + 1) % templateOrder.length]
  const next = templates[nextSlug]

  console.log(x);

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
        <div className="tart" style={{ background: `${t.pattern},${t.accent}` }}>
        <img src={x.icon}></img>
        </div>
      </div></div>

      <section className="sec"><div className="w sp">
        <h2 className="lbl">What it is</h2>
        <div className="ph0">{x.paragraph}</div>
      </div></section>

      <section className="sec"><div className="w sp">
        <h2 className="lbl">What I built</h2>
        <ul className="bl">{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      </div></section>

      <section className="sec"><div className="w">
        <h2 className="lbl" style={{ marginBottom: 30 }}>Screenshots</h2>
        <div className="shots">{x.shots.map((b) => <div><img src={b}></img></div>)}</div>
      </div></section>

      <section className="sec"><div className="w sp">
        <h2 className="lbl">What I learned</h2>
        <div className="ph0">{x.diss}</div>
      </div></section>

      <section className="sec"><div className="w">
        <a className="tbtn f" href={x.git} data-none="1">GitHub (add link)</a>
        <a className="tbtn" href={x.demo} data-none="1">Live demo (add link)</a>
        <a className="tbtn" href={'#' + nextSlug}>Next: {next.name} →</a>
      </div></section>
    </article>
  )
}
