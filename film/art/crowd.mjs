/**
 * The hundred places of 1hack, one person each, from behind, like everyone
 * else in these drawings. Website only (home, The Atlantic Community). The
 * same hundred twice: twenty-five to a row, and ten to a row for phones.
 *
 * Flat shapes written once and `<use>`d, with the shade as a halftone
 * pattern: a hundred stippled people would cost a phone too much.
 */
import { rng, f } from './lib.mjs'
import { CUTS, PEOPLE, flatHead, flatSkin, hairFor } from './heads.mjs'

const CLOTHES = ['#4F6E86', '#3F8C86', '#B9503C', '#2F5A43', '#D9D3C2', '#39443E', '#C99F69', '#7B6A8C', '#8FA08F']
// The side away from the light, over whatever hair or hat it falls on
const SHADE = '<path d="M-54 -286C-57 -334 -42 -364 -22 -377C-34 -320 -30 -262 -14 -236L-35 -243C-46 -250 -54 -262 -54 -286Z" fill="url(#h_d)"/>'
const BACK = 'M-30 -194C-70 -178 -122 -168 -140 -120C-152 -84 -154 -30 -154 150H154C154 -30 152 -84 140 -120C122 -168 70 -178 30 -194C14 -182 -14 -182 -30 -194Z'
const LEFT = '<path d="M-140 -120C-134 -138 -122 -150 -106 -159C-116 -100 -84 0 10 150H-154C-154 -30 -152 -84 -140 -120Z" fill="url(#h_d)"/>'
const BODIES = [
  `<path d="${BACK}"/>${LEFT}<path d="M-36 -197C-20 -181 20 -181 36 -197L46 -177C22 -158 -22 -158 -46 -177Z" fill="#171B18" fill-opacity=".35"/>`,
  `<path d="${BACK}"/>${LEFT}<path d="M-62 -186C-46 -150 46 -150 62 -186C72 -136 34 -92 0 -92C-34 -92 -72 -136 -62 -186Z" fill="#171B18" fill-opacity=".26"/>`,
]
const DEFS = `<defs><pattern id="h_d" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="4.500" cy="4.500" r="3.900" fill="#141814" fill-opacity=".5"/><circle cx="13" cy="13" r="3.900" fill="#141814" fill-opacity=".5"/></pattern>
<g id="s_n">${flatSkin}</g>
${BODIES.map((d, i) => `<g id="b_${i}">${d}</g>`).join('')}${CUTS.map((c, i) => `<g id="e_${i}">${flatHead(c, i)}${SHADE}</g>`).join('')}</defs>`

const STEP = 240, ROW = 250
export const crowdBox = (cols) => [0, -60, (cols + 0.5) * STEP + 80, (100 / cols) * ROW + 260]
export const crowd = (cols) => {
  const r = rng(2026), pick = (list) => Math.floor(r() * list.length)
  let last = -1, out = ''
  for (let i = 0; i < 100; i++) {
    const row = Math.floor(i / cols), x = (i % cols) * STEP + (row % 2 ? STEP : STEP / 2) + 40 + (r() - 0.5) * 26, y = row * ROW + 420 + (r() - 0.5) * 34, k = 0.92 + r() * 0.12
    let c = pick(CLOTHES)
    while (c === last) c = pick(CLOTHES)
    last = c
    const { skin: [s], hair } = PEOPLE[pick(PEOPLE)], e = pick(CUTS), h = hairFor(CUTS[e], hair)
    out += `<g transform="translate(${f(x)} ${f(y)}) scale(${k.toFixed(2)})" color="${s}"><use href="#s_n" fill="${s}"/><use href="#b_${pick(BODIES)}" fill="${CLOTHES[c]}"/><use href="#e_${e}" fill="${h[pick(h)][0]}"/></g>`
  }
  return DEFS + out
}
