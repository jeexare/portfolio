import Split from './Split'

export default function HeroTitle() {
  return (
    <h1 aria-label="Hey, I’m Gaby. UX Design. Software Engineering. Human Factors.">
      <Split text="Hey, " />
      <span className="hand"><Split text="I’m Gaby." /></span><br />
      <span className="mark"><Split text="UX Design." /></span><br />
      <Split text="Software Engineering." /><br />
      <Split text="Human Factors." />
    </h1>
  )
}
