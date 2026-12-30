/**
 * Drawing helpers for the film's plates. Everything is hand-written SVG;
 * the only "texture" is a stipple: a gradient thresholded against noise, so
 * shade is made of dots of one ink, the way a print does it.
 */
export const f = (n) => Math.round(n * 10) / 10

// Seeded random (mulberry32), so every render of the art is identical
export function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// The underscore matters: `c123456` would read as a color to anything that
// re-inks a drawing by its hex values (components/scenes/print.mjs)
let uid = 0
export const id = (p = 'i') => `${p}_${++uid}`

/** The stipple filter. `size` is the noise frequency: higher = finer dots. */
export const grainFilter = (name = 'grain', size = 0.85, seed = 4) => `
<filter id="${name}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="${size}" numOctaves="2" seed="${seed}" stitchTiles="stitch" result="t"/>
  <feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.9 0 0 0 -0.45" result="n"/>
  <feComposite in="SourceAlpha" in2="n" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="s"/>
  <feComponentTransfer in="s" result="m"><feFuncA type="linear" slope="5" intercept="0"/></feComponentTransfer>
  <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 400 0" result="solid"/>
  <feComposite in="solid" in2="m" operator="in"/>
</filter>`

/** A shape with flat ink plus any number of stippled shades clipped to it. */
export function shape(d, fill, shades = [], extra = '') {
  const c = id('c')
  return `<path d="${d}" fill="${fill}" ${extra}/>${
    shades.length
      ? `<clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})">${shades.join('')}</g>`
      : ''
  }`
}

/** Linear stippled shade over a box: from (x1,y1) dense to (x2,y2) none. */
export function lin(color, x1, y1, x2, y2, o = 0.9, box = [-4000, -4000, 9000, 9000], filter = 'grain') {
  const g = id('g')
  return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient><g filter="url(#${filter})"><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="url(#${g})"/></g>`
}

/** Radial stippled shade (or light): dense at the centre. */
export function rad(color, cx, cy, rx, ry, o = 0.9, filter = 'grain', rot = 0) {
  const g = id('g')
  return `<radialGradient id="${g}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient><g filter="url(#${filter})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${g})" ${rot ? `transform="rotate(${rot} ${cx} ${cy})"` : ''}/></g>`
}

export const svg = (w, h, body, defs = '', vb) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb ?? `0 0 ${w} ${h}`}"><defs>${defs}</defs>${body}</svg>`

/** Smooth closed/open path through points (Catmull-Rom to bezier). */
export function spline(pts, closed = false, k = 0.5) {
  const n = pts.length
  const P = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))])
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)]
    const t = k / 3 * 2
    d += `C${f(p1[0] + (p2[0] - p0[0]) * t / 2)} ${f(p1[1] + (p2[1] - p0[1]) * t / 2)} ${f(p2[0] - (p3[0] - p1[0]) * t / 2)} ${f(p2[1] - (p3[1] - p1[1]) * t / 2)} ${f(p2[0])} ${f(p2[1])}`
  }
  return closed ? d + 'Z' : d
}
