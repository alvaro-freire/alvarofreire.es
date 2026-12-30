import Art from '@/components/scenes/Art'
import { markup } from '@/components/scenes/markup'

/**
 * Stage — a full-bleed place with a name standing in it. Three layers in
 * one box: what is behind the name, the name (real text, usually the
 * section's heading), and what stands in front of it: a ridge, a tin of
 * oil, a phone. A fourth, `live`, holds the data marks in signal yellow,
 * drawn in the art's own coordinates and animated by the page's CSS.
 *
 * `first` is for a stage on the first screen: it is there from the start,
 * with nothing to reveal, and its art doesn't wait to be scrolled to.
 *
 * Proportions, crop and type size of each place live in globals.css
 * (`.stage-<place>`); drawings in plates.mjs.
 */
export default function Stage({ place, box, hour, live, first, children }) {
  return (
    <div className={`stage stage-${place}`} data-reveal={first ? undefined : ''}>
      <div className="stage-art">
        <Art name={`${place}-back`} hour={hour} eager={first} />
        <div className="stage-name" translate="no">{children}</div>
        <Art name={`${place}-front`} hour={hour} eager={first} />
        {live && (
          <svg viewBox={box.join(' ')} preserveAspectRatio="xMidYMax slice" className="art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup(live) }} />
        )}
      </div>
    </div>
  )
}
