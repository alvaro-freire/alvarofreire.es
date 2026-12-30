/**
 * Ticket — a record pinned up like the paper it replaces. Same content
 * rules as Readout: rows come from lib/evidence.js, verbatim, with their
 * source. Rows settle one by one when the ticket is revealed.
 */
export default function Ticket({ title, label, source, lines, footer, className = '' }) {
  return (
    <figure className={className} data-reveal>
      <div className="ticket">
        <p className="heading-3" lang="es">{title}</p>
        <dl className="mt-3 border-t-2 border-primary" lang="es">
          {lines.map((l, i) => (
            <div key={l.key} className="ticket-row settle" style={{ '--i': i }}>
              <dt className="mono-label">{l.key}</dt>
              <dd className={`font-mono text-body-sm text-primary ${l.status ? 'data-mark' : ''}`}>{l.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mono-label mt-5">{footer}</p>
      </div>
      <figcaption className="mono-label mt-3">{label}. Source: {source}</figcaption>
    </figure>
  )
}
