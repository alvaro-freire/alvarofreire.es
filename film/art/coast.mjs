/**
 * The headland at A Coruña: the Atlantic, the Torre de Hércules and people
 * sitting on the grass looking at it. Website only (home, The Atlantic
 * Community). Frame 2160 × 1080. Back: sky and open sea. Front: the water
 * the name stands in, the hill, the tower, the people.
 */
import { shape, lin, rad, f, rng, spline } from './lib.mjs'
import { person } from './office.mjs'

export const COAST = [0, 0, 2160, 1080]
/** Foot of the tower's door, and the way up to it: where the track goes. */
export const TOWER = [1560, 690]
/** Where it sets: the same day that rises behind the turbines ends here. */
const SUN = 1090
const SEA = { far: '#9DBEC2', mid: '#6FA3AC', near: '#4C8792', deep: '#2F6572', foam: '#EAF1EA' }
const STONE = { a: '#D9C7A2', d: '#8F7A56', l: '#F3E7C8', line: '#A38C63' }
const GRASS = { a: '#7FA06A', d: '#3F6A47', l: '#B4C98C', near: '#4F7F54', nearD: '#24482F' }

export const sky = () => `<linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6DAD9"/><stop offset=".34" stop-color="#EBE6D0"/><stop offset=".68" stop-color="#F7D79E"/></linearGradient><path d="M0 0H2160V640H0Z" fill="url(#csky)"/>
  <radialGradient id="cs_g"><stop offset=".3" stop-color="#FBE3A9" stop-opacity=".8"/><stop offset="1" stop-color="#FBE3A9" stop-opacity="0"/></radialGradient><circle cx="${SUN}" cy="428" r="420" fill="url(#cs_g)"/>${shape(`M${SUN - 150} 428a150 150 0 0 1 300 0V470H${SUN - 150}Z`, '#F2B45E', [rad('#F9D58F', SUN + 30, 330, 130, 80, 0.9)])}
  <path d="M120 150c90 -16 210 -18 330 -6c70 8 130 4 190 -4c-70 28 -160 34 -250 26c-100 -8 -190 -4 -270 -16ZM1680 96c70 -14 180 -14 260 -4c60 6 110 2 160 -6c-60 26 -140 30 -210 24c-80 -6 -150 -2 -210 -14ZM880 232c60 -10 130 -10 190 -2c40 4 80 2 110 -4c-50 18 -110 20 -160 16c-54 -4 -100 -2 -140 -10Z" fill="#FBF7EA" opacity=".9"/>`

const swell = (y, amp, step, seed) => { const r = rng(seed); const pts = []; for (let x = -60; x <= 2420; x += step) pts.push([x, y + (r() - 0.5) * amp]); return spline(pts, false, 1) }
const glint = (seed, n, y0, y1, w, color, x1 = 2160) => { const r = rng(seed); let d = ''; for (let i = 0; i < n; i++) { const v = r(); d += `M${f(r() * x1)} ${f(y0 + v * (y1 - y0))}h${f(w * (0.35 + v * 0.9))}` } return `<path d="${d}" stroke="${color}" stroke-width="4" stroke-linecap="round" fill="none"/>` }

/** Its reflection, broken by the swell, narrower the closer it gets. */
const sunset = () => { const r = rng(5); let d = ''; for (let i = 0; i < 26; i++) { const y = 448 + i * 5.6, w = (150 - i * 3.6) * (0.35 + r() * 0.75); d += `M${f(SUN - w + (r() - 0.5) * 60)} ${f(y)}h${f(w * 2)}` } return `<path d="${d}" stroke="#F9D08A" stroke-width="4" stroke-linecap="round" fill="none"/>` }

export const farSea = (hour) => `${shape('M0 440H2160V900H0Z', SEA.far, [lin(SEA.mid, 0, 760, 0, 440, 0.95), lin('#F8E2B6', 0, 440, 0, 500, 0.8)])}${glint(3, 60, 452, 560, 90, '#D7E6E0')}${hour === 'day' ? sunset() : ''}
  <g transform="translate(1630 0)"><path d="M250 436h26l8 -14h36l10 14h44l-10 12h-104z" fill="#7E8F86"/><path d="M292 422v-14h16v14z" fill="#B9503C"/></g>`

/** The water in front of the letters. */
export const nearSea = () => `
  ${shape(`${swell(596, 26, 180, 21)}V1080H-60Z`, SEA.mid, [lin(SEA.near, 0, 760, 0, 600, 0.95)])}<path d="${swell(596, 26, 180, 21)}" stroke="${SEA.foam}" stroke-width="7" fill="none" opacity=".85"/>
  ${glint(7, 34, 618, 690, 120, '#A9CCCB')}
  ${shape(`${swell(690, 30, 220, 34)}V1080H-60Z`, SEA.near, [lin(SEA.deep, 0, 860, 0, 700, 0.95)])}<path d="${swell(690, 30, 220, 34)}" stroke="${SEA.foam}" stroke-width="6" fill="none" opacity=".6"/>
  ${glint(11, 22, 716, 800, 150, '#7FB0B4')}`

const HILL = 'M900 1000C980 960 1040 806 1150 776C1220 752 1300 742 1380 716C1460 690 1500 684 1570 686C1680 690 1760 720 1850 742C1960 768 2070 776 2200 780V1100H900Z'
export const hill = () => {
  const r = rng(9)
  let rocks = ''
  for (const [x, y, w, h] of [[1000, 900, 130, 80], [1076, 846, 104, 66], [930, 948, 150, 70], [1130, 800, 74, 40]]) rocks += shape(`M${x} ${y + h}L${x + w * 0.1} ${y + h * 0.3}L${x + w * 0.42} ${y}L${x + w * 0.8} ${y + h * 0.18}L${x + w} ${y + h}Z`, '#8A8F88', [lin('#4A524E', x, y + h, x + w * 0.8, y, 0.95)])
  // Left and right edge of the path at a height, so that nothing grows on it
  const way = (y) => { const at = (pts) => { const i = Math.max(1, pts.findIndex(([v]) => v >= y)), [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]) }; return [at([[780, 1540], [820, 1460], [850, 1370], [880, 1285], [930, 1240]]), at([[780, 1640], [820, 1590], [850, 1555], [880, 1520], [930, 1470]])] }
  let tufts = ''
  for (let i = 0; i < 60; i++) { const x = 1180 + r() * 960, y = 790 + r() * 120, d = `M${f(x)} ${f(y)}l${f((r() - 0.5) * 8)} -${f(9 + r() * 9)}`, [a, b] = way(y); if (x < a - 12 || x > b + 12) tufts += d }
  return `${rocks}${shape(HILL, GRASS.a, [lin(GRASS.d, 1010, 1040, 1420, 720, 0.95), rad(GRASS.l, 1700, 730, 330, 60, 0.95)])}
  ${shape('M1548 690C1520 730 1580 760 1520 800C1450 846 1296 868 1254 926C1244 940 1240 956 1240 1100H1424C1418 960 1430 944 1480 908C1560 854 1640 830 1624 780C1612 744 1586 726 1592 690Z', '#E5D8B8')}
  <path d="${tufts}" stroke="${GRASS.d}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`
}

/** Torre de Hércules: the square shaft, the ledge that winds up it, the two turrets. */
export const tower = () => {
  const x0 = 1470, x1 = 1650, top = 226, foot = 700
  const win = (x, y, w = 20, h = 34) => `<path d="M${x - w / 2 - 5} ${y - 6}h${w + 10}v${h + 12}h-${w + 10}z" fill="${STONE.l}"/><path d="M${x - w / 2} ${y}h${w}v${h}h-${w}z" fill="#4A4636"/>`
  let courses = ''
  for (let y = top + 34; y < foot - 10; y += 22) courses += `M${x0 + 4} ${y}H${x1 - 4}`
  const ledge = [[foot - 62, foot - 128], [foot - 150, foot - 216], [foot - 238, foot - 304], [foot - 326, foot - 392]].map(([a, b]) => `<path d="M${x0} ${a}L${x1} ${b}V${b + 13}L${x0} ${a + 13}Z" fill="${STONE.l}"/><path d="M${x0} ${a + 13}L${x1} ${b + 13}" stroke="${STONE.d}" stroke-width="5"/>`).join('')
  return `<path d="M1500 700H1676C1760 716 1870 744 1960 772C1880 778 1760 762 1660 736C1590 720 1530 712 1500 706Z" fill="${GRASS.d}" opacity=".7"/>
  ${shape(`M${x0 - 34} 672H${x1 + 34}V706H${x0 - 34}Z`, '#C9B78F', [lin(STONE.d, x1 + 34, 706, x0 + 40, 676, 0.95)])}
  ${shape(`M${x0} ${top}H${x1}V676H${x0}Z`, STONE.a, [lin(STONE.d, x1 + 10, 480, x1 - 130, 500, 0.95), rad(STONE.l, x0 + 14, 420, 60, 250, 0.9)])}
  <path d="${courses}" stroke="${STONE.line}" stroke-width="2" opacity=".5"/>${ledge}
  ${win(1520, 282)}${win(1560, 282)}${win(1600, 282)}${win(1540, 372)}${win(1584, 350)}${win(1530, 466)}${win(1592, 440)}${win(1540, 556)}${win(1596, 530)}
  <path d="M1546 676v-44a16 16 0 0 1 32 0v44z" fill="#4A4636"/>
  ${shape(`M${x0 - 10} ${top - 4}H${x1 + 10}V${top + 18}H${x0 - 10}Z`, STONE.l, [lin(STONE.d, x1, top + 20, x1 - 130, top - 4, 0.7)])}<path d="M${x0 - 4} ${top - 22}h12v18h-12zM${x1 - 8} ${top - 22}h12v18h-12z" fill="${STONE.a}"/>
  ${shape(`M1508 ${top - 4}V${top - 74}H1612V${top - 4}Z`, STONE.a, [lin(STONE.d, 1620, top, 1526, top - 40, 0.95)])}<path d="M1500 ${top - 82}H1620V${top - 70}H1500Z" fill="${STONE.l}"/>${win(1560, top - 54, 16, 28)}
  ${shape(`M1526 ${top - 82}V${top - 124}H1594V${top - 82}Z`, STONE.a, [lin(STONE.d, 1600, top - 80, 1536, top - 110, 0.95)])}<path d="M1520 ${top - 132}H1600V${top - 122}H1520Z" fill="${STONE.l}"/>
  <path d="M1538 ${top - 132}V${top - 164}H1582V${top - 132}Z" fill="#FCE3AC"/><path d="M1538 ${top - 132}V${top - 164}M1553 ${top - 132}V${top - 164}M1567 ${top - 132}V${top - 164}M1582 ${top - 132}V${top - 164}" stroke="#4A4636" stroke-width="4"/>
  ${shape(`M1530 ${top - 162}C1534 ${top - 196} 1586 ${top - 196} 1590 ${top - 162}Z`, '#5B6B60', [lin('#2A332C', 1590, top - 160, 1540, top - 190, 0.95)])}<path d="M1560 ${top - 188}V${top - 214}" stroke="#4A4636" stroke-width="5"/>`
}
export const LAMP = [1560, 80]

/** The slope closest to you, with the end of the path. */
export const slope = () => {
  const r = rng(28)
  let blades = ''
  for (let i = 0; i < 150; i++) { const x = r() * 2160, y = 948 + r() * 120; if (x < 1130 || x > 1500) blades += `M${f(x)} ${f(y)}l${f((r() - 0.5) * 12)} -${f(14 + r() * 16)}` }
  return `<path d="M1257 921C1236 950 1190 1010 1150 1110H1500C1470 1050 1430 990 1458 925Z" fill="#E5D8B8"/>${lin('#A8936A', 1200, 1110, 1330, 980, 0.8, [1100, 900, 460, 200])}
  ${shape('M-20 884C160 862 420 868 640 888C820 904 960 920 1080 936C1190 950 1246 974 1236 1024C1230 1056 1200 1080 1180 1110H-20Z', GRASS.near, [lin(GRASS.nearD, 0, 1090, 0, 890, 0.95), rad(GRASS.a, 420, 890, 420, 40, 0.8)])}${shape('M1470 1110C1440 1070 1424 1040 1436 1006C1452 968 1520 960 1620 956C1820 950 2000 938 2180 920V1110Z', GRASS.near, [lin(GRASS.nearD, 0, 1100, 0, 930, 0.95)])}
  <path d="${blades}" stroke="${GRASS.a}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`
}

/** Who is sitting on it. */
export const people = () => {
  const r = rng(7)
  // Each lit from the side the sun is on
  const at = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${x > SUN + 60 ? -k : k} ${k})">${person(r)}</g>`
  const back = [[226, 0.5], [364, 0.52], [566, 0.5], [700, 0.53], [842, 0.5]].map(([x, k], i) => at(x, 960 + (i % 2) * 6, k)).join('')
  const front = [[90, 0.86], [330, 0.9], [596, 0.86], [850, 0.9], [1100, 0.84], [1652, 0.88], [1916, 0.84], [2140, 0.9]].map(([x, k], i) => at(x, 1096 + (i % 3) * 8, k)).join('')
  return back + front
}
