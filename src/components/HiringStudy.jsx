import { useSettings } from '../context/Settings'

export default function HiringStudy() {
  const { tr } = useSettings()
  return (
    <article id="hiring-study" className="pg on">

  <div className="ph"><div className="w"><div><p className="tag" style={{color: '#7a8494'}}>// research · software · 2026</p><h1>{tr("Hiring Decision Study Platform")}</h1><p className="lead">{tr("With Emma Wencel. A web app for an experiment on how AI recommendations affect hiring decisions. I helped build the platform and ran the data analysis.")}</p></div>
      <svg className="rings" viewBox="0 0 400 400" role="img" aria-label="Three rings around an AI node"><g fill="none" stroke="#7ee2a8"><circle cx={200} cy={200} r={46} fill="#7ee2a8" /><circle cx={200} cy={200} r={86} /><circle cx={200} cy={200} r={126} strokeOpacity=".55" /><circle cx={200} cy={200} r={168} strokeOpacity=".25" strokeDasharray="4 8" /></g><g fill="#7ee2a8"><circle cx={86} cy={130} r={6} /><circle cx={318} cy={96} r={6} /><circle cx={290} cy={312} r={6} /></g></svg></div></div>
  <section className="sec"><div className="w sp"><h2 className="lbl">$ architecture</h2><div><div className="arch2"><div>Participant Platform</div><div>Researcher Portal</div><div className="db">Database · candidate profiles + participant answers</div></div><p style={{marginTop: 22, color: '#9aa5b4'}}>Participants used it in a browser on university lab computers, no installs.</p></div></div></section>
  <section className="sec" style={{background: '#150f3f'}}><div className="w sp"><h2 className="lbl">$ conditions</h2><div><div className="cond"><div style={{width: 110, height: 110}}>no explanation</div><div style={{width: 170, height: 170}}>short explanation</div><div style={{width: 240, height: 240}}>detailed explanation</div></div><p style={{marginTop: 22, color: '#9aa5b4'}}>When a participant asks for a recommendation, the AI generates one in their assigned condition.</p></div></div></section>
  <section className="sec hot"><div className="w sp"><h2 className="lbl">$ built with</h2><div className="items"><div><b>Retool</b>AI tools for a first version, then debugged and extended by hand.</div><div><b>React + TypeScript</b>Under the hood of both interfaces.</div><div><b>Study flow</b>Timer, time-out screen, break screens, required answers.</div><div><b>Fisher-Yates shuffle</b>Trial order differs per participant.</div></div></div></section>
  <div className="w" style={{paddingBottom: 90, color: '#7a8494'}}>{tr("Study in progress, so no results shown here.")}</div>

    </article>
  )
}
