/**
 * The hundred places of 1hack, one person each, from behind, like everyone
 * else in these drawings. Website only (home, The Atlantic Community). The
 * same hundred twice: twenty-five to a row, and ten to a row for phones.
 *
 * Flat shapes written once and `<use>`d, with the shade as a halftone
 * pattern: a hundred stippled people would cost a phone too much.
 */
import { rng, f } from './lib.mjs'

const CLOTHES = ['#4F6E86', '#3F8C86', '#B9503C', '#2F5A43', '#D9D3C2', '#39443E', '#C99F69', '#7B6A8C', '#8FA08F']
const HAIR = ['#2A211C', '#6E3C22', '#C79A5B', '#1D1A1C', '#8A4A2A', '#4A3226', '#A7A29A']
const SKIN = ['#D39A74', '#B97E58', '#E6B793', '#8A5A3E']
const HEAD = 'M-54 -286C-58 -352 -30 -384 0 -384C30 -384 58 -352 54 -286C54 -248 42 -222 26 -212Q0 -202 -26 -212C-42 -222 -54 -248 -54 -286Z'
const SHADE = '<path d="M-54 -286C-57 -334 -42 -364 -22 -377C-34 -320 -28 -250 18 -209Q0 -204 -26 -212C-42 -222 -54 -248 -54 -286Z" fill="url(#h_d)"/>'
const HEADS = [
  `<path d="${HEAD}"/>${SHADE}`,
  `<path d="${HEAD}M-30 -376C-36 -424 36 -424 30 -376Z"/>${SHADE}`,
  '<path d="M-58 -290C-64 -360 -32 -388 0 -388C32 -388 64 -360 58 -290C60 -230 66 -170 54 -130C20 -116 -20 -116 -54 -130C-66 -170 -60 -230 -58 -290Z"/><path d="M-58 -290C-62 -340 -46 -366 -26 -380C-38 -300 -30 -200 -4 -120C-24 -119 -40 -124 -54 -130C-66 -170 -60 -230 -58 -290Z" fill="url(#h_d)"/>',
  '<path d="M-62 -300C-92 -326 -70 -366 -50 -368C-44 -398 -10 -404 4 -396C30 -408 56 -390 58 -366C84 -352 84 -314 68 -300C76 -272 56 -244 36 -236C16 -218 -18 -220 -34 -234C-60 -240 -74 -274 -62 -300Z"/><path d="M-62 -300C-88 -324 -72 -360 -50 -368C-52 -310 -36 -250 6 -222C-10 -220 -24 -226 -34 -234C-60 -240 -74 -274 -62 -300Z" fill="url(#h_d)"/>',
  `<path d="${HEAD}"/>${SHADE}<path d="M-60 -290C-64 -360 -30 -391 0 -391C30 -391 64 -360 60 -290C30 -279 -30 -279 -60 -290Z" fill="#5B6B5C"/><path d="M-60 -290C-63 -340 -46 -372 -24 -385C-34 -340 -34 -300 -30 -282Q-48 -285 -60 -290Z" fill="url(#h_d)"/>`,
  `<path d="${HEAD}"/>${SHADE}<path d="M-60 -296C-62 -404 62 -404 60 -296" stroke="#262B26" stroke-width="12" fill="none"/><path d="M-76 -312h24v52h-24zM76 -312h-24v52h24z" fill="#262B26"/>`,
]
const BACK = 'M-30 -194C-70 -178 -122 -168 -140 -120C-152 -84 -154 -30 -154 150H154C154 -30 152 -84 140 -120C122 -168 70 -178 30 -194C14 -182 -14 -182 -30 -194Z'
const LEFT = '<path d="M-140 -120C-134 -138 -122 -150 -106 -159C-116 -100 -84 0 10 150H-154C-154 -30 -152 -84 -140 -120Z" fill="url(#h_d)"/>'
const BODIES = [
  `<path d="${BACK}"/>${LEFT}<path d="M-36 -197C-20 -181 20 -181 36 -197L46 -177C22 -158 -22 -158 -46 -177Z" fill="#171B18" fill-opacity=".35"/>`,
  `<path d="${BACK}"/>${LEFT}<path d="M-62 -186C-46 -150 46 -150 62 -186C72 -136 34 -92 0 -92C-34 -92 -72 -136 -62 -186Z" fill="#171B18" fill-opacity=".26"/>`,
]
const DEFS = `<defs><pattern id="h_d" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="4.500" cy="4.500" r="3.900" fill="#141814" fill-opacity=".5"/><circle cx="13" cy="13" r="3.900" fill="#141814" fill-opacity=".5"/></pattern>
<g id="s_n"><path d="M-30 -240H30V-160H-30ZM-54 -302c-14 -4 -16 16 -8 28c6 8 12 6 14 0ZM54 -302c14 -4 16 16 8 28c-6 8 -12 6 -14 0Z"/></g>
${BODIES.map((d, i) => `<g id="b_${i}">${d}</g>`).join('')}${HEADS.map((d, i) => `<g id="e_${i}">${d}</g>`).join('')}</defs>`

const STEP = 240, ROW = 250
export const crowdBox = (cols) => [0, 0, (cols + 0.5) * STEP + 80, (100 / cols) * ROW + 200]
export const crowd = (cols) => {
  const r = rng(2026), pick = (list) => Math.floor(r() * list.length)
  let last = -1, out = ''
  for (let i = 0; i < 100; i++) {
    const row = Math.floor(i / cols), x = (i % cols) * STEP + (row % 2 ? STEP : STEP / 2) + 40 + (r() - 0.5) * 26, y = row * ROW + 420 + (r() - 0.5) * 34, k = 0.92 + r() * 0.12
    let c = pick(CLOTHES)
    while (c === last) c = pick(CLOTHES)
    last = c
    const e = pick(HEADS)
    out += `<g transform="translate(${f(x)} ${f(y)}) scale(${k.toFixed(2)})"><use href="#s_n" fill="${SKIN[pick(SKIN)]}"/><use href="#b_${pick(BODIES)}" fill="${CLOTHES[c]}"/><use href="#e_${e}" fill="${HAIR[pick(HAIR)]}"/></g>`
  }
  return DEFS + out
}
