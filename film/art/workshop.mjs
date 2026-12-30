/**
 * The assembly bench in Abadín, where collars are put together. Not in the
 * film: it belongs to the CoWtrol chapter of the website. Frame 1920 × 1080
 * in a 2400 × 1240 plate, offset (240, 80), like the other rooms.
 */
import { shape, lin, rad, rng, f } from './lib.mjs'
export const W = 2400, H = 1240, OX = 240, OY = 80
const at = (s) => `<g transform="translate(${OX} ${OY})">${s}</g>`
const L = -240, T = -80, R = 2160, B = 1160
const K = {
  wall: '#E4DFD0', wallD: '#B9B29D', board: '#D3BB8F', boardD: '#9E7F4F', boardL: '#EBDAB6', hole: '#8A6D42',
  wood: '#B98A58', woodD: '#7E5833', woodL: '#DDB585', strap: '#343D37', strapL: '#566058', unit: '#3A443C', unitD: '#1C231E', unitL: '#6B7A6E',
  steel: '#AEBBB8', steelD: '#66736F', red: '#B9503C', redD: '#7A2D20', card: '#C99F69', cardD: '#8D683A', cardL: '#E3C498', lamp: '#2F5A43', lampD: '#1B3A2A', lampL: '#7BA187', ink: '#262B26',
}

export const wall = () => {
  let holes = ''
  for (let y = 72; y < 640; y += 44) for (let x = 560; x < 2150; x += 44) holes += `M${x} ${y}h0`
  return at(`
  <defs><mask id="wh"><rect x="${L}" y="${T}" width="2400" height="1240" fill="#fff"/><path d="M60 60H420V500H60Z" fill="#000"/></mask></defs>
  <g mask="url(#wh)"><rect x="${L}" y="${T}" width="2400" height="1240" fill="${K.wall}"/>${lin(K.wallD, 0, 1000, 0, 260, 0.7)}${lin('#FFFAEC', L, 0, 700, 300, 0.7)}</g>
  <path d="M36 36H444V524H36ZM60 60V500H420V60Z" fill="#F2F0E4" fill-rule="evenodd"/><path d="M240 60V500M60 280H420" stroke="#F2F0E4" stroke-width="12"/><path d="M60 60H420M60 60V500" stroke="#B9BFB0" stroke-width="5"/>
  ${shape('M20 524H460V548H20Z', '#E2E0D0', [lin('#A9AC9C', 0, 550, 0, 526, 0.9)])}
  ${shape(`M516 28H${R}V676H516Z`, K.board, [lin(K.boardD, 516, 676, 900, 300, 0.75), rad(K.boardL, 1300, 160, 700, 240, 0.8)])}
  <path d="${holes}" stroke="${K.hole}" stroke-width="9" stroke-linecap="round" opacity="0.55"/>
  <path d="M516 28H${R}M516 676H${R}M516 28V676" stroke="${K.boardD}" stroke-width="9" fill="none"/>`)
}

const driver = (x, c, cd, len = 120) => `${shape(`M${x - 15} 108a15 15 0 0 1 30 0V206a15 15 0 0 1 -30 0Z`, c, [lin(cd, x - 16, 200, x + 14, 150, 0.95)])}<path d="M${x} 220V${220 + len}" stroke="${K.steelD}" stroke-width="9"/><path d="M${x} ${212 + len}v16" stroke="${K.steel}" stroke-width="13"/>`
/** What hangs from the board, in front of the lettering. */
export const tools = () => at(`
  ${driver(1800, K.red, K.redD)}${driver(1868, K.lamp, K.lampD, 96)}
  <g transform="translate(1990 96)">${shape('M-34 0C-40 60 -26 110 -10 138L-40 262C-46 290 -18 296 -12 272L10 160L32 272C38 296 66 290 60 262L30 138C46 110 60 60 54 0L24 0L20 84L0 84L-4 0Z', K.steel, [lin(K.steelD, -40, 200, 40, 60, 0.95)])}${shape('M-24 176L-40 262C-46 290 -18 296 -12 272L6 190ZM44 176L60 262C66 290 38 296 32 272L14 190Z', K.red, [lin(K.redD, -40, 290, 40, 200, 0.95)])}<circle cx="10" cy="128" r="11" fill="${K.steelD}"/></g>
  <path d="M1990 96v-22" stroke="${K.steelD}" stroke-width="8"/><path d="M1800 108v-20M1868 108v-20" stroke="${K.steelD}" stroke-width="8"/>`)

/** One collar lying on the bench, closed on its first hole: the loop seen from a little above, base at (0, 0). */
export const collar = (x, y, s = 1) => {
  const X = 128, Y = 40, top = -84, foot = -36 // the loop: two ellipses, the strap between them
  const stitch = (dy) => `M${-X + 6} ${top + dy}A${X - 4} ${Y} 0 0 0 ${X - 6} ${top + dy}`
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="14" cy="0" rx="150" ry="12" fill="#4A3017" opacity="0.6"/><ellipse cx="0" cy="${foot}" rx="${X}" ry="${Y}" fill="#5E3F22"/>
  ${shape(`M${-X} ${top}A${X} ${Y} 0 0 1 ${X} ${top}V${foot}A${X} ${Y} 0 0 0 ${-X} ${foot}Z`, '#151A16', [lin('#6B756B', -X, -90, 60, -90, 0.8)])}
  ${shape('M86 -64C122 -74 152 -62 172 -34C182 -20 188 -8 184 0C176 8 160 6 148 2C130 -4 108 -8 90 -8Z', K.strap, [lin('#121612', 90, 8, 140, -44, 0.9), rad(K.strapL, 146, -52, 34, 16, 0.95)])}
  <path d="M124 -38l8 3M141 -28l7 5M155 -15l6 6" stroke="#0E120F" stroke-width="9" stroke-linecap="round"/>
  ${shape(`M${-X} ${top}A${X} ${Y} 0 0 0 ${X} ${top}V${foot}A${X} ${Y} 0 0 1 ${-X} ${foot}Z`, K.strap, [lin('#121612', -X, -20, 0, -50, 0.95), lin(K.strapL, X, -90, 30, -40, 0.75), rad(K.strapL, -96, -66, 40, 12, 0.6)])}
  <path d="${stitch(8)}${stitch(foot - top - 8)}" fill="none" stroke="${K.strapL}" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="M76 -72h28v66h-28z" transform="rotate(-9 90 -39)" fill="none" stroke="${K.steel}" stroke-width="9" stroke-linejoin="round"/><path d="M88 -38l26 -6" stroke="${K.steel}" stroke-width="8" stroke-linecap="round"/>
  ${shape('M-48 -86H48a12 12 0 0 1 12 12v60a22 22 0 0 1 -22 22H-38a22 22 0 0 1 -22 -22v-60a12 12 0 0 1 12 -12Z', K.unit, [lin(K.unitD, -62, 14, 20, -52, 0.95), rad(K.unitL, 34, -80, 56, 36, 0.95)])}
  <path d="M-42 -74H42" stroke="${K.unitL}" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-36" r="17" fill="#141814"/></g>`
}

/** Collars left to right; the site lights them one by one. */
export const COLLARS = [[660, 806, 1.02], [956, 808, 1.06], [1262, 810, 1.1]]
export const bench = () => {
  const r = rng(31)
  const bins = [K.red, K.lamp, '#C7A54A'].map((c, i) => { const x = 1490 + i * 128; let s = ''; for (let k = 0; k < 14; k++) s += `<circle cx="${f(x + 16 + r() * 84)}" cy="${f(716 - r() * 12)}" r="7" fill="${r() > 0.5 ? K.steel : K.steelD}"/>`; return s + shape(`M${x} 716H${x + 116}L${x + 106} 796H${x + 10}Z`, c, [lin(K.ink, x, 800, x + 80, 730, 0.75)]) }).join('')
  return at(`
  ${shape(`M${L} 830H${R}V${B}H${L}Z`, '#8A6440', [lin('#4A3017', 0, B, 0, 840, 0.95)])}
  <path d="M430 860V${B}M1010 860V${B}M1590 860V${B}" stroke="#4A3017" stroke-width="6"/>${[620, 1200, 1780].map((x) => `<path d="M${x} 900h200" stroke="${K.steel}" stroke-width="14" stroke-linecap="round"/>`).join('')}
  ${shape(`M${L} 790H${R}V840H${L}Z`, K.wood, [lin(K.woodD, 0, 842, 0, 800, 0.95), lin(K.woodL, 900, 790, 200, 830, 0.8)])}
  <g transform="translate(90 0)">${shape('M20 560H400V792H20Z', K.card, [lin(K.cardD, 20, 800, 330, 600, 0.95), rad(K.cardL, 370, 580, 150, 100, 0.8)])}${shape('M20 560L-50 612L-26 640L40 592ZM400 560L470 616L446 640L384 594Z', K.cardL, [lin(K.cardD, 0, 640, 0, 560, 0.7)])}
  <path d="M96 566C84 470 190 446 214 566M196 566C200 440 330 450 322 566" stroke="${K.strap}" stroke-width="27" fill="none"/><path d="M96 566C84 470 190 446 214 566M196 566C200 440 330 450 322 566" stroke="${K.strapL}" stroke-width="3" stroke-dasharray="11 9" fill="none"/>
  ${shape('M20 560H400V596H20Z', K.card, [lin(K.cardD, 20, 600, 260, 570, 0.8)])}<path d="M210 600V792" stroke="${K.cardD}" stroke-width="22" opacity="0.35"/></g>
  ${COLLARS.map((c) => collar(...c)).join('')}${bins}
  <g transform="translate(2120 0)">${shape('M-90 796C-90 770 -40 764 0 764C40 764 90 770 90 796Z', K.lamp, [lin(K.lampD, -90, 800, 40, 770, 0.95)])}<path d="M0 768L-92 520L-250 380" stroke="${K.lampD}" stroke-width="17" fill="none" stroke-linejoin="round"/><circle cx="-92" cy="520" r="17" fill="${K.lamp}"/>
  <g transform="translate(-262 372) rotate(24)">${shape('M-40 -34H40C50 20 92 60 106 96H-106C-92 60 -50 20 -40 -34Z', K.lamp, [lin(K.lampD, -100, 100, 60, 0, 0.95), rad(K.lampL, 50, 0, 40, 50, 0.95)])}<path d="M-98 98H98" stroke="#FCE3AC" stroke-width="11" stroke-linecap="round"/></g></g>`)
}
