import Art from '@/components/scenes/Art'
import { markup } from '@/components/scenes/markup'

/**
 * Stage — a full-bleed place with a name standing in it. Three layers in
 * one box: what is behind the name, the name (real text, usually the
 * section's heading), and what stands in front of it: a ridge, a tin of
 * oil, a phone. A fourth, `live`, holds the data marks in signal yellow,
 * drawn in the art's own coordinates and animated by the page's CSS.
 *
 * Proportions, crop and type size of each place live in globals.css
 * (`.stage-<place>`); drawings in plates.mjs.
 */
export default function Stage({ place, box, hour, live, caption, children }) {
  return (
    <div className={`stage stage-${place}`} data-reveal>
      <div className="stage-art">
        <div aria-hidden="true"><Art name={`${place}-back`} hour={hour} /></div>
        <div className="stage-name">{children}</div>
        <div aria-hidden="true"><Art name={`${place}-front`} hour={hour} /></div>
        {live && (
          <svg viewBox={box.join(' ')} className="art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup(live) }} />
        )}
      </div>
      {caption && <p className="stage-caption" aria-hidden="true">{caption}</p>}
    </div>
  )
}
