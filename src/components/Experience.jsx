import { experience } from '../data/projects'
export default function Experience() {
  return (
    <div className="xp">
      {experience.map((e) => (
        <div key={e.role}><b>{e.role}</b><small>{e.meta}</small>{e.desc}</div>
      ))}
    </div>
  )
}
