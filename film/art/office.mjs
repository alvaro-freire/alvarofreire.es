/**
 * Two drawings that belong to the website, not to the film: the shelf of
 * things that run at Innogando (home, "Built and running") and the hall of
 * a hackathon seen from the back row (about, HackUDC).
 */
import { shape, lin, rad, f, rng } from './lib.mjs'

const WOOD = { a: '#C79A66', d: '#7E5833', l: '#E6C595' }
/** One stretch of shelf, 608 wide: four of them side by side are one board. */
const board = `${shape('M0 352H608V384H0Z', WOOD.a, [lin(WOOD.d, 0, 386, 0, 354, 0.9)])}<path d="M0 353.5H608" stroke="${WOOD.l}" stroke-width="4"/><path d="M0 384H608V398H0Z" fill="${WOOD.d}" opacity="0.28"/>`
const ground = (x, w) => `<ellipse cx="${x}" cy="353" rx="${w}" ry="5" fill="#4A3017" opacity="0.5"/>`

// ── Nine people: nine mugs ────────────────────────────────────────────
const MUGS = [['#2F5A43', '#1B3A2A', '#7BA187'], ['#EFE8D6', '#B7A884', '#FFFFFF'], ['#B9503C', '#7A2D20', '#E08E74'], ['#4F6E86', '#2C4356', '#8FB0C2'], ['#D9B98A', '#8D683A', '#F2DDB8'],
  ['#3F8C86', '#245A57', '#83BDB5'], ['#2A312C', '#121612', '#616C63'], ['#E4B79C', '#B97F68', '#F8DCC9'], ['#8FA08F', '#5B6B5C', '#BFCBBC']]
const mug = (x, y, [a, d, l], left, i) => {
  const h = left ? 'M-34 -62C-66 -66 -68 -16 -32 -20' : 'M34 -62C66 -66 68 -16 32 -20'
  const mark = [`<path d="M-20 -42H20M-20 -32H8" stroke="${l}" stroke-width="5"/>`, `<path d="M-35 -26H35" stroke="${d}" stroke-width="7"/>`, '', `<circle cx="-2" cy="-40" r="10" fill="${l}"/>`, `<path d="M-36 -56H36" stroke="${d}" stroke-width="5"/>`][i % 5]
  return `<g transform="translate(${x} ${y})"><path d="${h}" stroke="${d}" stroke-width="10" fill="none" stroke-linecap="round"/>${shape('M-38 -80H38L34 -8Q33 0 24 0H-24Q-33 0 -34 -8Z', a, [lin(d, -38, 0, 18, -40, 0.9), rad(l, 22, -60, 20, 26, 0.8)])}${mark}<ellipse cx="0" cy="-80" rx="38" ry="6" fill="${d}"/></g>`
}
export const mugs = () => `${board}${ground(304, 250)}
  ${[0, 1, 2, 3, 4].map((i) => mug(92 + i * 106, 352, MUGS[i], i % 2, i)).join('')}
  ${[5, 6, 7, 8].map((i, k) => mug(145 + k * 106, 266, MUGS[i], k % 2 === 0, i)).join('')}`

// ── A thousand leads, sorted: a tall pile, a short one with a clip ────
export const leads = () => {
  const r = rng(12)
  const pile = (x, w, n) => {
    let s = ''
    for (let i = 0; i < n; i++) {
      const dx = (r() - 0.5) * 9, y = 352 - (i + 1) * 5.2
      s += `<path d="M${f(x + dx)} ${f(y)}h${w}v5.2h-${w}z" fill="${['#F8F4E6', '#EFE8D4', '#E3DAC2', '#F8F4E6', '#D9E0D6'][Math.floor(r() * 5)]}"/><path d="M${f(x + dx)} ${f(y + 5.2)}h${w}" stroke="#A79B7C" stroke-width="1.3"/>`
    }
    return s
  }
  const shade = (x, w, h) => lin('#8D805F', x, 352, x + w * 0.75, 352 - h * 0.6, 0.55, [x, 352 - h, w, h])
  return `${board}${ground(306, 220)}
  ${pile(96, 214, 46)}${shade(96, 214, 236)}
  ${shape('M92 113L128 95H346L314 113Z', '#F8F4E6', [lin('#CFC5A6', 92, 114, 260, 97, 0.6)])}
  ${pile(348, 176, 15)}${shade(348, 176, 76)}
  ${shape('M344 274.5L374 258H552L528 274.5Z', '#F8F4E6', [lin('#CFC5A6', 344, 276, 480, 260, 0.6)])}
  ${shape('M412 254L420 230H462L470 254V296H412Z', '#2F5A43', [lin('#1B3A2A', 412, 298, 460, 244, 0.95)])}<path d="M424 232C416 192 466 192 458 232" stroke="#66736F" stroke-width="5" fill="none"/>
  <path d="M428 274l10 10l18 -20" stroke="#F8F4E6" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
}

// ── From hours to minutes: a clock with a sliver of the dial inked ────
export const clock = () => {
  const cx = 304, cy = 198, R = 122
  const p = (deg, r) => [f(cx + Math.sin(deg * Math.PI / 180) * r), f(cy - Math.cos(deg * Math.PI / 180) * r)]
  const ticks = Array.from({ length: 60 }, (_, i) => { const big = i % 5 === 0, [x0, y0] = p(i * 6, 98), [x1, y1] = p(i * 6, big ? 80 : 91); return `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="#262B26" stroke-width="${big ? 6 : 2.4}"/>` }).join('')
  const bell = (s) => `<g transform="translate(${cx + s * 76} ${cy - 112}) rotate(${s * 34})">${shape('M-46 14C-46 -34 46 -34 46 14Z', '#C99F69', [lin('#8D683A', -46, 14, 26, -20, 0.95)])}<path d="M0 -22v-12" stroke="#66736F" stroke-width="8"/></g>`
  return `${board}${ground(304, 130)}
  <path d="M222 292L190 350M386 292L418 350" stroke="#1B3A2A" stroke-width="18" stroke-linecap="round"/>
  <path d="M304 74V50M284 50H324" stroke="#66736F" stroke-width="8" stroke-linecap="round"/>${bell(-1)}${bell(1)}
  ${shape(`M${cx - R} ${cy}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 -${2 * R} 0Z`, '#2F5A43', [lin('#1B3A2A', cx - R, cy + R, cx + 60, cy - 60, 0.95), rad('#7BA187', cx + 84, cy - 70, 50, 70, 0.8)])}
  ${shape(`M${cx - 102} ${cy}a102 102 0 1 0 204 0a102 102 0 1 0 -204 0Z`, '#F8F4E6', [lin('#CFC5A6', cx - 90, cy + 90, cx + 30, cy - 20, 0.7)])}
  <path d="M${cx} ${cy}L${p(0, 98).join(' ')}A98 98 0 0 1 ${p(18, 98).join(' ')}Z" fill="#B9503C"/>${ticks}
  <path d="M${cx} ${cy}L${p(-62, 52).join(' ')}" stroke="#262B26" stroke-width="11" stroke-linecap="round"/><path d="M${cx} ${cy}L${p(18, 86).join(' ')}" stroke="#262B26" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#262B26"/>`
}

// ── After hours: the phone still answers ──────────────────────────────
export const phone = () => `${board}${ground(316, 190)}
  ${shape('M262 352L286 262H330L354 352Z', '#66736F', [lin('#2A312C', 262, 352, 330, 290, 0.9)])}
  ${shape('M226 40a22 22 0 0 1 22 -22h120a22 22 0 0 1 22 22v244a22 22 0 0 1 -22 22h-120a22 22 0 0 1 -22 -22Z', '#23272A', [rad('#616C63', 380, 40, 30, 90, 0.9)])}
  <g><path d="M238 46a14 14 0 0 1 14 -14h112a14 14 0 0 1 14 14v232a14 14 0 0 1 -14 14h-112a14 14 0 0 1 -14 -14Z" fill="#DFE7E0"/><path d="M238 70V46a14 14 0 0 1 14 -14h112a14 14 0 0 1 14 14v24Z" fill="#2F5A43"/><circle cx="256" cy="51" r="9" fill="#BFD3C5"/><path d="M272 51h50" stroke="#BFD3C5" stroke-width="6" stroke-linecap="round"/>
  <rect x="248" y="86" width="84" height="34" rx="10" fill="#FFFFFF"/><rect x="278" y="130" width="90" height="50" rx="10" fill="#A9CDB4"/><rect x="248" y="190" width="70" height="28" rx="10" fill="#FFFFFF"/><rect x="288" y="228" width="80" height="34" rx="10" fill="#A9CDB4"/>
  <path d="M258 98h60M258 108h38M290 144h64M290 155h52M290 166h30M258 204h44M300 240h54M300 250h32" stroke="#5B6159" stroke-width="3.6" stroke-linecap="round" opacity="0.55"/></g>
  ${shape('M446 352L438 286H520L512 352Z', '#B9503C', [lin('#7A2D20', 438, 352, 510, 300, 0.95)])}${shape('M434 278H524V296H434Z', '#C9644E', [lin('#7A2D20', 434, 298, 500, 284, 0.8)])}
  ${[[-46, 96, 17], [-24, 132, 18], [2, 152, 19], [26, 126, 18], [48, 92, 17]].map(([a, h, w]) => `<g transform="translate(479 282) rotate(${a})">${shape(`M0 0C-${w} -${f(h * 0.4)} -${f(w * 0.7)} -${f(h * 0.8)} 0 -${h}C${f(w * 0.7)} -${f(h * 0.8)} ${w} -${f(h * 0.4)} 0 0Z`, '#5F8A6B', [lin('#2C4A38', -w, 0, w * 0.5, -h * 0.5, 0.95)])}</g>`).join('')}
  <g transform="translate(92 352)">${shape('M0 -20H92V0H0Z', '#4F6E86', [lin('#2C4356', 0, 0, 70, -20, 0.9)])}${shape('M8 -38H88V-20H8Z', '#D9B98A', [lin('#8D683A', 8, -20, 70, -38, 0.9)])}${shape('M2 -60H80V-38H2Z', '#2F5A43', [lin('#1B3A2A', 2, -38, 60, -60, 0.9)])}<path d="M14 -10h30M20 -29h26M14 -49h34" stroke="#F8F4E6" stroke-width="4" opacity="0.8"/></g>`

// ══ The hall ═════════════════════════════════════════════════════════
// 2160 × 1040. Back: wall, windows, the screen. Front: everyone at it.
export const HALL = [0, 0, 2160, 1040]
const H = { wall: '#E6E1D2', wallD: '#B4AD99', frame: '#F6F3E8', beam: '#7E8F86', beamD: '#4C5C54', table: '#D8C3A0', tableD: '#8D683A', edge: '#F0E2C6' }

export const hallBack = () => {
  const win = (x) => `${shape(`M${x} 60H${x + 250}V330H${x}Z`, '#C4D8D6', [lin('#F3E4BE', x, 330, x, 120, 0.8)])}
    ${shape(`M${x} 330V284C${x + 50} 262 ${x + 96} 270 ${x + 130} 282C${x + 172} 262 ${x + 220} 268 ${x + 250} 280V330Z`, '#8FAF97', [lin('#5F8A6B', x, 330, x + 160, 280, 0.8)])}
    <path d="M${x} 60H${x + 250}V330H${x}ZM${x + 125} 60V330M${x} 150H${x + 250}" fill="none" stroke="${H.frame}" stroke-width="12"/><path d="M${x - 14} 338H${x + 264}" stroke="${H.frame}" stroke-width="16"/>`
  return `<path d="M0 0H2160V1040H0Z" fill="${H.wall}"/>${lin(H.wallD, 0, 1040, 0, 200, 0.75, [0, 0, 2160, 1040])}${lin('#FFFBEF', 0, 0, 900, 420, 0.7, [0, 0, 2160, 1040])}
  ${win(70)}${win(1840)}
  ${shape('M0 0H2160V30H0Z', H.beam, [lin(H.beamD, 0, 34, 0, 0, 0.8)])}
  ${[330, 830, 1330, 1830].map((x) => `<path d="M${x} 30V74" stroke="${H.beamD}" stroke-width="6"/>${shape(`M${x - 24} 74H${x + 24}L${x + 58} 112H${x - 58}Z`, '#2F5A43', [lin('#1B3A2A', x - 58, 112, x + 30, 76, 0.95)])}<path d="M${x - 54} 115H${x + 54}" stroke="#FCE3AC" stroke-width="8" stroke-linecap="round"/>`).join('')}`
}

const HOODS = [['#4F6E86', '#2C4356', '#86A3B4'], ['#3F8C86', '#245A57', '#83BDB5'], ['#B9503C', '#7A2D20', '#DE8E77'], ['#2F5A43', '#1B3A2A', '#7BA187'], ['#E9E3D2', '#ABA48E', '#FFFFFF'], ['#39443E', '#1A211C', '#6B7A70'], ['#C99F69', '#8D683A', '#EBCFA0'], ['#7B6A8C', '#483A57', '#AC9CBB'], ['#8FA08F', '#5B6B5C', '#C2CEC0']]
const HAIR = [['#2A211C', '#110C09', '#5B4A3E'], ['#6E3C22', '#3E1F10', '#A9683F'], ['#C79A5B', '#8A6330', '#E8C88F'], ['#1D1A1C', '#0B090A', '#4A4548'], ['#8A4A2A', '#552A14', '#BC7A50'], ['#4A3226', '#281911', '#7D5C49']]
const SKIN = [['#D39A74', '#9C6243'], ['#B97E58', '#7C4A2E'], ['#E6B793', '#AE7A58'], ['#8A5A3E', '#553322']]

// Someone from behind, seated: 300 wide, base at y = 0, head top about -395
export const person = (r) => {
  const pick = (a) => a[Math.floor(r() * a.length)]
  const [c, cd, cl] = pick(HOODS), [h, hd, hl] = pick(HAIR), [s, sd] = pick(SKIN), style = Math.floor(r() * 6)
  const head = 'M-54 -286C-58 -352 -30 -384 0 -384C30 -384 58 -352 54 -286C54 -248 42 -222 26 -212Q0 -202 -26 -212C-42 -222 -54 -248 -54 -286Z'
  const hair = [
    shape(head, h, [lin(hd, -54, -230, 30, -330, 0.95), rad(hl, 30, -340, 26, 30, 0.9)]),
    // Bun
    shape(head, h, [lin(hd, -54, -230, 30, -330, 0.95)]) + shape('M-30 -376C-36 -424 36 -424 30 -376C16 -364 -16 -364 -30 -376Z', h, [lin(hd, -30, -370, 14, -400, 0.95), rad(hl, 14, -402, 14, 10, 0.9)]),
    // Long
    shape('M-58 -290C-64 -360 -32 -388 0 -388C32 -388 64 -360 58 -290C60 -230 66 -170 54 -130C20 -116 -20 -116 -54 -130C-66 -170 -60 -230 -58 -290Z', h, [lin(hd, -60, -150, 30, -300, 0.95), rad(hl, 30, -340, 24, 40, 0.9)]) + `<path d="M-26 -330C-34 -250 -30 -180 -26 -132M22 -330C30 -250 28 -180 26 -132" stroke="${hd}" stroke-width="4" fill="none" opacity="0.7"/>`,
    // Curls
    shape(`M-62 -300${[[-74, -338], [-52, -374], [-18, -398], [22, -398], [56, -372], [74, -336], [64, -298], [58, -262], [36, -232], [0, -222], [-36, -232], [-58, -262]].map(([x, y], i, a) => { const [px, py] = i ? a[i - 1] : [-62, -300]; return `Q${f((px + x) / 2 + (y - py) * 0.32)} ${f((py + y) / 2 - (x - px) * 0.32)} ${x} ${y}` }).join('')}Z`, h, [lin(hd, -60, -230, 30, -330, 0.95), rad(hl, 34, -350, 28, 26, 0.9)]),
    // Cap, worn forwards
    shape(head, h, [lin(hd, -54, -230, 30, -310, 0.95)]) + shape('M-58 -292C-62 -360 -30 -390 0 -390C30 -390 62 -360 58 -292C30 -280 -30 -280 -58 -292Z', cd, [rad(cl, 30, -350, 28, 24, 0.8)]) + `<path d="M-22 -290a22 16 0 0 1 44 0z" fill="${h}"/>`,
    // Headphones
    shape(head, h, [lin(hd, -54, -230, 30, -330, 0.95), rad(hl, 30, -340, 26, 30, 0.9)]) + `<path d="M-60 -296C-62 -404 62 -404 60 -296" stroke="#262B26" stroke-width="12" fill="none"/>` + shape('M-74 -312h22v52h-22a10 10 0 0 1 -8 -10v-32a10 10 0 0 1 8 -10ZM74 -312h-22v52h22a10 10 0 0 0 8 -10v-32a10 10 0 0 0 -8 -10Z', '#262B26', []),
  ][style]
  const hood = r() > 0.45
  const ears = `<path d="M-54 -302c-14 -4 -16 16 -8 28c6 8 12 6 14 0ZM54 -302c14 -4 16 16 8 28c-6 8 -12 6 -14 0Z" fill="${s}"/>`
  const neck = shape('M-30 -236H30V-160H-30Z', s, [lin(sd, -30, -180, 20, -210, 0.9)])
  const body = shape('M-30 -194C-70 -178 -122 -168 -140 -120C-152 -84 -154 -30 -154 30H154C154 -30 152 -84 140 -120C122 -168 70 -178 30 -194C14 -182 -14 -182 -30 -194Z', c, [lin(cd, -154, 0, 60, -80, 0.95), rad(cl, 92, -136, 60, 34, 0.9)])
  const back = hood ? shape('M-58 -184C-44 -150 44 -150 58 -184C66 -140 34 -96 0 -96C-34 -96 -66 -140 -58 -184Z', c, [lin(cd, -50, -100, 40, -170, 0.95)]) : shape('M-34 -196C-20 -180 20 -180 34 -196L42 -178C20 -160 -20 -160 -42 -178Z', cd)
  const seams = `<path d="M-104 -110C-112 -60 -112 -10 -112 30M104 -110C112 -60 112 -10 112 30" stroke="${cd}" stroke-width="4" fill="none" opacity="0.7"/>`
  return `${neck}${style === 2 ? '' : ears}${body}${back}${seams}${hair}`
}
// A laptop from behind its owner: the screen is what you see over a shoulder
const laptop = (r) => {
  let code = ''
  for (let i = 0; i < 6; i++) { const x = -62 + Math.floor(r() * 3) * 14; code += `<path d="M${x} ${-104 + i * 14}h${f(24 + r() * 60)}" stroke="${['#A9CDB4', '#8FB0C2', '#E0DCCB', '#D9A08C'][Math.floor(r() * 4)]}" stroke-width="5" stroke-linecap="round"/>` }
  return `<path d="M-84 -126a8 8 0 0 1 8 -8H76a8 8 0 0 1 8 8V-8H-84Z" fill="#66736F"/><path d="M-76 -126H76V-16H-76Z" fill="#26302B"/>${code}<path d="M-100 -8H100L92 4H-92Z" fill="#AEBBB8"/>`
}
const place = (x, y, k, s) => `<g transform="translate(${f(x)} ${y}) scale(${k})">${s}</g>`

/** Three rows of tables, the last one close to you. */
export const hallFront = () => {
  const r = rng(44)
  const row = (y, k, n, x0, gap, thick) => {
    let laps = '', folk = ''
    for (let i = 0; i < n; i++) {
      const x = x0 + i * gap + (r() - 0.5) * gap * 0.12
      laps += place(x + gap * 0.5, y - 78 * k, k * 0.86, laptop(r))
      folk += place(x, y + 40 * k, k * (0.96 + r() * 0.08), person(r))
    }
    return `${laps}${shape(`M-20 ${f(y - 80 * k)}H2180V${f(y - 80 * k + thick)}H-20Z`, H.table, [lin(H.tableD, 0, y - 80 * k + thick, 0, y - 80 * k, 0.7)])}<path d="M0 ${f(y - 80 * k)}H2160" stroke="${H.edge}" stroke-width="${f(5 * k + 1)}"/>${folk}`
  }
  return `${shape('M0 690H2160V1040H0Z', '#B9A98C', [lin('#6E5C41', 0, 1040, 0, 690, 0.9)])}
  ${row(700, 0.52, 11, 40, 208, 20)}
  ${row(846, 0.8, 8, -20, 312, 30)}
  ${row(1060, 1.24, 6, 70, 450, 46)}`
}
