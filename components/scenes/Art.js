import { backdrops } from '@/components/scenes/plates.mjs'

/**
 * Art: one layer of a scene, a static SVG file per hour, rendered at build
 * time (app/scenes/[file]/route.js), so it is cached across pages and
 * never enters the HTML or the RSC payload.
 *
 * One hour is downloaded: a <picture> picks it from the system preference
 * without JS. Only when the toggle has set an explicit theme does one of
 * the two images after it take over (day first, then night: globals.css
 * tells them apart by position) and, being lazy, it is fetched only then.
 * `hour="night"` is for places that are only ever seen at night.
 * Always decorative: hidden from assistive tech, empty alt.
 *
 * The one raster is the valley behind the hero, blurred ahead of time
 * (see `backdrops` in plates.mjs).
 *
 * The tags are written as a string on purpose: a Server Component's tree
 * is serialized again as JSON after the HTML, and these are the same few
 * attributes twenty times over. Every byte is there twice: keep it short.
 */
const file = (name) => (backdrops[name.replace(/-\w+$/, '')] ? `/backdrop/${name}.avif` : `/scenes/${name}.svg`)
const img = (name, attrs) => `<img class="art" src="${file(name)}" alt="" ${attrs}>`
const LAZY = 'loading="lazy"'

function layer(name, hour, eager) {
  const now = eager ? 'fetchpriority="high"' : LAZY
  if (hour) return img(`${name}-${hour}`, now)
  return (
    `<picture class="art-auto"><source srcset="${file(`${name}-night`)}" media="(prefers-color-scheme:dark)">${img(`${name}-day`, now)}</picture>` +
    img(`${name}-day`, LAZY) +
    img(`${name}-night`, LAZY)
  )
}

export default function Art({ name, hour, eager = false, className }) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: layer(name, hour, eager) }} />
}
