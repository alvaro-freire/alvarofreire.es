/**
 * print — turns the film's drawings (film/art/*.mjs) into the site's
 * static scene files. Same hand-written shapes, three changes:
 *
 * - The film stipples its shades with a noise filter, which a browser
 *   would have to compute on every paint. Here each shade is masked by one
 *   repeating tile of dots instead: plain vector, a few kB, same print.
 * - Lettering ships as outlines, because an <img> can't see page fonts.
 * - `night` re-inks a drawing made for daylight, so a place has two hours
 *   and one drawing. Lights are kept: they are what the night is for.
 */
import { rng, f } from '../../film/art/lib.mjs'
import lettering from '../../film/art/lettering.json' with { type: 'json' }

// Small enough to be cheap in every file, large enough not to read as a pattern
const TILE = 157
const dots = (seed, n) => {
  const r = rng(seed)
  let d = ''
  for (let i = 0; i < n; i++) d += `M${Math.round(r() * TILE)} ${Math.round(r() * TILE)}h0`
  return d
}

// The mask lets 45% of a shade through everywhere and all of it on the dots
const stipple = (size) =>
  `<pattern id="dots" width="${TILE}" height="${TILE}" patternUnits="userSpaceOnUse"><path d="${dots(3, 866)}" stroke="#fff" stroke-width="${size}" stroke-linecap="round"/></pattern>` +
  `<mask id="print" maskUnits="userSpaceOnUse" x="-500" y="-500" width="4200" height="3200"><path d="M-500-500h4200v3200h-4200z" fill="#737373"/><path d="M-500-500h4200v3200h-4200z" fill="url(#dots)"/></mask>`

/**
 * One scene file. `dot` is the stipple's dot size in viewBox units. A box
 * wider than the drawing is cropped from the top: that is how the rooms
 * keep some wall for phones, which show them whole.
 */
export function sheet({ box, body, dot = 2.6, defs = '', plain = false }) {
  const [, , w, h] = box
  const inked = body.replace(/ filter="url\(#grain\)"/g, plain ? '' : ' mask="url(#print)"')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax slice"><defs>${plain ? '' : stipple(dot)}${defs}</defs>${shared(compact(outlined(inked)))}</svg>`
}

const outlined = (s) =>
  s.replace(/<text ([^>]*)>([^<]*)<\/text>/g, (_, attrs, text) => {
    const a = (name) => attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1]
    const [advance, d] = lettering[`${a('font-family')}|${text}`]
    const size = Number(a('font-size'))
    const x = Number(a('x')) - (a('text-anchor') === 'middle' ? (advance * size) / 2 : 0)
    return `<path transform="translate(${f(x)} ${a('y')}) scale(${size / 1000})" d="${d}" fill="${a('fill')}"/>`
  })

// The same tree planted fourteen times is one tree and fourteen <use>. Each
// copy comes with its own ids, so groups are compared with ids numbered anew.
function shared(s) {
  const open = [], groups = []
  for (const m of s.matchAll(/<g\b[^>]*>|<\/g>/g)) {
    if (m[0] !== '</g>') { open.push(m); continue }
    const start = open.pop(), body = s.slice(start.index + start[0].length, m.index)
    if (body.length < 500 || !start[0].startsWith('<g transform')) continue
    const ids = {}
    let n = 0
    groups.push({ from: start.index, body, to: m.index + 4, tag: start[0], key: body.replace(/\b[a-z]+_\d+\b/g, (id) => (ids[id] ??= `#${n++}`)) })
  }
  const count = {}, first = {}
  for (const g of groups) count[g.key] = (count[g.key] ?? 0) + 1
  let out = '', at = 0
  for (const g of groups.sort((a, b) => a.from - b.from)) {
    if (count[g.key] < 2 || g.from < at) continue // alone, or inside one already placed
    out += s.slice(at, g.from)
    out += first[g.key] ? `<use href="#${first[g.key]}" ${g.tag.slice(3, -1)}/>` : `${g.tag}<g id="${(first[g.key] = `u_${g.from}`)}">${g.body}</g></g>`
    at = g.to
  }
  return out + s.slice(at)
}

// Coordinates above 100 don't need decimals at this scale
const compact = (s) => s.replace(/(\d{3,})\.\d+/g, '$1').replace(/>\s+</g, '><')

const parse = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const toHex = (c) => `#${c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`

/**
 * Day for night: every ink keeps `hue` of its own color, takes the rest
 * from the night's `tint`, and loses light along a curve, so darks close
 * up and only the palest inks still read.
 */
export function night(svg, { tint, hue = 0.4, level = 0.5, gamma = 1.4, floor = [8, 13, 20], keep = [] }) {
  const kept = new Set(keep.map((k) => k.toLowerCase()))
  return svg.replace(/(?<=")#[0-9a-fA-F]{6}(?=")/g, (hex) => {
    if (kept.has(hex.toLowerCase())) return hex
    const c = parse(hex)
    const l = (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255
    const light = level * Math.pow(l, gamma - 1)
    return toHex(c.map((v, i) => floor[i] + (v * hue + tint[i] * l * (1 - hue)) * light))
  })
}
