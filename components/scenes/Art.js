import { backdrops } from '@/components/scenes/plates.mjs'

/**
 * Art: one layer of a scene, a static SVG file per hour, rendered at build
 * time (app/scenes/[file]/route.js), so it is cached across pages and
 * never enters the HTML or the RSC payload.
 *
 * One hour is downloaded: a <picture> picks it from the system preference
 * without JS. Only when the toggle has set an explicit theme does
 * `.art-forced` take over and, being lazy, it is fetched only then.
 * `hour="night"` is for places that are only ever seen at night.
 * Always decorative: hidden from assistive tech, empty alt.
 *
 * The one raster is the valley behind the hero, blurred ahead of time
 * (see `backdrops` in plates.mjs).
 *
 * The tags are written as a string on purpose: a Server Component's tree
 * is serialized again as JSON after the HTML, and these are the same six
 * attributes twenty times over.
 */
const file = (name) => (backdrops[name.replace(/-\w+$/, '')] ? `/backdrop/${name}.webp` : `/scenes/${name}.svg`)
const img = (name, cls, attrs) => `<img src="${file(name)}" class="art${cls}" alt="" draggable="false" decoding="async" ${attrs}>`
const LAZY = 'loading="lazy"'

function layer(name, hour, eager) {
  if (hour) return img(`${name}-${hour}`, '', LAZY)
  return (
    `<picture class="art-auto"><source srcset="${file(`${name}-night`)}" media="(prefers-color-scheme:dark)">${img(`${name}-day`, '', eager ? 'fetchpriority="high"' : LAZY)}</picture>` +
    img(`${name}-day`, ' art-forced art-day', LAZY) +
    img(`${name}-night`, ' art-forced art-night', LAZY)
  )
}

export default function Art({ name, hour, eager = false, className }) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: layer(name, hour, eager) }} />
}
