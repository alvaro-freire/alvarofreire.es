/**
 * The hundred places of 1hack, one person each, from behind, like everyone
 * else in these drawings. Website only (home, The Atlantic Community). The
 * same hundred twice: twenty-five to a row, and ten to a row for phones.
 *
 * Shapes written once and `<use>`d. The shade is the same loose stipple as
 * everywhere else, but as two tiles of dots, close and sparse, instead of a
 * mask per shape: a hundred masks would cost a phone too much.
 */
import { rng, f } from './lib.mjs'
import { CUTS, HAIR, PEOPLE, flatHead, flatSkin, hairFor } from './heads.mjs'

const CLOTHES = ['#4F6E86', '#3F8C86', '#B9503C', '#2F5A43', '#D9D3C2', '#39443E', '#C99F69', '#7B6A8C', '#8FA08F']
// The side away from the light, over whatever hair or hat it falls on
const HEAD = ['M-54 -286C-57 -334 -42 -364 -22 -377C-40 -330 -44 -280 -30 -241L-35 -243C-46 -250 -54 -262 -54 -286Z', 'M-22 -377C-14 -330 -14 -270 6 -236L-30 -241C-44 -280 -40 -330 -22 -377Z']
// Each body goes on down behind the row in front, past the edge of the page
const BACK = 'M-30 -194C-70 -178 -122 -168 -140 -120C-152 -84 -154 -30 -154 430H154C154 -30 152 -84 140 -120C122 -168 70 -178 30 -194C14 -182 -14 -182 -30 -194Z'
const SIDE = ['M-140 -120C-134 -138 -122 -150 -106 -159C-122 -90 -112 60 -84 430H-154C-154 -30 -152 -84 -140 -120Z', 'M-106 -159C-94 -165 -82 -169 -70 -174C-74 -90 -50 60 0 430H-84C-112 60 -122 -90 -106 -159Z']
const shade = ([near, far]) => `<path d="${near}" fill="#141814" fill-opacity=".2"/><path d="${near}" fill="url(#h_d)"/><path d="${far}" fill="url(#h_s)"/>`
const BODIES = [
  `<path d="${BACK}"/>${shade(SIDE)}<path d="M-36 -197C-20 -181 20 -181 36 -197L46 -177C22 -158 -22 -158 -46 -177Z" fill="#171B18" fill-opacity=".35"/>`,
  `<path d="${BACK}"/>${shade(SIDE)}<path d="M-62 -186C-46 -150 46 -150 62 -186C72 -136 34 -92 0 -92C-34 -92 -72 -136 -62 -186Z" fill="#171B18" fill-opacity=".26"/>`,
]
const TILE = 173
const dots = (id, seed, n) => {
  const r = rng(seed)
  let d = ''
  for (let i = 0; i < n; i++) d += `M${Math.round(r() * TILE)} ${Math.round(r() * TILE)}h0`
  return `<pattern id="${id}" width="${TILE}" height="${TILE}" patternUnits="userSpaceOnUse"><path d="${d}" stroke="#141814" stroke-opacity=".5" stroke-width="5.500" stroke-linecap="round"/></pattern>`
}
const DEFS = `<defs>${dots('h_d', 5, 420)}${dots('h_s', 9, 190)}
<g id="s_n">${flatSkin}</g>
${BODIES.map((d, i) => `<g id="b_${i}">${d}</g>`).join('')}${CUTS.map((c, i) => `<g id="e_${i}">${flatHead(c, i)}${shade(HEAD)}</g>`).join('')}</defs>`

// The back row stands in front of the letters, which are as dark as most
// hair: a rim of light on the lit side keeps every head apart from them
const RIM = { [HAIR.black[0]]: '#A09A9C', [HAIR.brown[0]]: '#B08A6C', [HAIR.chestnut[0]]: '#C08A68' }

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
    const { skin: [s], hair } = PEOPLE[pick(PEOPLE)], e = pick(CUTS), h = hairFor(CUTS[e], hair), at = `translate(${f(x)} ${f(y)}) scale(${k.toFixed(2)})`, b = pick(BODIES), color = h[pick(h)][0]
    const rim = row || !RIM[color] ? '' : `<use href="#e_${e}" x="7" y="-5" fill="${RIM[color]}"/>`
    out += `<g transform="${at}" color="${s}"><use href="#s_n" fill="${s}"/><use href="#b_${b}" fill="${CLOTHES[c]}"/>${rim}<use href="#e_${e}" fill="${color}"/></g>`
  }
  return DEFS + out
}
