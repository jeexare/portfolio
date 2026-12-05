import { useSettings } from '../context/Settings'
import HeroTitle from './HeroTitle'
import Bi from './Bi'
import ProjectGrid from './ProjectGrid'
import Skills from './Skills'
import Experience from './Experience'
import Pond from './Pond'

export default function Home({ active }) {
  const { tr } = useSettings()
  return (
    <main id="home" className={'pg' + (active ? ' on' : '')}>

      <nav><div className="w"><b>Gabriela Rubio</b><span><a href="#home">{tr("Home")}</a><a href="#work">{tr("Case Studies")}</a><a href="#notes">{tr("Field Notes")}</a><a href="#projects">{tr("Projects")}</a><a href="#about">{tr("About")}</a></span></div></nav>
      <div className="w"><div className="hero">
        <div><HeroTitle />
          <div className="btns"><a className="btn p" href="#projects">{tr("See my SWE projects")}</a><a className="btn s" href="#work">{tr("Read my Case Studies")}</a></div></div>
        <div className="stage"><div className="arch dots" /><div className="disc" />
          <svg viewBox="0 0 200 150" role="img" aria-label="Halftone rubber duck"><defs><pattern id="d" width={4} height={4} patternUnits="userSpaceOnUse"><rect width={4} height={4} fill="#a9a3e8" /><circle cx={2} cy={2} r="1.1" fill="#fff4f9" opacity=".55" /></pattern></defs><g stroke="#241a3d" strokeWidth={6} strokeLinejoin="round" fill="url(#d)"><path d="M52 98L14 78L40 122Z" /><ellipse cx={96} cy={108} rx={62} ry={38} /><circle cx={138} cy={56} r={30} /><path d="M112 66L160 70L150 108L104 100Z" /></g><g fill="url(#d)"><path d="M52 98L14 78L40 122Z" /><ellipse cx={96} cy={108} rx={62} ry={38} /><circle cx={138} cy={56} r={30} /><path d="M112 66L160 70L150 108L104 100Z" /></g><path d="M164 52Q192 54 194 64Q184 74 162 68Z" fill="#f4dfa8" stroke="#241a3d" strokeWidth="3.5" strokeLinejoin="round" /><path d="M72 108Q96 84 128 106Q104 132 72 108Z" fill="none" stroke="#241a3d" strokeWidth="3.5" /><circle cx={146} cy={48} r="3.6" fill="#241a3d" /><path d="M24 146q18-8 36 0t36 0t36 0t36 0" fill="none" stroke="#241a3d" strokeWidth={3} opacity=".45" /></svg>
          <span className="note">{tr("psst, there’s more below ↓")}</span></div></div></div>
      <div className="band" aria-hidden="true">{tr("UX Design ✦ Software Engineering ✦ Human Factors ✦ Research ✦ Accessibility")}</div>
      {/* <section className="sec deep" id="notes"><div className="w lat">
        <div className="pic"><svg viewBox="0 0 110 110" aria-hidden="true"><g stroke="var(--blue)" strokeWidth={10} strokeLinecap="round"><path d="M55 55L55 8M55 55L92 18M55 55L104 55M55 55L90 94M55 55L50 104M55 55L16 90M55 55L6 50M55 55L20 16" /></g><circle cx={55} cy={55} r={20} fill="var(--blue)" /></svg></div>
        <div><p className="eyebrow">{tr("Latest investigation · Field notes")}</p><h3><Bi k="pr" /></h3><p style={{ maxWidth: '44ch', color: 'var(--mute)' }}>{tr("Next up: consumer tech in East Asia vs. the West, one real encounter at a time. Human factors diaries.")}</p></div></div>
      </section> */}
      {/* <a className="feat" href="#study-room" id="work"><div className="w"><div><p className="eyebrow">{tr("Case study · 2026")}</p><h3>{tr("Booking a study room shouldn’t feel like a maze.")}</h3><small>{tr("12 minute read →")}</small></div><div className="shapes" aria-hidden="true"><i className="dots" /><i /><i /></div></div></a> */}
      <section className="sec"><div className="w"><h2 className="h2b"><Bi k="made" /></h2>
        <ProjectGrid /></div></section>
      <Pond />
      <section className="sec deep" id="about"><div className="w sp">
        <div><div className="portrait"><div className="dots" style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', opacity: '.6' }} /><img src="Portfolio.png"></img></div>
          <p className="eyebrow">{tr("Toolbox")}</p><Skills /></div>
        <div><h2 className="h2b" style={{ marginBottom: 30 }}><Bi k="long" /></h2>
          <p className="pull">{tr("I like the place where software and people meet.")}</p>
          <p style={{ maxWidth: '56ch' }}>{tr("CS student at the University of Utah, psychology minor, certificates in Data Science and Human Factors. Dean’s List for five semesters. Outside the screen: cellist, swimmer, poet, and two years teaching English and Spanish to people in my community.")}</p>
          <p style={{ margin: '22px 0 40px' }}><a href="mailto:hgrubiof@gmail.com">hgrubiof@gmail.com</a> · <a href="https://linkedin.com/in/hgrubio/">LinkedIn</a> · <a href="https://github.com/jeexare">GitHub</a></p>
          <p className="eyebrow">{tr("Where I’ve worked")}</p><Experience />
          <p style={{ fontSize: 14, color: 'var(--mute)', marginTop: 30 }}>Certs: CodePath Cybersecurity and Android, Microsoft Office Specialist, CTE (Web Dev, CS Principles). COMPU Leaders Scholarship.</p></div></div></section>

    </main>
  )
}
