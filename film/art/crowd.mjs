/**
 * One small figure per place at 1hack, seen from the back like the crowds
 * in the big drawings. Website only (home, The Atlantic Community). Both
 * editions are drawn on the same grid of fifty across, so the two pictures
 * can be compared: a hundred places, then a thousand.
 */
import { rng } from './lib.mjs'

const COLS = 50, W = 16, H = 20
export const crowdBox = (places) => [0, 0, COLS * W, (places / COLS) * H]

const SWEATERS = ['#2F5A43', '#3F8C86', '#B9503C', '#4F6E86', '#7A6590', '#C99F69', '#39423C']
const HAIR = ['#2A211B', '#5A3522', '#8D5B34', '#C99A55', '#1F2422']
const HEADS = [
  '<ellipse cx="8" cy="6.6" rx="3.7" ry="4.6"/>',
  '<ellipse cx="8" cy="7" rx="3.7" ry="4.4"/><circle cx="8" cy="2.3" r="1.9"/>',
  '<path d="M4.2 14V6.4a3.8 4.4 0 0 1 7.6 0V14Z"/>',
  '<ellipse cx="8" cy="6.8" rx="4.5" ry="4.8"/>',
]
const BODY = 'M1 20C1 14.4 3.4 12.4 8 12.4C12.6 12.4 15 14.4 15 20Z'

/** The edition that happened: everyone in their own clothes. */
export const came = (places) => {
  const r = rng(2026)
  const pick = (list) => list[Math.floor(r() * list.length)]
  const byColor = {}, byHair = {}
  for (let i = 0; i < places; i++) {
    const x = (i % COLS) * W, y = Math.floor(i / COLS) * H
    ;(byColor[pick(SWEATERS)] ??= []).push(`<use href="#b" x="${x}" y="${y}"/>`)
    ;(byHair[pick(HAIR)] ??= []).push(`<use href="#h_${Math.floor(r() * HEADS.length)}" x="${x}" y="${y}"/>`)
  }
  const inks = (groups) => Object.entries(groups).map(([ink, uses]) => `<g fill="${ink}">${uses.join('')}</g>`).join('')
  return `<defs><path id="b" d="${BODY}"/>${HEADS.map((d, i) => `<g id="h_${i}">${d}</g>`).join('')}</defs>
  ${Array.from({ length: places / COLS }, (_, row) => `<path d="M8 ${row * H + 11.6}H${COLS * W}" stroke="#DDA98A" stroke-width="3.6" stroke-dasharray="0 16" stroke-linecap="round"/>`).join('')}${inks(byColor)}${inks(byHair)}`
}

/** The edition to come: the places are there, nobody is in them yet. */
export const toCome = (places) => {
  const [, , w, h] = crowdBox(places), r = rng(2027)
  // A tile of 10 × 5 heads: long enough not to line up into stripes
  const tile = Array.from({ length: 50 }, (_, i) => `<g transform="translate(${(i % 10) * W} ${Math.floor(i / 10) * H})"><use href="#b"/><use href="#h_${Math.floor(r() * HEADS.length)}"/></g>`).join('')
  return `<defs><path id="b" d="${BODY}"/>${HEADS.map((d, i) => `<g id="h_${i}">${d}</g>`).join('')}<pattern id="c" width="${W * 10}" height="${H * 5}" patternUnits="userSpaceOnUse" fill="#B4BBAE">${tile}</pattern></defs><path d="M0 0H${w}V${h}H0Z" fill="url(#c)"/>`
}
