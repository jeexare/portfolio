import { skills } from '../data/projects'
export default function Skills() {
  return <div className="chips">{skills.map((s) => <span key={s}>{s}</span>)}</div>
}
