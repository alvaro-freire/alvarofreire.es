/**
 * Art — one layer of a scene: a static SVG file per hour, rendered at
 * build time (app/scenes/[file]/route.js), so it is cached across pages
 * and never enters the HTML or the RSC payload.
 *
 * One hour is downloaded: a <picture> picks it from the system preference
 * without JS. Only when the toggle has set an explicit theme does
 * `.art-forced` take over and, being lazy, it is fetched only then.
 * `hour="night"` is for places that are only ever seen at night.
 * Always decorative: empty alt, and the caller hides the scene.
 */
export default function Art({ name, hour, eager = false }) {
  const src = (h) => `/scenes/${name}-${h}.svg`
  const img = { alt: '', draggable: false, decoding: 'async', loading: eager ? 'eager' : 'lazy' }

  /* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text -- static SVG art; empty alt comes from `img` */
  if (hour) return <img src={src(hour)} className="art" {...img} />
  return (
    <>
      <picture className="art-auto">
        <source srcSet={src('night')} media="(prefers-color-scheme: dark)" />
        <img src={src('day')} className="art" fetchPriority={eager ? 'high' : undefined} {...img} />
      </picture>
      <img src={src('day')} className="art art-forced art-day" {...img} loading="lazy" />
      <img src={src('night')} className="art art-forced art-night" {...img} loading="lazy" />
    </>
  )
  /* eslint-enable @next/next/no-img-element, jsx-a11y/alt-text */
}
