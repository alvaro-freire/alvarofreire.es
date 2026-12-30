/** Trees, buildings and grass, shared by the pasture and the farmer's shot. */
import { shape, lin, rad, f, rng, spline } from './lib.mjs'

export const oak = (x, y, s, [base, dark, light] = ['#6F8B74', '#4B6854', '#A5B99A'], seed = 1) => {
  const r = rng(seed * 97)
  const blobs = [[0, -92, 58], [-52, -66, 46], [50, -70, 48], [-22, -124, 42], [30, -122, 40], [-78, -44, 30], [78, -46, 32]]
  let out = `<path d="M-7 0C-4 -30 -10 -44 -26 -62M7 0C4 -30 12 -46 30 -60M0 4V-70" stroke="${dark}" stroke-width="13" fill="none" stroke-linecap="round"/>`
  for (const [bx, by, br] of blobs) {
    const pts = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 6.283, q = br * (0.9 + r() * 0.2); return [bx + Math.cos(a) * q, by + Math.sin(a) * q * 0.88] })
    out += shape(spline(pts, true, 0.9), base, [lin(dark, bx - br, by + br, bx + br * 0.3, by - br * 0.4, 0.95), rad(light, bx + br * 0.4, by - br * 0.45, br * 0.7, br * 0.5, 0.9)])
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">${out}</g>`
}

export const poplar = (x, y, s, [base, dark, light] = ['#7E9A83', '#587561', '#B4C6A6'], lean = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${lean})"><path d="M0 0V-40" stroke="${dark}" stroke-width="7"/>${shape('M0 -20C-26 -40 -30 -120 -12 -190C-8 -208 8 -208 12 -190C30 -120 26 -40 0 -20Z', base, [lin(dark, -30, -80, 8, -100, 0.95), rad(light, 14, -140, 16, 60, 0.9)])}</g>`

/** Hórreo: the granary on stilts. Side view, 260 wide, ground at 0. */
export const horreo = (x, y, s, o = {}) => {
  const c = { stone: '#A9AFA2', stoneD: '#767F73', wood: '#8A6A4A', woodD: '#5E4631', roof: '#B7704C', roofD: '#7F4630', ...o }
  let slats = ''
  for (let i = 0; i < 17; i++) slats += `M${-108 + i * 13.5} -122V-66`
  return `<g transform="translate(${x} ${y}) scale(${s})">
  ${[-104, -36, 36, 104].map((px) => `${shape(`M${px - 9} 0L${px - 6} -44H${px + 6}L${px + 9} 0Z`, c.stone, [lin(c.stoneD, px - 10, 0, px + 8, 0, 0.9)])}<rect x="${px - 17}" y="-52" width="34" height="8" rx="2" fill="${c.stoneD}"/>`).join('')}
  ${shape('M-124 -64H124V-54H-124Z', c.stone, [lin(c.stoneD, 0, -50, 0, -64, 0.9)])}
  ${shape('M-116 -126H116V-64H-116Z', c.wood, [lin(c.woodD, -116, -90, 40, -90, 0.9), lin(c.woodD, 0, -126, 0, -104, 0.9)])}
  <path d="${slats}" stroke="${c.woodD}" stroke-width="3" opacity="0.8"/>
  ${shape('M-138 -122L-104 -176H104L138 -122Z', c.roof, [lin(c.roofD, -140, -130, 30, -170, 0.9)])}
  <path d="M-124 -140H124M-114 -156H114" stroke="${c.roofD}" stroke-width="2.4" opacity="0.7"/>
  <path d="M-100 -176v-26M-107 -194h14M100 -176l-6 -20h12z" stroke="${c.stoneD}" stroke-width="5" fill="${c.stoneD}"/></g>`
}

export const house = (x, y, s, { wall = '#E9E4D6', wallD = '#B9B3A0', roof = '#B7704C', roofD = '#7F4630', win = '#5C6A66', chimney = true } = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
  ${chimney ? `<rect x="40" y="-150" width="18" height="40" fill="${wallD}"/>` : ''}
  ${shape('M-90 0V-84H90V0Z', wall, [lin(wallD, -90, 0, 50, 0, 0.9)])}
  ${shape('M-104 -82L-70 -132H70L104 -82Z', roof, [lin(roofD, -100, -90, 40, -130, 0.9)])}
  <rect x="-62" y="-60" width="24" height="26" fill="${win}"/><rect x="-14" y="-60" width="24" height="60" fill="${win}"/><rect x="38" y="-60" width="24" height="26" fill="${win}"/></g>`

/** Tufts of grass in a box. */
export function tufts(seed, n, [x0, y0, x1, y1], h, colors, w = 3) {
  const r = rng(seed)
  const d = colors.map(() => '')
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), size = h * (0.55 + r() * 0.9) * (0.6 + 0.4 * (y - y0) / (y1 - y0 || 1)), c = Math.floor(r() * colors.length)
    // Three blades from one root, in steps of an eighth: equal tufts are equal
    // text, which is what makes a meadow compress
    const k = Math.max(1, Math.round((size / h) * 8)) * h / 8
    d[c] += `M${Math.round(x)} ${Math.round(y)}q${f(-k * 0.1)} ${f(-k * 0.5)} ${f(-k * 0.32)} ${f(-k * 0.8)}m${f(k * 0.32)} ${f(k * 0.8)}q0 ${f(-k * 0.6)} ${f(k * 0.06)} ${f(-k)}m${f(-k * 0.06)} ${f(k)}q${f(k * 0.1)} ${f(-k * 0.45)} ${f(k * 0.36)} ${f(-k * 0.72)}`
  }
  return d.map((p, i) => `<path d="${p}" stroke="${colors[i]}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`).join('')
}

/** Dry-stone wall along a polyline of top points. */
export function drywall(seed, pts, h, [a, b, c]) {
  const r = rng(seed)
  let out = ''
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]
    for (let row = 0; row < 3; row++) {
      let x = x0 - r() * 10
      while (x < x1) {
        const w = h * (0.45 + r() * 0.5), t = (x - x0) / (x1 - x0), y = y0 + (y1 - y0) * t + (h / 3) * row
        out += `<rect x="${f(x)}" y="${f(y)}" width="${f(w - 1.6)}" height="${f(h / 3 - 1.4)}" rx="${f(h * 0.09)}" fill="${[a, b, c][Math.floor(r() * 3)]}"/>`
        x += w
      }
    }
  }
  return out
}
