/**
 * World 1 · the valley above Abadín at dawn. One plate per plane; the film
 * moves the camera through them. Plate space: 2800 × 1240, where the 1920 ×
 * 1080 frame sits at (440, 80).
 */
import { shape, lin, rad, rng, f } from './lib.mjs'
import { oak, poplar, horreo, house, tufts, drywall } from './land.mjs'

export const W = 2800, H = 1240, OX = 440, OY = 80
const at = (s) => `<g transform="translate(${OX} ${OY})">${s}</g>`
const L = -440, R = 2360, B = 1160

export const sky = () => at(`
  <linearGradient id="skyg" x1="0" y1="-80" x2="0" y2="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#EDF0EC"/><stop offset="0.45" stop-color="#F1ECDD"/><stop offset="0.8" stop-color="#F4DDB3"/><stop offset="1" stop-color="#F2CC98"/></linearGradient>
  <rect x="${L}" y="-80" width="2800" height="1240" fill="url(#skyg)"/>
  ${lin('#FBF4E2', 0, 640, 0, 260, 0.55)}${rad('#F7C983', 1420, 560, 900, 330, 0.75)}
  ${[[60, 210, 620, 26], [300, 262, 420, 16], [1120, 120, 640, 24], [1500, 176, 560, 20], [820, 330, 420, 14]].map(([x, y, w, h]) => `<path d="M${x} ${y}C${x + w * 0.25} ${y - h} ${x + w * 0.45} ${y - h * 1.5} ${x + w * 0.62} ${y - h * 0.9}C${x + w * 0.8} ${y - h * 0.9} ${x + w * 0.92} ${y - h * 0.2} ${x + w} ${y}C${x + w * 0.7} ${y + h * 0.35} ${x + w * 0.3} ${y + h * 0.3} ${x} ${y}Z" fill="#FBF6EA" opacity="0.75"/>`).join('')}`)

export const sun = () => `${shape('M20 210a190 190 0 1 0 380 0a190 190 0 1 0 -380 0Z', '#F6C878', [rad('#FCE7BD', 250, 130, 200, 170, 0.95), lin('#EDA95A', 210, 410, 210, 240, 0.8)])}`

const ridge = `M${L} 640C-300 622 -120 588 40 592C200 596 330 566 480 548C640 530 720 556 880 540C1040 522 1130 474 1290 452C1420 434 1500 452 1640 420C1780 388 1900 372 2040 352C2160 336 2260 340 ${R} 330V${B}H${L}Z`
export const far = () => at(`
  ${shape(`M${L} 560C-200 548 0 520 200 528C420 538 560 500 760 494C980 486 1100 440 1300 420C1500 400 1700 380 1900 340C2060 312 2240 300 ${R} 300V${B}H${L}Z`, '#CFD6CD', [lin('#F3E3C4', 0, 640, 0, 430, 0.8)])}`)

/** Turbine positions in frame space: x, foot y, height. The film spins the rotors. */
export const TURBINES = [[1128, 482, 118], [1262, 460, 128], [1402, 442, 136], [1546, 440, 142], [1700, 408, 150], [1856, 382, 158], [2020, 356, 166], [560, 542, 92], [700, 546, 96]]
/** Where the name rises in the film there are none: letters and blades don't mix. */
export const CLEAR = TURBINES.filter(([x]) => x < 800 || x > 1800)
export const rotorPlate = () => at(TURBINES.map(([x, y, h], i) => `<g transform="translate(${x} ${y - h}) rotate(${(i * 47 + 20) % 120})" fill="#8FA296">${[0, 120, 240].map((a) => `<path transform="rotate(${a})" d="M0 0C2 -${h * 0.2} 3 -${h * 0.4} .6 -${h * 0.56}L-1 -${h * 0.56}C-2.6 -${h * 0.3} -2 -8 0 0Z"/>`).join('')}</g>`).join(''))
export const ridgePlate = (turbines = TURBINES) => at(`
  ${turbines.map(([x, y, h]) => `<path d="M${x - 3.4} ${y + 8}L${x - 1.8} ${y - h}h3.6L${x + 3.4} ${y + 8}Z" fill="#A9B8AE"/><rect x="${x - 4}" y="${y - h - 4}" width="12" height="7" rx="3" fill="#93A499"/>`).join('')}
  ${shape(ridge, '#A9BBAE', [lin('#7F978A', 0, 440, 0, 620, 0.55), lin('#EFE2C6', 0, 760, 0, 560, 0.95), rad('#D9D9BC', 1500, 440, 700, 90, 0.7)])}
  <path d="M${L} 640C-300 622 -120 588 40 592C200 596 330 566 480 548C640 530 720 556 880 540C1040 522 1130 474 1290 452C1420 434 1500 452 1640 420C1780 388 1900 372 2040 352C2160 336 2260 340 ${R} 330" fill="none" stroke="#E6E3C8" stroke-width="3" opacity="0.8"/>`)

const mid = `M${L} 742C-240 716 -60 706 120 720C300 734 420 700 600 680C800 658 900 676 1080 650C1280 620 1420 596 1600 580C1800 562 2000 540 ${R} 520V${B}H${L}Z`
export const midPlate = ({ granary = true } = {}) => {
  // Minifundio: small walled fields running up the hill
  const plots = [
    ['M-60 712L150 722L210 800L-80 806Z', '#93AD8D'], ['M150 722L330 726L420 800L210 800Z', '#A9BC93'], ['M330 726L560 686L700 790L420 800Z', '#86A283'],
    ['M700 670L900 664L980 780L760 790Z', '#B3C198'], ['M900 664L1080 650L1200 770L980 780Z', '#8FAA88'], ['M1080 650L1290 618L1440 750L1200 770Z', '#A3B88F'],
    ['M1290 618L1520 588L1700 730L1440 750Z', '#7F9D7F'], ['M1520 588L1760 566L1960 700L1700 730Z', '#9DB48C'], ['M1760 566L2040 544L2300 680L1960 700Z', '#88A585'],
  ]
  return at(`
  ${shape(mid, '#8CA68A', [lin('#6B8A74', 0, 640, 0, 760, 0.6)])}
  <clipPath id="midc"><path d="${mid}"/></clipPath><g clip-path="url(#midc)">
  ${plots.map(([d, c], i) => shape(d, c, [lin(i % 2 ? '#6F8E74' : '#D7D7AA', 0, 800, 0, 640, 0.75)])).join('')}
  <path d="${plots.map((p) => p[0]).join('')}" fill="none" stroke="#5F7D69" stroke-width="4" stroke-linejoin="round" opacity="0.7"/>
  ${lin('#F1E6CC', 0, 900, 0, 730, 1)}</g>
  ${[[60, 728, 0.62, 1], [150, 730, 0.5, 2], [250, 736, 0.58, 3], [640, 684, 0.46, 1], [742, 682, 0.6, 2], [1090, 654, 0.5, 3], [1180, 644, 0.42, 1]].map(([x, y, s, k]) => oak(x, y, s, ['#7D977D', '#5A7763', '#BCC79F'], k)).join('')}
  ${[1640, 1676, 1706, 1742, 1780, 1812, 1850].map((x, i) => poplar(x, 584 - i * 2.6, 0.62 + (i % 3) * 0.1, ['#7E9A80', '#5B7963', '#C0CBA0'], (i % 2) * 2 - 1)).join('')}
  ${house(470, 712, 0.62, { wall: '#EFE8D6' })}${house(560, 706, 0.42, { wall: '#E4DDC8' })}${granary ? horreo(1400, 622, 0.62) : ''}
  <g transform="translate(958 676) scale(.9)">${shape('M-46 0V-52H20V0Z', '#D9D4C2', [lin('#A6A491', -46, 0, 10, 0, 0.9)])}${shape('M-52 -50L-13 -78L26 -50Z', '#B7704C', [lin('#7F4630', -50, -50, 10, -70, 0.9)])}${shape('M20 0V-92L31 -106L42 -92V0Z', '#D9D4C2', [lin('#A6A491', 20, 0, 40, 0, 0.6)])}<path d="M27 -72v-12a4 4 0 0 1 8 0v12z" fill="#5C6A66"/></g>`)
}

const near = `M${L} 850C-200 816 40 806 260 822C520 842 700 846 900 818C1120 788 1300 772 1500 768C1760 762 2040 744 ${R} 726V${B}H${L}Z`
const nearTop = [[L, 850], [-120, 818], [120, 812], [360, 828], [600, 840], [820, 828], [1040, 800], [1260, 782], [1500, 768], [1760, 760], [2060, 742], [R, 726]]
/** `bare` leaves the grass blades out, for when the plate is out of focus. */
export const nearPlate = ({ bare = false } = {}) => at(`
  ${shape(near, '#5F8166', [lin('#A9BC86', 0, 760, 0, 900, 0.8), lin('#3F6049', 0, 1100, 0, 880, 0.85), rad('#C4CB92', 1560, 800, 700, 70, 0.8)])}
  ${bare ? '' : tufts(21, 260, [L, 846, R, 980], 15, ['#4A6B51', '#87A074', '#3F6049'], 2.2)}
  ${bare ? `<path d="M${nearTop.map(([x, y]) => `${x} ${y - 4}`).join('L')}" stroke="#A3A899" stroke-width="34" fill="none"/>` : drywall(8, nearTop.map(([x, y]) => [x, y - 20]), 32, ['#B8B9A8', '#9FA496', '#868E82'])}
  ${oak(-150, 832, 1.5, ['#5F7F66', '#3E5B49', '#A9B98A'], 11)}${oak(1716, 770, 1.35, ['#64856A', '#416049', '#B5C18E'], 12)}${oak(1900, 766, 1.1, ['#5F7F66', '#3E5B49', '#A9B98A'], 11)}`)

const ground = `M${L} 960C-100 930 260 918 620 926C1000 934 1400 902 1800 892C2020 886 2200 880 ${R} 872V${B}H${L}Z`
export const groundPlate = ({ bare = false } = {}) => {
  const r = rng(77)
  let flowers = ''
  for (let i = 0; i < 90; i++) { const x = L + r() * 2800, y = 960 + r() * 190; if (x < 760 || (y > 1000 && x < 1300)) continue; flowers += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2 + r() * 2.4)}" fill="${r() > 0.4 ? '#F2EBD4' : '#D9C7DE'}"/>` }
  return at(`
  ${shape(ground, '#456A50', [lin('#8AA470', 0, 880, 0, 1010, 0.85), lin('#2C4A39', 0, 1180, 0, 980, 0.95), rad('#B6BF7E', 1300, 910, 760, 50, 0.9)])}
  ${bare ? '' : tufts(31, 420, [L, 930, R, 1160], 30, ['#35563F', '#6D8D5E', '#2C4A39', '#8AA470'], 3) + flowers}`)
}

/** The same meadow going on below the frame: the tall cut sees that far. */
export const turf = () => at(`<path d="M${L} -80H${R}V${B}H${L}Z" fill="#304F3D"/>${lin('#243F30', 0, 700, 0, 0, 0.9)}${tufts(57, 900, [L, -80, R, 330], 32, ['#35563F', '#6D8D5E', '#2C4A39', '#557A56'], 3)}${tufts(58, 700, [L, 200, R, 700], 36, ['#35563F', '#3F6049', '#264233', '#4A6B51'], 3.2)}`)

/** Out-of-focus grass right against the lens. */
export const lensGrass = () => at(`${tufts(41, 120, [L, 1130, R, 1190], 190, ['#233D2F', '#2F5040', '#1D3327'], 11)}`)

/** Two bands of brétema. */
export const fog = (o = 1) => at(`
  <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5EBD4" stop-opacity="0"/><stop offset="0.55" stop-color="#F5EBD4" stop-opacity="${o}"/><stop offset="1" stop-color="#F5EBD4" stop-opacity="0"/></linearGradient>
  <rect x="${L}" y="560" width="2800" height="230" fill="url(#fg)"/>
  ${[[-300, 640, 520, 60], [340, 668, 620, 50], [1100, 612, 560, 58], [1760, 596, 520, 54]].map(([x, y, w, h]) => rad('#FBF4E4', x + w / 2, y + h / 2, w / 2, h, 0.8)).join('')}`)
