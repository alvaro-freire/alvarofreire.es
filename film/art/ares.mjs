/**
 * World 4 · Ares, at night, from the promenade. Frame 1920 × 1080 in a
 * 2400 × 1240 plate, offset (240, 80).
 */
import { shape, lin, rad, rng, f } from './lib.mjs'
export const W = 2400, H = 1240, OX = 240, OY = 80
const at = (s) => `<g transform="translate(${OX} ${OY})">${s}</g>`
const L = -240, T = -80, R = 2160, B = 1160

export const sky = (mx = 1650, my = 196) => at(`
  <linearGradient id="as" x1="0" y1="${T}" x2="0" y2="640" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0E1730"/><stop offset="0.5" stop-color="#1F2F55"/><stop offset="0.85" stop-color="#4A5480"/><stop offset="1" stop-color="#8A7390"/></linearGradient>
  <rect x="${L}" y="${T}" width="2400" height="1240" fill="url(#as)"/>
  ${lin('#C98F86', 0, 640, 0, 500, 0.55)}${lin('#0A1024', 0, -80, 0, 260, 0.6)}
  ${(() => { const r = rng(19); let s = ''; for (let i = 0; i < 130; i++) { const y = T + Math.pow(r(), 1.5) * 560; s += `<circle cx="${f(L + r() * 2400)}" cy="${f(y)}" r="${f(0.9 + r() * r() * 2.6)}" fill="#F2F0E4" opacity="${f(0.35 + r() * 0.65)}"/>` } return s })()}
  <mask id="cr"><rect x="${mx - 150}" y="${my - 136}" width="300" height="300" fill="#000"/><circle cx="${mx}" cy="${my}" r="58" fill="#fff"/><circle cx="${mx - 26}" cy="${my - 18}" r="52" fill="#000"/></mask><g mask="url(#cr)"><circle cx="${mx}" cy="${my}" r="58" fill="#F6E9C8"/></g>`)

export const shore = () => at(`
  ${shape(`M${L} 566C-60 540 120 548 320 560C560 574 760 536 980 540C1240 546 1460 520 1700 530C1880 536 2020 552 ${R} 560V700H${L}Z`, '#2A3560', [lin('#6A6590', 0, 690, 0, 560, 0.8)])}
  ${shape(`M${L} 610C0 594 240 606 520 612C820 620 1100 600 ${R} 606V700H${L}Z`, '#1C2648', [lin('#39446F', 0, 690, 0, 610, 0.8)])}
  ${(() => { const r = rng(23); let s = ''; for (let i = 0; i < 64; i++) s += `<circle cx="${f(L + r() * 2400)}" cy="${f(616 + r() * 28)}" r="${f(1.6 + r() * 1.8)}" fill="${r() > 0.2 ? '#F3C878' : '#CFE0F2'}"/>`; return s })()}`)

export const water = () => at(`
  <linearGradient id="wt" x1="0" y1="650" x2="0" y2="${B}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5D6590"/><stop offset="0.3" stop-color="#34436F"/><stop offset="1" stop-color="#121C38"/></linearGradient>
  <rect x="${L}" y="650" width="2400" height="${B - 650}" fill="url(#wt)"/>${lin('#A98592', 0, 650, 0, 730, 0.6, [L, 650, 2400, 520])}${lin('#0C142B', 0, B, 0, 820, 0.85, [L, 650, 2400, 520])}`)

export const pier = () => at(`
  ${[[300, 700], [430, 694], [560, 702], [380, 722], [520, 726], [860, 690], [980, 696]].map(([x, y]) => `<path d="M${x} ${y}h92v8h-92zM${x + 10} ${y + 8}v6M${x + 80} ${y + 8}v6" fill="#141D38" stroke="#141D38" stroke-width="4"/>`).join('')}
  ${shape(`M${L} 806L1010 782L1040 826L${L} 862Z`, '#3B4668', [lin('#1A2342', 0, 862, 0, 800, 0.95), lin('#7C86A8', 0, 780, 0, 806, 0.9)])}
  <path d="M${L} 806L1010 782" stroke="#8D97B8" stroke-width="4"/>
  ${shape('M978 784L984 700H1008L1014 784Z', '#5F9A78', [lin('#24493A', 978, 740, 1010, 740, 0.95)])}<rect x="976" y="690" width="40" height="12" fill="#1A2342"/>${shape('M984 690v-22a12 12 0 0 1 24 0v22z', '#A8F0C0')}`)

export const boat = (hull, cabin) => `${shape('M10 90H250L222 146H44Z', hull, [lin('#1A2342', 10, 146, 120, 100, 0.9)])}<path d="M8 90H252" stroke="#F4EFE0" stroke-width="7"/>
  ${shape('M88 90V44H164L176 90Z', cabin, [lin('#5D6685', 88, 90, 160, 50, 0.95)])}<rect x="102" y="56" width="22" height="18" fill="#F3C878"/><rect x="134" y="56" width="20" height="18" fill="#26314A"/><path d="M196 90V-18M196 -10L240 88M196 -10L170 44" stroke="#141D38" stroke-width="4" fill="none"/>`

export const village = () => {
  const r = rng(6)
  const hs = [[1190, 738, 104], [1296, 742, 96], [1398, 750, 108], [1512, 736, 100], [1620, 744, 112], [1740, 730, 106], [1850, 738, 110], [1966, 726, 110], [2080, 730, 100],
    [1270, 670, 92], [1370, 656, 100], [1478, 660, 94], [1580, 640, 104], [1692, 646, 98], [1800, 630, 106], [1914, 636, 102], [2026, 622, 104],
    [1420, 580, 88], [1518, 566, 94], [1624, 556, 90], [1726, 546, 96], [1832, 540, 98], [1940, 528, 100], [2050, 524, 96]].sort((a, b) => a[1] - b[1])
  const walls = ['#C9C4CC', '#B7B4C6', '#D6CBC2', '#A9A8C0', '#C2B2AE']
  return at(`
  ${shape(`M1080 ${B}V850C1140 770 1220 700 1330 640C1460 560 1640 490 1840 450C1980 424 2080 416 ${R} 412V${B}Z`, '#1B2644', [lin('#0D1530', 0, 1100, 0, 600, 0.9)])}
  ${hs.map(([x, y, w], i) => {
    const h = 70 + r() * 22, wl = walls[i % 5], ro = 22 + r() * 8
    let win = ''
    for (let k = 0; k < 3; k++) { const on = r() > 0.5; win += `<rect x="${f(x + 14 + k * (w - 42) / 2)}" y="${f(y + 20)}" width="15" height="20" fill="${on ? '#F6CF82' : '#38446A'}"/>` }
    return `${shape(`M${x} ${y}H${x + w}V${f(y + h)}H${x}Z`, wl, [lin('#4B537C', x, y + h, x + w * 0.8, y, 0.95)])}${shape(`M${x - 8} ${y + 2}L${x + w / 2} ${f(y - ro)}L${x + w + 8} ${y + 2}Z`, '#A4574A', [lin('#4E2A3C', x, y, x + w * 0.8, y - ro, 0.95)])}${win}`
  }).join('')}
  <g transform="translate(1770 470)">${shape('M0 0H86V-70H0Z', '#C9C4CC', [lin('#4B537C', 0, 0, 70, -60, 0.95)])}${shape('M-8 -68L43 -100L94 -68Z', '#A4574A', [lin('#4E2A3C', 0, -68, 70, -100, 0.95)])}${shape('M86 0V-150H126V0Z', '#D6CBC2', [lin('#4B537C', 86, 0, 130, -80, 0.95)])}${shape('M80 -148L106 -196L132 -148Z', '#A4574A', [lin('#4E2A3C', 80, -148, 120, -180, 0.95)])}<path d="M98 -100v-18a8 8 0 0 1 16 0v18z" fill="#F6CF82"/></g>`)
}

/** Promenade: paving, railing and one lamp. */
export const promenade = () => at(`
  ${shape(`M${L} 1010H${R}V${B}H${L}Z`, '#4A5274', [lin('#1A2342', 0, B, 0, 1000, 0.95), rad('#F3C878', 520, 1040, 560, 60, 0.55)])}
  <path d="M${L} 1012H${R}" stroke="#7C86A8" stroke-width="5"/>
  <path d="M${L} 1040L${R} 1040" stroke="#2A345A" stroke-width="3"/>`)
export const rail = () => { let d = ''; for (let x = L; x < R; x += 120) d += `M${x} 1014V840`; let b = ''; for (let x = L; x < R; x += 24) b += `M${x} 1000V872`; return at(`<path d="${b}" stroke="#141B33" stroke-width="5"/><path d="${d}" stroke="#141B33" stroke-width="13"/><path d="M${L} 1000H${R}M${L} 872H${R}" stroke="#141B33" stroke-width="7"/><path d="M${L} 842H${R}" stroke="#1D2747" stroke-width="16"/><path d="M${L} 836H${R}" stroke="#6F7BA3" stroke-width="4"/>`) }
export const lamp = () => at(`<path d="M196 1016V430q0 -44 44 -44h40" stroke="#141B33" stroke-width="13" fill="none"/><path d="M182 1016h28v-60h-28z" fill="#141B33"/>${shape('M262 380h76l16 34h-108z', '#141B33')}<path d="M256 414h88l-14 16h-60z" fill="#FCE3AC"/>`)
export const lampGlow = () => at(`<radialGradient id="lg"><stop offset="0" stop-color="#FCE3AC" stop-opacity="0.5"/><stop offset="0.35" stop-color="#FCE3AC" stop-opacity="0.16"/><stop offset="1" stop-color="#FCE3AC" stop-opacity="0"/></radialGradient><circle cx="300" cy="426" r="300" fill="url(#lg)"/>${rad('#FCE3AC', 300, 432, 120, 90, 0.5)}`)
