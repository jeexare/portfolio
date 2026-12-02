import { useSettings } from '../context/Settings'

export default function SetVis() {
  const { tr } = useSettings()
  return (
    <article id="set-vis" className="pg on">

  <div className="ph"><div className="w"><div><p className="tag">RESEARCH · SCI INSTITUTE · DESIGN + PILOT</p><h1>{tr("How do set visualizations compare?")}</h1><p className="lead">{tr("Earlier studies tested small sets of tools. This one compares four realistic techniques at scale. I design the study and build the stimuli as Figma prototypes.")}</p></div>
      <svg className="vz" viewBox="0 0 560 330" role="img" aria-label="Four overlapping circles: UpSet, MetroSets, SuperVenn, Hoops"><g style={{mixBlendMode: 'multiply'}} stroke="#222" strokeWidth="1.5"><circle cx={190} cy={125} r={115} fill="#ff9ecb" /><circle cx={310} cy={125} r={115} fill="#a9c4ff" /><circle cx={250} cy={200} r={115} fill="#ffe27a" /><circle cx={390} cy={200} r={115} fill="#9ee8cf" /></g><g fontFamily="Playfair Display,serif" fontSize={19} textAnchor="middle"><text x={130} y={100}>UpSet</text><text x={320} y={80}>MetroSets</text><text x={200} y={250}>SuperVenn</text><text x={450} y={230}>Hoops</text></g></svg></div></div>
  <section className="sec"><div className="w"><h2 className="lbl" style={{marginBottom: 36}}>{tr("Why these four")}</h2><div className="tech"><div><b>UpSet</b>Aggregation/matrix. Known quantity, scales well.</div><div><b>MetroSets</b>Overlay/node-link. Strongest recent implementation.</div><div><b>SuperVenn</b>Closest viable Euler-style option at scale.</div><div><b>Hoops</b>Newer circular technique.</div></div></div></section>
  <section className="sec deep"><div className="w sp"><h2 className="lbl">{tr("The design")}</h2><div className="items"><div><b>Within-subjects</b>Everyone uses all four techniques.</div><div><b>4 datasets</b>Tennis, Covid, Movies, Organizations, one per technique, order counterbalanced (Latin square).</div><div><b>12 tasks</b>Picked for feasibility, relevance and measurability.</div><div><b>2 questionnaires</b>Mini-VLAT up front, NASA-TLX after each technique.</div></div></div></section>
  <section className="quote band2"><div className="w"><p className="eyebrow" style={{color: '#bbb'}}>A tradeoff</p><p>{tr("Figma embeds loaded slowly, so every task for a technique lives on one page.")}</p><p style={{marginTop: 28, maxWidth: '50ch', fontSize: 19, color: '#ccc'}}>That kills per-task timing, so accuracy became the main metric and timing is captured per block.</p></div></section>

    </article>
  )
}
