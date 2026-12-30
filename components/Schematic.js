/**
 * Schematic: what goes into a system and what comes out, for work with no
 * publishable screenshot (CoWtrol is internal). The labels are real text,
 * so they stay readable on a phone; only the lines are drawn, and they
 * stretch between the columns and draw in on reveal.
 */
function Lines({ n, into }) {
  const H = n * 100
  return (
    <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" className="schematic-lines" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const y = i * 100 + 50
        const d = into ? `M0 ${y}C62 ${y} 38 ${H / 2} 100 ${H / 2}` : `M0 ${H / 2}C62 ${H / 2} 38 ${y} 100 ${y}`
        return <path key={i} d={d} pathLength="100" className={into ? 'schematic-line' : 'schematic-line schematic-line-out'} />
      })}
    </svg>
  )
}

export default function Schematic({ inputs, hub, outputs, caption }) {
  return (
    <figure data-reveal>
      <div className="schematic">
        <ul className="schematic-list text-right" aria-label="Feeds it">
          {inputs.map((label) => <li key={label}>{label}</li>)}
        </ul>
        <Lines n={inputs.length} into />
        <p className="schematic-hub">{hub}</p>
        <Lines n={outputs.length} />
        <ul className="schematic-list" aria-label="Runs on it">
          {outputs.map((label) => <li key={label}>{label}</li>)}
        </ul>
      </div>
      {caption && <figcaption className="mono-label mt-6">{caption}</figcaption>}
    </figure>
  )
}
