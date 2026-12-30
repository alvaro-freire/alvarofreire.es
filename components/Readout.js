/**
 * Readout: a record as published, key by key. Real text (selectable,
 * translatable, accessible) copied from a public source, which is always
 * named, so a demo is never mistaken for a customer's data.
 */
export default function Readout({ label, source, gloss, lines = [], footer, className = '' }) {
  return (
    <figure className={className} data-reveal>
      <figcaption>
        <span className="heading-3 block">{label}</span>
        <span className="mono-label block mt-1">{source}</span>
        {gloss && <span className="text-body block mt-3">{gloss}</span>}
      </figcaption>
      <dl className="mt-5 border-t border-border" lang="es">
        {lines.map((l, i) => (
          <div key={l.key} className="readout-row settle" style={{ '--i': i }}>
            <dt className="text-body-sm text-secondary">{l.key}</dt>
            <dd className={`text-body-sm text-primary ${l.status ? 'data-mark' : ''}`}>{l.value}</dd>
          </div>
        ))}
      </dl>
      {footer && <p className="mono-label mt-4">{footer}</p>}
    </figure>
  )
}
