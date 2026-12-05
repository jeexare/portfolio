// Splits text into words (no mid-word wrapping) made of letter spans the cursor effect can move
export default function Split({ text }) {
  return text.split(/(\s+)/).map((t, i) => {
    if (!t) return null
    if (/^\s+$/.test(t)) return ' '
    return (
      <span className="wd" key={i}>
        {[...t].map((ch, j) => <span className="ch" aria-hidden="true" key={j}>{ch}</span>)}
      </span>
    )
  })
}
