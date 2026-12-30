/**
 * World 3 · a dental clinic's reception at 23:47, window onto Ferrol.
 * Frame 1920 × 1080 in a 2400 × 1240 plate, offset (240, 80).
 */
import { shape, lin, rad, rng, f } from './lib.mjs'
export const W = 2400, H = 1240, OX = 240, OY = 80
const at = (s) => `<g transform="translate(${OX} ${OY})">${s}</g>`
const L = -240, T = -80, R = 2160, B = 1160
const NIGHT = { wall: '#2C3850', wallD: '#1B2335', wallL: '#4A5C7E', floor: '#151B29', frame: '#55658A', desk: '#3A4967', deskD: '#212B40', deskL: '#5F749B', top: '#8093B8', obj: '#141926', lamp: '#F3C878' }
export const MORNING = { wall: '#DDE5E6', wallD: '#A9BABF', wallL: '#F4F7F3', floor: '#A7B2AE', frame: '#F4F3EA', desk: '#8FA9AE', deskD: '#5F7C83', deskL: '#B9CDCF', top: '#E9EEE9', obj: '#2C3B40', lamp: '#F3C878' }

export const outside = (N = NIGHT) => at(`
  <linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C1424"/><stop offset="1" stop-color="#2E4468"/></linearGradient>
  <rect x="${L}" y="${T}" width="1300" height="900" fill="url(#nsky)"/>${lin('#6C86AE', 0, 720, 0, 460, 0.5, [L, T, 1300, 900])}
  ${(() => { const r = rng(3); let s = ''; for (let i = 0; i < 40; i++) s += `<circle cx="${f(L + r() * 1200)}" cy="${f(T + r() * 420)}" r="${f(1 + r() * 1.8)}" fill="#E9EEF6" opacity="${f(0.4 + r() * 0.6)}"/>`; return s })()}
  <g fill="#0B1220"><path d="M250 640V214H292V640ZM640 640V214H682V640ZM196 176H760V220H196ZM430 220h84v46h-84ZM466 266h12v120h-12zM452 386h40v24h-40z"/><path d="M250 420L292 380M640 420L682 380M250 520L292 480M640 520L682 480" stroke="#0B1220" stroke-width="8"/></g>
  <circle cx="204" cy="170" r="5" fill="#D8563C"/><circle cx="752" cy="170" r="5" fill="#D8563C"/>
  ${(() => { const r = rng(8); let s = '', w = ''; for (let x = L; x < 1040; ) { const bw = 40 + r() * 70, bh = 60 + r() * 130, y = 700 - bh; s += `<rect x="${f(x)}" y="${f(y)}" width="${f(bw)}" height="${f(bh + 100)}" fill="${r() > 0.5 ? '#101A2C' : '#15213699'.slice(0, 7)}"/>`; for (let wy = y + 14; wy < 690; wy += 22) for (let wx = x + 8; wx < x + bw - 10; wx += 17) if (r() > 0.72) w += `<rect x="${f(wx)}" y="${f(wy)}" width="7" height="10" fill="${r() > 0.2 ? N.lamp : '#9FC0E8'}" opacity="${f(0.55 + r() * 0.45)}"/>`; x += bw } return s + w })()}`)

export const wall = (N = NIGHT) => {
  const win = 'M60 110H820V690H60Z'
  return at(`
  <defs><mask id="nh"><rect x="${L}" y="${T - 120}" width="2400" height="1360" fill="#fff"/><path d="${win}" fill="#000"/></mask></defs>
  <g mask="url(#nh)"><rect x="${L}" y="${T - 120}" width="2400" height="1360" fill="${N.wall}"/>${lin(N.wallD, 0, 1000, 0, 300, 0.75)}${lin(N.wallD, R, 0, 1500, 0, 0.8)}</g>
  <path d="M30 80H850V720H30ZM60 110V690H820V110Z" fill="${N.frame}" fill-rule="evenodd"/><path d="M440 110V690" stroke="${N.frame}" stroke-width="18"/>
  <path d="M60 110H820M60 110V690" stroke="${N.wallD}" stroke-width="6"/>${shape('M10 716H870V748H10Z', '#6A7CA2', [lin(N.wallD, 0, 750, 0, 716, 0.9)])}
  <rect x="${L}" y="1010" width="2400" height="${B - 1010}" fill="${N.floor}"/><rect x="${L}" y="996" width="2400" height="16" fill="${N.deskD}"/>
  ${shape(`M40 1160L60 1012H820L980 1160Z`, '#2A3853', [lin(N.floor, 0, 1160, 0, 1010, 0.9)])}`)
}

/** Clock face, centred on (90, 90). The film turns the hands. */
export const clock = () => `<circle cx="94" cy="98" r="84" fill="#0F1524" opacity="0.45"/>${shape('M6 90a84 84 0 1 0 168 0a84 84 0 1 0 -168 0Z', '#C6D0E2', [lin('#6E7F9F', 6, 160, 120, 40, 0.85)])}<circle cx="90" cy="90" r="81" fill="none" stroke="#141926" stroke-width="8"/>${Array.from({ length: 12 }, (_, i) => `<path d="M90 ${i % 3 ? 22 : 20}v${i % 3 ? 9 : 16}" stroke="#141926" stroke-width="${i % 3 ? 4 : 7}" transform="rotate(${i * 30} 90 90)"/>`).join('')}`

export const desk = (N = NIGHT, plant = 0) => at(`
  ${shape(`M980 800H${R}V1060H980Z`, N.desk, [lin(N.deskD, 980, 1060, 1300, 820, 0.95)])}
  ${shape(`M940 764H${R}V802H940Z`, N.top, [lin(N.deskD, 940, 800, 1300, 780, 0.85)])}
  <path d="M1010 850H${R}M1560 850V1060" stroke="${N.deskD}" stroke-width="5"/>
  <path d="M940 806H${R}" stroke="${N.obj}" stroke-width="7" opacity="0.6"/>
  <g transform="translate(${plant} 0)">${shape('M1690 764V640H1770V764Z', '#5D6F94', [lin(N.obj, 1690, 760, 1760, 660, 0.9)])}
  ${[[-34, 170, 30], [-12, 210, 26], [14, 220, 24], [36, 176, 30], [2, 150, 34]].map(([a, h, w], i) => `<g transform="translate(1730 650) rotate(${a})">${shape(`M0 0C-${w} -${h * 0.4} -${w * 0.7} -${h * 0.8} 0 -${h}C${w * 0.7} -${h * 0.8} ${w} -${h * 0.4} 0 0Z`, i % 2 ? '#3E6457' : '#335448', [lin('#1A2F2A', -w, 0, w * 0.4, -h * 0.5, 0.95)])}</g>`).join('')}</g>
  ${plant ? '' : shape('M1880 764V744H2060V764Z', '#A5573F', [lin('#5C2A1E', 1880, 764, 2000, 750, 0.9)])}${plant ? '' : shape('M1896 744V726H2040V744Z', '#C9B98F', [lin('#7C6C49', 1896, 744, 2000, 730, 0.9)])}
  ${shape('M1070 764a34 10 0 0 1 68 0Z', N.obj)}<path d="M1104 758v-20" stroke="${N.obj}" stroke-width="8"/>${shape('M1074 742a30 26 0 0 1 60 0Z', '#C7A54A', [lin('#6A5317', 1074, 742, 1120, 720, 0.9)])}`)

/** The phone on its stand. Local 240 × 420, screen left blank for the film to light. */
export const phone = (N = NIGHT) => `${shape('M70 420L96 330H144L170 420Z', N.obj, [])}<rect x="48" y="6" width="144" height="352" rx="24" fill="#0B0F19"/><rect x="50" y="8" width="140" height="348" rx="22" fill="none" stroke="#5F749B" stroke-width="2.5" opacity="0.8"/>`

/** Waiting-room chairs, close to the lens. */
export const chairs = () => at(`${[-120, 210, 540].map((x) => `<g transform="translate(${x} 0)">
  ${shape('M20 830C20 806 34 796 56 796H224C246 796 260 806 260 830V980H20Z', '#1D2740', [rad('#4C6089', 200, 806, 130, 50, 0.85)])}
  ${shape('M0 966H280a18 18 0 0 1 18 18v32a18 18 0 0 1 -18 18H0a18 18 0 0 1 -18 -18v-32a18 18 0 0 1 18 -18Z', '#18213A', [lin('#3B4C70', 0, 960, 0, 1010, 0.8)])}<path d="M24 1034v130M256 1034v130" stroke="#0D1322" stroke-width="14"/></g>`).join('')}`)

/** The same window at nine in the morning. */
export const outsideDay = () => at(`
  <linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9DCDD"/><stop offset="1" stop-color="#F3EBD6"/></linearGradient>
  <rect x="${L}" y="${T}" width="1300" height="900" fill="url(#dsky)"/>${lin('#F7E2B4', 0, 720, 0, 380, 0.6, [L, T, 1300, 900])}
  <g fill="#7E979C"><path d="M250 640V214H292V640ZM640 640V214H682V640ZM196 176H760V220H196ZM430 220h84v46h-84ZM466 266h12v120h-12zM452 386h40v24h-40z"/></g>
  ${(() => { const r = rng(8); let s = '', w = ''; for (let x = L; x < 1040; ) { const bw = 40 + r() * 70, bh = 60 + r() * 130, y = 700 - bh; s += `<rect x="${f(x)}" y="${f(y)}" width="${f(bw)}" height="${f(bh + 100)}" fill="${['#B9C6C4', '#D9D6C8', '#C9CFC6', '#D0B7A0'][Math.floor(r() * 4)]}"/>`; for (let wy = y + 14; wy < 690; wy += 22) for (let wx = x + 8; wx < x + bw - 10; wx += 17) if (r() > 0.3) w += `<rect x="${f(wx)}" y="${f(wy)}" width="7" height="10" fill="#7E979C" opacity="0.7"/>`; x += bw } return s + w })()}`)

/** The day's page on the wall behind the desk. Local 420 × 520. */
export const agenda = () => `<rect x="14" y="18" width="400" height="496" fill="#5F7C83" opacity="0.45"/>${shape('M4 6H404V506H4Z', '#F8F5EA', [lin('#D6CDB2', 0, 506, 220, 260, 0.55)])}<path d="M4 6H404V58H4Z" fill="#3F8C86"/><path d="M70 0v24M338 0v24" stroke="#2C3B40" stroke-width="10" stroke-linecap="round"/>
  ${['10:00', '10:30', '11:00', '11:30'].map((t, i) => `<text x="34" y="${132 + i * 104}" font-family="Spline" font-weight="500" font-size="38" fill="${i === 1 ? '#262B26' : '#9BA39B'}">${t}</text><path d="M34 ${160 + i * 104}H374" stroke="#D3CCB6" stroke-width="3"/>`).join('')}
  <text x="206" y="236" font-family="Spline" font-weight="500" font-size="31" fill="#262B26">limpieza</text>`
