/**
 * WallTalk — an exchange with an agent, set on the wall at reading size
 * instead of inside a phone. Same content rules as Readout: lines come
 * from lib/evidence.js, verbatim, and the source says when it is a demo.
 * The agent's lines carry the signal bar; `gloss` says in English what a
 * Spanish exchange is about.
 */
export default function WallTalk({ label, source, lines, gloss, footer, className = '' }) {
  return (
    <figure className={className} data-reveal>
      <figcaption>
        <span className="mono-label block">{label}. Source: {source}</span>
        <span className="block text-body-sm text-secondary mt-2 max-w-[52ch]">{gloss}</span>
      </figcaption>
      <ol className="mt-6 space-y-7" lang="es">
        {lines.map((l, i) => (
          <li key={i} className="settle" style={{ '--i': i * 3 }}>
            <p className={`mono-label ${l.who === 'agent' ? 'pl-6' : ''}`} lang="en">
              {l.time}{l.who === 'agent' ? ', Aurasia, an AI' : ', a patient'}
            </p>
            <p className={`wall-line mt-1 ${l.who === 'agent' ? 'wall-agent' : ''}`}>{l.text}</p>
          </li>
        ))}
      </ol>
      <p className="mono-label mt-8">{footer}</p>
    </figure>
  )
}
