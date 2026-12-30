/**
 * World 2 · a restaurant kitchen at noon. Frame 1920 × 1080 inside a
 * 2400 × 1240 plate, offset (240, 80).
 */
import { shape, lin, rad, rng, f } from './lib.mjs'
export const W = 2400, H = 1240, OX = 240, OY = 80
const at = (s) => `<g transform="translate(${OX} ${OY})">${s}</g>`
const L = -240, T = -80, R = 2160, B = 1160
const K = { wall: '#DCE4DF', grout: '#C3CFC9', steel: '#AEBBB8', steelD: '#7B8B89', steelDD: '#55625F', steelL: '#D8E1DD', wood: '#B98A58', woodD: '#7E5833', tin: '#2F5A43', tinD: '#1B3A2A', tinL: '#5C8A6B', paper: '#F7F3E6', ink: '#262B26', tomato: '#C4482F', tomatoD: '#8A2C1C', leaf: '#5C7F54', copper: '#B9714A', copperD: '#7C4327' }

/** What the window shows; the film slides from noon to night behind the frame. */
export const outside = (hour) => {
  const c = { noon: ['#BFD6DA', '#EAF0E4', '#8FB08E', '#6F947A'], dusk: ['#3D4A72', '#E79A6A', '#4A5B5A', '#33443F'], night: ['#0F1826', '#22324A', '#16211F', '#0F1716'] }[hour]
  return `<linearGradient id="o${hour}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><rect width="560" height="400" fill="url(#o${hour})"/>
  ${hour === 'night' ? [[60, 60], [130, 110], [250, 50], [330, 96], [470, 60], [510, 140], [200, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.6 + (i % 3) * 0.7}" fill="#EFE9D8"/>`).join('') : ''}
  ${shape('M0 290C120 260 260 300 360 270C440 250 520 262 560 254V400H0Z', c[2], [lin(c[3], 0, 400, 0, 280, 0.9)])}${shape('M0 340C160 320 300 350 560 316V400H0Z', c[3])}
  ${hour !== 'noon' ? `<rect x="92" y="300" width="7" height="9" fill="#F3C878"/><rect x="108" y="300" width="7" height="9" fill="#F3C878"/><rect x="402" y="282" width="7" height="9" fill="#F3C878"/>` : ''}`
}

export const wall = () => {
  let grout = ''
  for (let y = T; y < 800; y += 62) grout += `M${L} ${y}H${R}`
  for (let y = T, i = 0; y < 800; y += 62, i++) for (let x = L + (i % 2) * 62; x < R; x += 124) grout += `M${x} ${y}v62`
  const r = rng(14)
  let odd = ''
  for (let i = 0; i < 34; i++) { const row = Math.floor(r() * 14), col = Math.floor(r() * 19); odd += `<rect x="${L + (row % 2) * 62 + col * 124 + 2}" y="${T + row * 62 + 2}" width="120" height="58" fill="${r() > 0.5 ? '#E8EEE9' : '#CFDAD4'}"/>` }
  return at(`
  <defs><mask id="hole"><rect x="${L}" y="${T}" width="2400" height="1240" fill="#fff"/><rect x="70" y="40" width="560" height="400" fill="#000"/></mask></defs>
  <g mask="url(#hole)"><rect x="${L}" y="${T}" width="2400" height="1240" fill="${K.wall}"/>${odd}<path d="${grout}" stroke="${K.grout}" stroke-width="3"/>
  ${lin('#8FA39C', L, 900, 700, 200, 0.6)}${lin('#FFFDF2', R, -80, 900, 640, 0.75)}</g>
  <path d="M46 16H654V464H46ZM70 40V440H630V40Z" fill="#F2F0E4" fill-rule="evenodd"/>
  <path d="M350 40V440M70 240H630" stroke="#F2F0E4" stroke-width="14"/><path d="M70 40H630M70 40V440" stroke="#B9BFB0" stroke-width="5"/>
  ${shape('M30 464H670V488H30Z', '#E2E0D0', [lin('#A9AC9C', 0, 490, 0, 466, 0.9)])}`)
}

/** Daylight thrown in by the window. Separate, so it can leave with the day. */
export const shaft = () => at(`<linearGradient id="sh" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.85"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></linearGradient><path d="M70 440L630 440L1500 1160L520 1160Z" fill="url(#sh)" opacity="0.5"/><path d="M350 440h16L1080 1160h-60Z" fill="${K.wall}" opacity="0.5"/>`)

export const back = () => at(`
  ${shape(`M860 ${T}H${R}V150L${R} 250H790L860 150Z`, K.steel, [lin(K.steelD, 780, 250, 1300, 60, 0.9), lin(K.steelL, 1900, -80, 1500, 200, 0.9)])}
  ${shape(`M790 250H${R}V286H790Z`, K.steelD, [lin(K.steelDD, 790, 280, 1500, 280, 0.9)])}
  <path d="M880 170H${R}M868 196H${R}M856 222H${R}" stroke="${K.steelD}" stroke-width="3" opacity="0.6"/>
  <path d="M760 340H${R}" stroke="${K.steelDD}" stroke-width="12" stroke-linecap="round"/>
  ${[[1700, 'ladle'], [1790, 'pan'], [1930, 'whisk']].map(([x, k]) => k === 'pan' ? `<path d="M${x} 340v96" stroke="${K.steelDD}" stroke-width="10"/>${shape(`M${x - 58} 494a58 58 0 1 0 116 0a58 58 0 1 0 -116 0Z`, K.steelDD, [rad(K.steel, x + 20, 474, 46, 40, 0.9)])}` : k === 'ladle' ? `<path d="M${x} 340v130" stroke="${K.steelD}" stroke-width="8"/>${shape(`M${x - 30} 466h60c0 44 -60 44 -60 0Z`, K.steelD, [lin(K.steelDD, x - 30, 480, x + 30, 480, 0.9)])}` : `<path d="M${x} 340v70" stroke="${K.steelDD}" stroke-width="12"/><path d="M${x} 410c-44 50 -30 110 0 116c30 -6 44 -66 0 -116M${x} 410c-18 50 -14 100 0 116c14 -16 18 -66 0 -116" fill="none" stroke="${K.steelD}" stroke-width="5"/>`).join('')}`)

/** Counter with everything on it except the tin. `doors`: where one ends and the next begins. */
export const counter = ({ doors = [330, 960, 1590] } = {}) => {
  const tom = (x, y, r, k) => `${shape(`M${x - r} ${y}a${r} ${r * 0.9} 0 1 0 ${2 * r} 0a${r} ${r * 0.9} 0 1 0 ${-2 * r} 0Z`, K.tomato, [lin(K.tomatoD, x - r, y + r, x + r * 0.4, y - r * 0.3, 0.95), rad('#EE8C6B', x + r * 0.4, y - r * 0.45, r * 0.45, r * 0.3, 1)])}<path d="M${x - 14} ${y - r * 0.8}q14 -12 28 0q-14 8 -28 0M${x} ${y - r * 0.84}l${k} -16" fill="${K.leaf}" stroke="${K.leaf}" stroke-width="5" stroke-linecap="round"/>`
  return at(`
  ${shape(`M${L} 820H${R}V${B}H${L}Z`, K.steel, [lin(K.steelDD, 0, 1160, 0, 850, 0.9), lin(K.steelL, R, 820, 1100, 900, 0.7)])}
  ${shape(`M${L} 796H${R}V828H${L}Z`, K.steelL, [lin(K.steelD, L, 820, 700, 820, 0.8)])}
  <path d="M${L} 830H${R}" stroke="${K.steelDD}" stroke-width="4"/>
  <path d="${doors.map((x) => `M${x} 860V${B}`).join('')}" stroke="${K.steelD}" stroke-width="4"/>
  ${shape('M1330 560H2040V800H1330Z', K.wood, [lin(K.woodD, 1330, 800, 1700, 600, 0.9)])}
  <path d="M1330 640H2040M1330 720H2040" stroke="${K.woodD}" stroke-width="9"/><path d="M1372 560V800M1998 560V800" stroke="${K.woodD}" stroke-width="20" opacity="0.8"/>
  ${[[1420, 520, 34], [1500, 508, 38], [1590, 520, 36], [1680, 506, 40], [1780, 518, 36], [1870, 508, 38], [1950, 522, 34], [1460, 548, 34], [1640, 546, 36], [1830, 546, 36]].map(([x, y, r], i) => tom(x, y, r, i % 2 ? 6 : -6)).join('')}
  ${shape('M1330 560H2040V584H1330Z', K.wood, [lin(K.woodD, 1330, 584, 1700, 560, 0.9)])}
  ${shape('M80 770H560V798H80Z', K.wood, [lin(K.woodD, 80, 800, 400, 770, 0.9)])}
  ${shape('M150 770L440 742C480 738 500 756 470 770Z', K.steel, [lin(K.steelDD, 150, 772, 420, 750, 0.8)])}<path d="M470 756h96" stroke="${K.ink}" stroke-width="16" stroke-linecap="round"/>
  ${shape('M96 742a40 34 0 1 0 80 0a40 34 0 1 0 -80 0Z', '#E3C79A', [lin('#A9824C', 96, 780, 150, 720, 0.95)])}<path d="M134 710q-6 -20 6 -30" stroke="#A9824C" stroke-width="5" fill="none" stroke-linecap="round"/>`)
}

/** The tin and its label. Local 460 × 660. */
export const tin = () => `
  <ellipse cx="236" cy="650" rx="232" ry="14" fill="#24302B" opacity="0.55"/>
  ${shape('M150 40V8h70V40Z', K.steelDD, [lin(K.ink, 150, 20, 210, 20, 0.7)])}
  ${shape('M40 52C40 40 48 36 60 36H400C412 36 420 40 420 52V640C420 650 412 652 400 652H60C48 652 40 650 40 640Z', K.tin, [lin(K.tinD, 40, 500, 270, 400, 0.95), rad(K.tinL, 400, 200, 70, 420, 0.95)])}
  <path d="M40 78H420M40 614H420" stroke="${K.tinD}" stroke-width="5" opacity="0.8"/>
  ${label(70, 120)}`

export const label = (x, y) => `<g transform="translate(${x} ${y})">
  ${shape('M0 0H320V440H0Z', K.paper, [lin('#CFC5A6', 0, 440, 190, 260, 0.6)])}
  <path d="M14 14H306V426H14Z" fill="none" stroke="${K.tin}" stroke-width="4"/>
  <path d="M96 116C140 60 190 50 232 44" stroke="${K.leaf}" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${[[120, 88, -60], [146, 100, 20], [160, 62, -70], [186, 76, 10], [206, 44, -60], [222, 62, 10]].map(([a, b, c]) => `<ellipse cx="${a}" cy="${b}" rx="21" ry="8" fill="${K.leaf}" transform="rotate(${c} ${a} ${b})"/>`).join('')}
  <ellipse cx="124" cy="118" rx="14" ry="18" fill="${K.tinD}"/><ellipse cx="176" cy="102" rx="13" ry="17" fill="${K.tinD}"/>
  <text x="160" y="184" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="43" style="font-stretch:116%" fill="${K.tin}">ACEITE</text>
  <text x="160" y="226" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="43" style="font-stretch:116%" fill="${K.tin}">AOVE</text>
  <path d="M34 256H286" stroke="${K.tin}" stroke-width="3"/>
  <text x="36" y="296" font-family="Spline" font-weight="500" font-size="20" fill="${K.ink}">Lote</text>
  <text x="36" y="334" font-family="Spline" font-weight="500" font-size="33" fill="${K.ink}">L-2026-0847</text>
  <text x="36" y="376" font-family="Spline" font-weight="500" font-size="20" fill="${K.ink}">Fecha</text>
  <text x="36" y="408" font-family="Spline" font-weight="500" font-size="27" fill="${K.ink}">15/03/2026</text></g>`

/** The cook's hand and phone, seen by the cook. Local 640 × 1100; the screen is a hole (the film puts the live view behind it). */
export const PHONE = { w: 640, h: 1100, screen: [116, 66, 408, 640] }
const skin = '#D9A27C', skinD = '#A66B4A', skinL = '#F0C6A4', nail = '#F3D3B8'
// A finger comes round the phone's left edge from behind: the bend shows past
// the edge, the tip rests on the glass
const finger = (y, h, tip, rot) => `<g transform="rotate(${rot} 100 ${y + h / 2})">
  <path d="M96 ${y + h * 0.6}H${tip - h * 0.4}a${h * 0.32} ${h * 0.32} 0 0 1 0 ${h * 0.58}H96Z" fill="#0B0E0C" opacity="0.3"/>
  ${shape(`M104 ${y}C84 ${y - 2} 72 ${y + h * 0.22} 72 ${y + h * 0.5}C72 ${y + h * 0.8} 84 ${y + h + 1} 104 ${y + h}L${tip - h * 0.42} ${y + h - 3}C${tip - h * 0.1} ${y + h - 4} ${tip} ${y + h * 0.74} ${tip} ${y + h * 0.5}C${tip} ${y + h * 0.24} ${tip - h * 0.12} ${y + 5} ${tip - h * 0.44} ${y + 4}Z`, skin, [lin(skinD, 0, y + h, 0, y + h * 0.35, 0.95), lin(skinD, 70, 0, 96, 0, 0.7), rad(skinL, tip - h * 0.5, y + h * 0.3, h * 0.6, h * 0.22, 0.95)])}
  <path d="M${tip - h * 0.54} ${y + h * 0.24}h${h * 0.24}a${h * 0.23} ${h * 0.23} 0 0 1 0 ${h * 0.46}h${-h * 0.24}c-7 -8 -7 ${-h * 0.38} 0 ${-h * 0.46}Z" fill="${nail}"/></g>`
export const handBack = () => `
  ${shape('M118 470V640C122 770 164 862 216 930L200 1100H566L546 936C596 860 626 760 616 640C610 560 590 486 560 440Z', skin, [lin(skinD, 130, 860, 380, 800, 0.9), lin(skinD, 0, 740, 0, 850, 0.95)])}
  ${shape('M150 900C260 940 470 940 590 890L640 1100H110Z', '#F4F2EA', [lin('#B5B8AE', 110, 1100, 480, 920, 0.9)])}
  <path d="M146 936C260 976 480 976 602 926" stroke="#C9CBC0" stroke-width="7" fill="none"/>`
export const phone = () => {
  const [x, y, w, h] = PHONE.screen
  return `${shape(`M${x - 22} ${y - 4}a40 40 0 0 1 40 -40h${w - 36}a40 40 0 0 1 40 40v${h + 8}a40 40 0 0 1 -40 40h${-(w - 36)}a40 40 0 0 1 -40 -40ZM${x} ${y + 20}v${h - 40}a20 20 0 0 0 20 20h${w - 40}a20 20 0 0 0 20 -20v${-(h - 40)}a20 20 0 0 0 -20 -20h${-(w - 40)}a20 20 0 0 0 -20 20Z`, '#1D221E', [], 'fill-rule="evenodd"')}
  <path d="M${x - 14} ${y + 20}v${h - 40}" stroke="#4A554B" stroke-width="3" opacity="0.8"/>`
}
export const fingers = () => `
  ${[[346, 62, 150, 3], [416, 66, 158, 1], [490, 62, 153, -2], [560, 54, 142, -5]].map((a) => finger(...a)).join('')}
  <path d="M560 700C540 640 520 590 500 540C486 504 474 470 470 440C452 452 452 480 460 512C472 560 494 600 506 648C512 672 514 690 514 706Z" fill="#0B0E0C" opacity="0.28"/>
  ${shape('M586 890C556 868 538 826 546 760C552 690 540 640 520 588C502 542 474 494 468 446C464 414 482 392 510 398C552 408 588 474 604 548C614 596 620 650 616 700C612 770 604 836 586 890Z', skin, [lin(skinD, 500, 640, 560, 632, 0.9), rad(skinL, 530, 440, 26, 60, 0.95, 'grain', -26)])}
  <path d="M476 428C474 408 490 400 508 406C520 412 528 428 530 444C512 442 490 446 480 456C476 446 476 438 476 428Z" fill="${nail}"/><path d="M480 456C490 446 512 442 530 444" stroke="${skinD}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.7"/>`

/** The ticket that hangs from the rail and becomes the record. Local 560 × 660. */
export const ticket = () => `
  ${shape('M20 26H540V640l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16l-26 -16l-26 16Z', K.paper, [lin('#D3CAAE', 20, 640, 260, 320, 0.55)])}
  <path d="M190 6h180v44H190Z" fill="${K.steelDD}"/><path d="M200 18h160" stroke="${K.steel}" stroke-width="4"/>
  <text x="56" y="118" font-family="Archivo" font-weight="800" font-size="40" style="font-stretch:110%" fill="${K.ink}">Registro</text>
  <path d="M56 142H504" stroke="${K.ink}" stroke-width="4"/>
  ${[['Producto', 196], ['Lote', 308], ['Fecha', 420], ['Estado', 532]].map(([t, y]) => `<text x="56" y="${y}" font-family="Spline" font-weight="500" font-size="25" fill="#5B6159">${t}</text><path d="M56 ${y + 68}H504" stroke="#C3BDA6" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>`).join('')}`
