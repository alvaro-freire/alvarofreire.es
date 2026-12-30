/**
 * The farm from above: what the collars see. Website only, it opens /work.
 * Minifundio, so narrow plots between walls, a lane, one farm. The early
 * sun is low on the right and every shadow falls long to the left.
 * 2160 wide; wide screens see it from y = 0, phones from y = -140.
 */
import { shape, lin, rad, rng, spline, f } from './lib.mjs'
import { C } from './cow.mjs'

export const FIELDS = [0, -140, 2160, 1180]
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
const poly = (p) => `M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`

const INK = { wall: '#D3D0BC', wallD: '#6F7F66', lane: '#DCCFAE', laneD: '#B7A37A', shadow: '#2F4A38' }
/** Ink and the darker one its shade and its rows are made of. */
const CROP = {
  meadow: ['#A9BE92', '#7E9A72'], pale: ['#C3CDA2', '#98AC80'], hay: ['#DACF9F', '#B5A56C'], mown: ['#B7C697', '#90A677'],
  maize: ['#86A37C', '#5E7F5E'], dark: ['#7A9A78', '#557559'], earth: ['#C2A277', '#94744B'], green: ['#97B287', '#6E8F68'],
}
// Corners (clockwise from top left), widths of its plots from left to right, what grows in each
const BLOCKS = [
  [[-60, -190], [560, -190], [500, 290], [-60, 330], [3, 2, 3, 2.4, 3], ['green', 'maize', 'meadow', 'earth', 'dark']],
  [[560, -190], [1130, -190], [1090, 268], [500, 290], [2, 3, 2, 2.6], ['mown', 'dark', 'hay', 'green']],
  [[1130, -190], [1640, -190], [1585, 236], [1090, 268], [2.4, 2, 3], ['maize', 'meadow', 'earth']],
  [[-60, 330], [1500, 250], [1440, 780], [-60, 868], [3, 2.6, 3.4, 2, 3, 2.6], ['pale', 'hay', 'mown', 'pale', 'meadow', 'hay']],
  [[-60, 950], [1090, 950], [1060, 1120], [-60, 1120], [3, 2, 4, 3], ['maize', 'earth', 'green', 'dark']],
  [[1090, 950], [2240, 770], [2240, 1120], [1060, 1120], [3, 2.4, 3, 2], ['mown', 'dark', 'hay', 'maize']],
  [[1690, 520], [2240, 470], [2240, 730], [1640, 800], [2, 3, 2.4], ['green', 'pale', 'earth']],
  [[1760, -190], [2240, -190], [2240, 10], [1735, 40], [2, 2.4, 2], ['hay', 'green', 'maize']],
]

function block([a, b, c, d, widths, crops], n) {
  const total = widths.reduce((s, w) => s + w)
  let at = 0, land = '', walls = ''
  widths.forEach((w, i) => {
    const [u, v] = [at / total, (at + w) / total], q = [mix(a, b, u), mix(a, b, v), mix(d, c, v), mix(d, c, u)], [ink, dark] = CROP[crops[i]]
    at += w
    // Rows run the length of the plot
    let rows = ''
    const count = Math.round((q[1][0] - q[0][0]) / ({ maize: 13, earth: 13, hay: 30, mown: 30 }[crops[i]] ?? 46))
    for (let k = 1; k < count; k++) { const s = mix(q[0], q[1], k / count), e = mix(q[3], q[2], k / count); rows += `M${Math.round(s[0])} ${Math.round(s[1])}L${Math.round(e[0])} ${Math.round(e[1])}` }
    const [x0, x1] = [q[3][0], q[2][0]]
    land += shape(poly(q), ink, [lin(dark, x0 - 30, 0, x0 + (x1 - x0) * 0.8, 0, n === 3 ? 0.5 : 0.8), `<path d="${rows}" stroke="${dark}" stroke-width="${crops[i] === 'maize' || crops[i] === 'earth' ? 4 : 3}" opacity="${n === 3 ? 0.28 : 0.42}"/>`])
    if (i) walls += `M${q[0].map(Math.round).join(' ')}L${q[3].map(Math.round).join(' ')}`
  })
  walls += `M${[a, b, c, d].map((p) => p.map(Math.round).join(' ')).join('L')}Z`
  return `${land}<path d="${walls}" transform="translate(-6 4)" stroke="${INK.wallD}" stroke-width="7" fill="none" opacity="0.7"/><path d="${walls}" stroke="${INK.wall}" stroke-width="7" stroke-dasharray="17 2 11 2 23 2" fill="none"/>`
}

const LANE = spline([[-80, 916], [320, 908], [760, 912], [1130, 888], [1440, 822], [1585, 660], [1622, 440], [1640, 200], [1690, -40], [1710, -220]], false, 0.9)
const YARD = 'M1652 96L2240 60V470L1668 512Z'

export const ground = () => `
  <path d="M-60 -200H2240V1140H-60Z" fill="#9DB48E"/>
  ${BLOCKS.map(block).join('')}
  ${shape(YARD, '#D8CFB4', [lin('#A89A74', 1650, 0, 2050, 0, 0.6), rad('#EFE7CE', 1900, 300, 260, 170, 0.7)])}
  <path d="${LANE}" stroke="${INK.laneD}" stroke-width="50" fill="none"/><path d="${LANE}" stroke="${INK.lane}" stroke-width="40" fill="none"/><path d="${LANE}" stroke="#B9BE93" stroke-width="9" stroke-dasharray="310 7 190 12 420 5" stroke-linecap="round" fill="none"/>
  <path d="M1624 330C1700 320 1740 318 1800 318" stroke="${INK.lane}" stroke-width="44" fill="none"/>`

const crown = (seed) => {
  const r = rng(seed)
  const ring = (R, n, wob) => spline(Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283, q = R * (1 - wob + r() * wob * 2); return [Math.cos(a) * q, Math.sin(a) * q] }), true, 0.95)
  return ring(50, 13, 0.1)
}
const CROWNS = [3, 7, 11].map(crown)
const LEAF = [['#6F8F6C', '#46664F', '#A9BE8E'], ['#7E9C72', '#527258', '#B9C897'], ['#5F8064', '#3B5A47', '#94AE82']]
const tree = (x, y, r, i) => {
  const [base, dark, light] = LEAF[i % 3], k = f(r / 50)
  return `<g transform="translate(${Math.round(x)} ${Math.round(y)}) scale(${k})">${shape(CROWNS[i % 3], base, [lin(dark, -50, 34, 16, -14, 0.95), rad(light, 18, -20, 26, 22, 0.95)])}</g>`
}
const shade = (x, y, r) => `M${Math.round(x)} ${Math.round(y - r * 0.72)}L${Math.round(x - r * 1.9)} ${Math.round(y + r * 0.5)}A${Math.round(r)} ${Math.round(r * 0.86)} 0 0 0 ${Math.round(x - r * 1.1)} ${Math.round(y + r * 1.85)}L${Math.round(x + r * 0.55)} ${Math.round(y + r * 0.7)}Z`

// Hedges follow the walls. Along the name they leave it room: a crown or two over its edges, no more.
const HEDGES = [
  [[-20, 312], [430, 292], 7, 30], [[640, 274], [1060, 262], 5, 26], [[1130, 262], [1560, 236], 7, 33],
  [[20, 868], [560, 846], 7, 30], [[700, 838], [1400, 786], 8, 32], [[1500, 300], [1452, 700], 5, 30],
  [[560, -160], [512, 210], 4, 28], [[1704, 560], [1662, 760], 4, 30], [[1180, 962], [2140, 806], 11, 30], [[60, 966], [880, 966], 8, 24],
  [[2140, 90], [2150, 440], 4, 34], [[1740, 26], [2050, 10], 4, 28],
]
const woods = () => {
  const r = rng(41), out = []
  for (const [a, b, n, size] of HEDGES) for (let i = 0; i < n; i++) { const [x, y] = mix(a, b, (i + r() * 0.7) / n); out.push([x + (r() - 0.5) * 16, y + (r() - 0.5) * 16, size * (0.66 + r() * 0.72), out.length]) }
  return out
}
// Two that stand on their own, in front of the letters
const ALONE = [[742, 742, 62, 1], [96, 420, 50, 2]]

const roof = (x, y, w, h, a, [lit, dim, line]) => {
  let tiles = ''
  for (let i = 1; i < w / 17; i++) tiles += `M${i * 17} 0V${h}`
  return { shadow: `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0L-58 34V${h + 44}H${w - 58}L${w} ${h}Z"/>`,
    body: `<g transform="translate(${x} ${y}) rotate(${a})">${shape(`M0 0H${w}V${h / 2}H0Z`, lit, [lin(dim, 0, h / 2, 0, -h * 0.1, 0.5)])}${shape(`M0 ${h / 2}H${w}V${h}H0Z`, dim, [lin(line, 0, h, 0, h * 0.4, 0.8)])}<path d="${tiles}" stroke="${line}" stroke-width="2.6" opacity=".45"/><path d="M0 ${h / 2}H${w}" stroke="${lit}" stroke-width="7"/></g>` }
}
const TILE = ['#CC8460', '#AD6644', '#7F4630'], ZINC = ['#C3CBC4', '#98A49E', '#6B7872']
const FARM = [roof(1836, 100, 250, 118, -3, ZINC), roof(1752, 236, 128, 92, 4, TILE), roof(1960, 300, 116, 168, -3, TILE), roof(1764, 396, 62, 40, 4, TILE)]

// Heading in degrees, 0 to the right. The first five are the ones the page tracks.
export const COWS = [[1010, 580, 1, 24], [402, 716, 1, 196], [1330, 480, 1, -128], [196, 600, 1, 72], [1236, 142, 0.95, 158], [640, 408, 0.95, -20], [566, 620, 0.95, 120], [1190, 716, 0.95, -160], [838, 480, 0.92, 60], [1376, 668, 0.95, 100], [880, 76, 0.92, 200], [1836, 640, 0.92, -24], [2010, 590, 0.92, 150], [1470, 1000, 0.9, 170], [330, 130, 0.92, 40], [470, 560, 0.92, -70]]
/** Where a collar sits: the live layer lights it. */
export const collarAt = ([x, y, k, a]) => { const t = (a * Math.PI) / 180; return [Math.round(x + Math.cos(t) * 43 * k), Math.round(y + Math.sin(t) * 43 * k)] }
// Hips, barrel, shoulders, and a wedge of a head: from here it is the hips that say cow
const HIDE = 'M-50 -6C-53 -14 -45 -22 -36 -20C-30 -19 -27 -17 -22 -18C-10 -25 6 -25 16 -19C23 -16 28 -12 35 -9L48 -8V8L35 9C28 12 23 16 16 19C6 25 -10 25 -22 18C-27 17 -30 19 -36 20C-45 22 -53 14 -50 6C-51 3 -51 -3 -50 -6Z'
const COW = `<path d="M-49 0C-58 -2 -60 6 -70 3" stroke="${C.deep}" stroke-width="3.500" fill="none"/><path d="M-68 3l-9 3" stroke="${C.dark}" stroke-width="7" stroke-linecap="round"/>
  <path d="M55 -7C53 -15 57 -21 65 -21M55 7C53 15 57 21 65 21" stroke="${C.horn}" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M51 -7C46 -12 40 -20 45 -23C52 -24 56 -14 57 -8ZM51 7C46 12 40 20 45 23C52 24 56 14 57 8Z" fill="${C.deep}"/>
  ${shape(HIDE, C.coat, [lin(C.deep, 0, 27, 0, 0, 0.95), rad(C.light, 0, -8, 34, 10, 0.95), rad(C.light, -38, -9, 9, 7, 0.95), rad(C.light, -38, 8, 7, 5, 0.7)])}
  ${shape('M48 -8C53 -11 60 -10 64 -7L79 -5C84 -4 84 4 79 5L64 7C60 10 53 11 48 8Z', C.light, [lin(C.deep, 0, 11, 0, -2, 0.8)])}<path d="M78 -4.500C83 -4 83 4 78 4.500Z" fill="${C.muzzle}" stroke="${C.muzzle}" stroke-width="2"/>
  <path d="M43 -11V11" stroke="${C.strap}" stroke-width="8"/><path d="M37 -7h12v14h-12z" fill="#171B18"/>`
const cow = ([x, y, k, a]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${COW}</g>`
const cowShade = ([x, y, k, a]) => `<path transform="translate(${x - 26 * k} ${y + 17 * k}) rotate(${a}) scale(${k})" d="M-50 -16C-24 -26 14 -24 34 -12L80 -7V7L34 12C14 24 -24 26 -50 16Z"/>`

/** What stands on the land, and so on the letters: shadows first. */
export const standing = () => {
  const trees = [...woods(), ...ALONE]
  return `<g fill="${INK.shadow}" opacity=".42"><path d="${trees.map(([x, y, r]) => shade(x, y, r)).join('')}"/>${FARM.map((b) => b.shadow).join('')}${COWS.map(cowShade).join('')}</g>
  ${COWS.map(cow).join('')}${FARM.map((b) => b.body).join('')}${trees.sort((a, b) => a[1] - b[1]).map((t) => tree(...t)).join('')}`
}
