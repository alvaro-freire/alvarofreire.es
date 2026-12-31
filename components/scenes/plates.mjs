/**
 * The site's scenes, composed from the film's drawings. Each entry is one
 * static file under /scenes (see app/scenes/[file]/route.js).
 */
import * as cowArt from '../../film/art/cow.mjs'
import * as pa from '../../film/art/pasture.mjs'
import { sideCow } from '../../film/art/herd.mjs'
import * as ki from '../../film/art/kitchen.mjs'
import * as cl from '../../film/art/clinic.mjs'
import * as ar from '../../film/art/ares.mjs'
import * as pe from '../../film/art/people.mjs'
import * as wo from '../../film/art/workshop.mjs'
import * as of from '../../film/art/office.mjs'
import * as co from '../../film/art/coast.mjs'
import * as cr from '../../film/art/crowd.mjs'
import * as fi from '../../film/art/fields.mjs'
import { rng, f } from '../../film/art/lib.mjs'
import { sheet, night } from './print.mjs'

const SIGNAL = '#E8B931'
const g = (x, y, s, body, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${extra}>${body}</g>`
const flip = (body) => `<g transform="translate(1200 0) scale(-1 1)">${body}</g>`

const TAG = [SIGNAL, '#B98A17', '#6B5210', '#3B2E0B']
const LAND = { tint: [96, 146, 176], hue: 0.3, level: 0.46, gamma: 1.75 }
const COAT = { tint: [120, 160, 200], hue: 0.72, level: 0.62, gamma: 1.6, keep: TAG }

// Night over the valley: drawn, not re-inked, because the day has no stars
const nightSky = (x, y, w, h, seed = 5, n = 120) => {
  const r = rng(seed)
  let stars = ''
  for (let i = 0; i < n; i++) stars += `<circle cx="${Math.round(x + r() * w)}" cy="${Math.round(y + Math.pow(r(), 1.4) * h * 0.52)}" r="${f(0.8 + r() * r() * 2.4)}" opacity="${f(0.3 + r() * 0.7)}"/>`
  return `<linearGradient id="ns" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B121B"/><stop offset=".34" stop-color="#15222F"/><stop offset=".58" stop-color="#2B4152"/><stop offset="1" stop-color="#3A5260"/></linearGradient><path d="M${x} ${y}h${w}v${h}h${-w}z" fill="url(#ns)"/><g fill="#EDEEE8">${stars}</g>`
}

// ── The cow, front on ─────────────────────────────────────────────────
const cowFront = () =>
  cowArt.body() + cowArt.ear() + flip(cowArt.ear()) + cowArt.tag() + cowArt.horns() + cowArt.collar() + cowArt.jaw() + cowArt.head() + cowArt.muzzle()

const COW_BOX = [0, 0, 1200, 1300]
const cowDay = () => sheet({ box: COW_BOX, dot: 3.2, body: cowFront() })
const cowNight = () => night(sheet({ box: COW_BOX, dot: 3.2, body: cowFront() }), COAT)

// ── The valley, out of focus behind her ───────────────────────────────
const VALLEY_BOX = [440, 80, 1920, 1080]
// sRGB: a filter works in linear light by default, and 8 bits of that leave
// the night in steps
const softly = '<filter id="soft" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="9"/></filter>'
const valley = (hour) => {
  const ink = hour === 'night' ? (s) => night(s, LAND) : (s) => s
  const land = `${pa.far()}${pa.ridgePlate()}${pa.rotorPlate()}${pa.fog(hour === 'night' ? 0.5 : 0.95)}${pa.midPlate()}${pa.nearPlate({ bare: true })}${pa.groundPlate({ bare: true })}${g(560, 850, 0.3, sideCow('graze'))}${g(1240, 760, 0.16, sideCow('stand', { tone: 1 }))}`
  // A farm further up, clear of the words and the play button
  const lamps = hour === 'night' ? '<path d="M1112 738h18v20h-18zM1152 738h18v20h-18zM1262 728h13v15h-13z" fill="#FFD98F"/>' : ''
  return sheet({
    box: VALLEY_BOX, plain: true, defs: softly,
    body: `${hour === 'night' ? nightSky(...VALLEY_BOX) : pa.sky()}<g filter="url(#soft)">${ink(land)}${lamps}</g>`,
  })
}

// ── Pasture: the same valley in focus. Frame space 1920 × 1080, wider ─
const PASTURE_BOX = [-280, 40, 2420, 1100]
const inFrame = (ox, oy, body) => `<g transform="translate(${-ox} ${-oy})">${body}</g>`
const LIGHTS = { night: '<g fill="#F3C878"><path d="M444 690h9v11h-9zM478 690h9v11h-9zM548 696h7v8h-7z"/></g>' }

// Kind, ground x, ground y, size, facing left, coat. The last five stand
// over the five readings of the home page: their collars are the waypoints.
export const HERD = [
  ['stand', 1156, 742, 0.115, 0, 0], ['graze', 800, 752, 0.12, 1, 1], ['stand', 1560, 700, 0.1, 1, 0],
  ['stand', -62, 1040, 0.6, 0, 0], ['lie', 352, 1012, 0.54, 0, 2], ['stand', 846, 962, 0.45, 0, 1], ['graze', 1544, 1088, 0.8, 1, 0], ['stand', 1972, 934, 0.44, 1, 1],
]
// The farmer, among them: where he stands, and the phone in his hand
const FARMER = [1196, 1016, 0.35]
export const HIS_PHONE = pe.FIELD_PHONE.map((v, i) => Math.round(FARMER[i] + (v - [210, 748][i]) * FARMER[2]))
const UNIT = { stand: [508, 190], graze: [494, 296], lie: [508, 322] }
/** Where a cow's collar sits, in frame space: the live layer lights it. */
export const collarOf = ([kind, x, y, k, left]) => {
  const [ux, uy] = UNIT[kind]
  return [x + (left ? -1 : 1) * (ux - 320) * k, y + (uy + 1 - 430) * k]
}
const animal = ([kind, x, y, k, left, tone]) =>
  `<ellipse cx="${x}" cy="${y - 2 * k}" rx="${250 * k}" ry="${13 * k}" fill="#22382B" opacity="0.55"/><g transform="translate(${x + (left ? 320 : -320) * k} ${y - 430 * k}) scale(${left ? -k : k} ${k})">${sideCow(kind, { tone })}</g>`

const both = (make) => ({ day: () => make('day'), night: () => make('night') })
const at = (hour, day, dark) => (hour === 'night' ? night(day, dark) : day)
const pastureBack = (hour) => sheet({
  box: PASTURE_BOX,
  body: (hour === 'night' ? nightSky(...PASTURE_BOX, 9, 170) + moon : inFrame(440, 80, pa.sky()) + g(1060, 226, 1, pa.sun())) + at(hour, inFrame(440, 80, pa.far()), LAND),
})
const moon = '<mask id="cr"><path d="M1700 60h300v240h-300z" fill="#000"/><circle cx="1836" cy="150" r="50" fill="#fff"/><circle cx="1858" cy="134" r="45" fill="#000"/></mask><circle cx="1836" cy="150" r="50" fill="#F2EBD0" mask="url(#cr)"/>'
const pastureFront = (hour) => sheet({
  box: PASTURE_BOX,
  body: at(hour, inFrame(440, 80, pa.ridgePlate() + pa.rotorPlate() + pa.fog(hour === 'night' ? 0.4 : 0.95) + pa.midPlate()) + HERD.slice(0, 3).map(animal).join('') + inFrame(440, 80, pa.nearPlate() + pa.groundPlate()), LAND)
    + (LIGHTS[hour] ?? '') + at(hour, HERD.slice(3).map(animal).join('') + g(FARMER[0] - 210 * FARMER[2], FARMER[1] - 748 * FARMER[2], FARMER[2], pe.farmerOut()), COAT),
})

// ── The same land from above, with what moves on it ───────────────────
const yard = '<radialGradient id="yl"><stop offset="0" stop-color="#F9DFA6" stop-opacity=".75"/><stop offset=".4" stop-color="#F9DFA6" stop-opacity=".24"/><stop offset="1" stop-color="#F9DFA6" stop-opacity="0"/></radialGradient><circle cx="1916" cy="300" r="330" fill="url(#yl)"/><circle cx="1916" cy="290" r="9" fill="#FCE3AC"/>'
const fieldsBack = (hour) => sheet({ box: fi.FIELDS, body: at(hour, fi.ground(), LAND) })
const fieldsFront = (hour) => sheet({ box: fi.FIELDS, body: at(hour, fi.standing(), { ...COAT, level: 0.56 }) + (hour === 'night' ? yard : '') })

// ── Kitchen ───────────────────────────────────────────────────────────
const KITCHEN_BOX = [-100, -80, 2160, 1180]
const STEEL = { tint: [112, 138, 168], hue: 0.42, level: 0.3, gamma: 1.7, floor: [10, 14, 20], keep: ['#F3C878'] }
const TIN = [1160, 262, 0.9]
const PHONE = [1500, 250, 0.88]
const kitchenBack = (hour) => sheet({
  box: KITCHEN_BOX,
  body: g(70, 40, 1, ki.outside(hour === 'night' ? 'night' : 'noon')) + at(hour, inFrame(240, 80, ki.wall()), STEEL) + (hour === 'night' ? '' : inFrame(240, 80, ki.shaft())) + at(hour, inFrame(240, 80, ki.back()), STEEL),
})
const hood = '<linearGradient id="hood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9DFA6" stop-opacity=".5"/><stop offset="1" stop-color="#F9DFA6" stop-opacity="0"/></linearGradient><filter id="soft" x="-.1" width="1.2"><feGaussianBlur stdDeviation="26 0"/></filter><path d="M1060 288H2060L2400 800H760Z" fill="url(#hood)" filter="url(#soft)"/><path d="M1100 284h860v8h-860z" fill="#FCE3AC"/>'
const kitchenFront = (hour) => {
  const lit = { ...STEEL, level: 0.72, gamma: 1.4, hue: 0.8, tint: [190, 164, 120] }
  return sheet({
    box: KITCHEN_BOX,
    body: at(hour, inFrame(240, 80, ki.counter()), { ...lit, level: 0.42, hue: 0.6 }) + (hour === 'night' ? hood : '')
      + at(hour, g(...TIN, ki.tin()), { ...lit, level: 0.9 })
      + g(...PHONE, at(hour, ki.handBack(), lit) + `<clipPath id="scr"><path d="M116 66h408v640h-408z"/></clipPath><g clip-path="url(#scr)"><path d="M116 66h408v640h-408z" fill="#2F5A43"/>${g(118, 128, 1.27, ki.label(0, 0))}</g>` + at(hour, ki.phone() + ki.fingers(), lit)),
  })
}
/** The lot and the date on the phone's screen: what the live OCR brackets close on. */
export const READ = [140, 466, 462, 670].map((v, i) => Math.round(PHONE[i % 2] + v * PHONE[2]))

// ── Clinic, 23:47. One hour only: it is when the phone gets answered ──
const CLINIC_BOX = [-100, -140, 2100, 1150]
// On a phone there is no room for the window beside the handset: it goes
// behind it, and the handset comes closer. The file does it by itself, from
// the shape it is shown in; CSS moves the live screen with it (.live-screen).
const PORTRAIT = '<style>@media (max-aspect-ratio:19/10){.pw{transform:translate(990px,92px)}.pp{transform:translate(-935px,-425px) scale(1.55)}.pc{display:none}}</style>'
export const CLINIC_PHONE = [1580, 352]
const hands = '<g transform="translate(1000 210)"><path d="M0 8V-40" stroke="#141926" stroke-width="8" stroke-linecap="round" transform="rotate(353.5)"/><path d="M0 12V-62" stroke="#141926" stroke-width="5.5" stroke-linecap="round" transform="rotate(282)"/><circle r="6" fill="#141926"/></g>'
const clinicBack = () => sheet({ box: CLINIC_BOX, defs: PORTRAIT, body: `<path d="M-100 -140h2100v1200h-2100z" fill="#2C3850"/><g class="pw">${inFrame(240, 80, cl.outside() + cl.wall())}</g>` })
const clinicFront = () => sheet({ box: CLINIC_BOX, defs: PORTRAIT, body: `<g class="pc">${g(910, 120, 1, cl.clock()) + hands}</g>` + inFrame(240, 80, cl.desk(undefined, 250)) + `<g class="pp">${g(...CLINIC_PHONE, 1, cl.phone())}</g>` })

// ── Ares, at night ────────────────────────────────────────────────────
// The footer crops the top of it; /contact, which writes in the sky, shows it whole
const ARES_BOX = [-100, -78, 2160, 1188]
const glints = () => {
  const r = rng(12)
  let d = ''
  for (let i = 0; i < 46; i++) d += `M${Math.round(60 + r() * 1350)} ${Math.round(672 + r() * 150)}h${Math.round(26 + r() * 66)}`
  return `<path d="${d}" stroke="#A8B4DC" stroke-width="2.6" stroke-linecap="round" opacity=".6"/>`
}
const aresBack = () => sheet({ box: ARES_BOX, body: inFrame(240, 80, ar.sky(972, 440)) })
const aresFront = () => sheet({
  box: ARES_BOX,
  body: inFrame(240, 80, ar.shore() + ar.water()) + glints() + inFrame(240, 80, ar.pier())
    + [['#B9503C', '#E4E1DC', 560, 770], ['#3E6C8C', '#D9D3C6', 820, 800], ['#D9D3C6', '#B9503C', 300, 800]].map(([hull, cabin, x, y]) => g(x + 10, y + 40, 1, ar.boat(hull, cabin))).join('')
    + inFrame(240, 80, ar.village() + ar.lampGlow() + ar.promenade() + ar.rail() + ar.lamp()),
})

// ── The bench in Abadín ───────────────────────────────────────────────
const BENCH_BOX = [-100, -40, 2160, 1070]
const SHED = { tint: [104, 128, 160], hue: 0.42, level: 0.34, gamma: 1.6, floor: [10, 13, 18], keep: ['#FCE3AC', '#F3C878'] }
export const COLLARS = wo.COLLARS.map(([x, y, k]) => [x, y - 36 * k, k])
const benchLight = '<radialGradient id="bl"><stop offset="0" stop-color="#F9DFA6" stop-opacity=".62"/><stop offset=".45" stop-color="#F9DFA6" stop-opacity=".22"/><stop offset="1" stop-color="#F9DFA6" stop-opacity="0"/></radialGradient><ellipse cx="1640" cy="640" rx="760" ry="470" fill="url(#bl)"/>'
const benchBack = (hour) => sheet({
  box: BENCH_BOX,
  body: g(-120, 60, 1.12, ki.outside(hour === 'night' ? 'night' : 'noon')) + at(hour, inFrame(240, 80, wo.wall()), SHED) + (hour === 'night' ? benchLight : ''),
})
const benchFront = (hour) => sheet({ box: BENCH_BOX, body: at(hour, inFrame(240, 80, wo.tools() + wo.bench()), { ...SHED, hue: 0.8, level: 0.6, gamma: 1.45, tint: [180, 160, 120] }) })

// ── The three who use it, from behind, each at work ───────────────────
const PERSON_BOX = [520, 0, 900, 1080]
const figure = (make) => g(0, 0, 1, make())
const farmer = (hour) => sheet({
  box: PERSON_BOX,
  body: (hour === 'night' ? nightSky(...PERSON_BOX, 21, 70) : '') + at(hour, `<g transform="translate(-1750 -576) scale(1.745)">${hour === 'night' ? '' : pa.sky()}${pa.far()}${pa.ridgePlate()}${pa.rotorPlate()}${pa.fog(0.8)}${pa.midPlate({ granary: false })}${pa.nearPlate({ bare: true })}</g>`, LAND)
    + at(hour, `<g transform="translate(1759 347) scale(-1.12 1.12)">${sideCow('stand')}</g>` + figure(pe.farmer), COAT),
})
// What the scan wrote on the ticket, as in the film
const filled = [['Aceite AOVE', 56, 246], ['L-2026-0847', 56, 358], ['15/03/2026', 56, 470], ['Lote detectado', 122, 582]]
  .map(([t, x, y]) => `<text x="${x}" y="${y}" font-family="Spline" font-size="42" fill="#262B26">${t}</text>`).join('')
const cook = (hour) => sheet({
  box: PERSON_BOX,
  body: g(70, 40, 1, ki.outside(hour === 'night' ? 'night' : 'noon')) + at(hour, inFrame(240, 80, ki.wall() + ki.back() + ki.counter()), STEEL) + (hour === 'night' ? hood : '')
    + at(hour, g(1157, 293, 0.47, ki.ticket() + filled) + figure(pe.cook), { ...STEEL, hue: 0.8, level: 0.8, gamma: 1.4, tint: [190, 164, 120] }),
})
const receptionist = (hour) => sheet({
  box: PERSON_BOX,
  body: room(hour) + pool(hour, 1262, 240, 560) + pendant(hour, 1262, 210, 0.8) + inFrame(240, 80, cl.desk(HOURS[hour])) + at(hour, g(1185, 441, 0.56, cl.agenda()), PAPER) + her(hour),
})

// ── The same two rooms from further back, for the Work page ───────────
// Service: the record is on the rail and nobody typed it
const RAIL = [1668, 292, 0.52]
const service = (hour) => sheet({
  box: KITCHEN_BOX,
  body: at(hour, inFrame(240, 80, ki.counter()), { ...STEEL, level: 0.4, hue: 0.55 }) + (hour === 'night' ? hood : '')
    + at(hour, g(...RAIL, ki.ticket() + filled) + g(560, 40, 1, pe.cook()), { ...STEEL, hue: 0.8, level: 0.8, gamma: 1.4, tint: [190, 164, 120] }),
})
// The diary with the slot the agent offered at 23:47. By day it is the
// morning after; by night, the same desk before closing: the clinic's own
// window, and one lamp over the page
const HOURS = { day: cl.MORNING, night: undefined }
const HER = { tint: [140, 146, 172], hue: 0.84, level: 0.74, gamma: 1.5 }
const PAPER = { tint: [206, 186, 148], hue: 0.8, level: 0.92, gamma: 1.2 }
const room = (hour) => (hour === 'night' ? '<path d="M-100 -140h2100v1200h-2100z" fill="#2C3850"/>' + inFrame(240, 80, cl.outside() + cl.wall()) : inFrame(240, 80, cl.outsideDay() + cl.wall(cl.MORNING)))
const pendant = (hour, x, y, k) => g(x, y, k, hour === 'night'
  ? '<path d="M0 -600V-64" stroke="#141926" stroke-width="7"/><path d="M-96 0C-92 -44 -50 -68 0 -68C50 -68 92 -44 96 0Z" fill="#141926"/><path d="M-84 0H84C70 20 40 26 0 26C-40 26 -70 20 -84 0Z" fill="#FCE3AC"/>'
  : '<path d="M0 -600V-64" stroke="#5F7C83" stroke-width="7"/><path d="M-96 0C-92 -44 -50 -68 0 -68C50 -68 92 -44 96 0Z" fill="#3F8C86"/><path d="M-96 0C-92 -44 -50 -68 0 -68C-30 -50 -44 -24 -46 0Z" fill="#2B6460"/><path d="M-84 0H84C70 14 40 18 0 18C-40 18 -70 14 -84 0Z" fill="#F4F3EA"/>')
const pool = (hour, x, y, r) => (hour === 'night' ? `<radialGradient id="lp"><stop offset="0" stop-color="#F9DFA6" stop-opacity=".62"/><stop offset=".3" stop-color="#F9DFA6" stop-opacity=".24"/><stop offset="1" stop-color="#F9DFA6" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#lp)"/>` : '')
// The light already drawn on her hair and shoulder turns warm at night
const WARM = { '#83BDB5': '#C9B98A', '#A2623C': '#9A6A44' }
const her = (hour) => at(hour, hour === 'night' ? pe.receptionist().replace(/#83BDB5|#A2623C/g, (c) => WARM[c]) : pe.receptionist(), { ...HER, keep: Object.values(WARM) })
const AGENDA = [1690, 412, 0.72] // standing on the counter
const LAMP = [1790, 262]
const receptionBack = (hour) => sheet({ box: CLINIC_BOX, body: room(hour) + pool(hour, LAMP[0], LAMP[1] + 40, 760) + pendant(hour, ...LAMP, 1) })
const receptionFront = (hour) => sheet({
  box: CLINIC_BOX,
  body: inFrame(240, 80, cl.desk(HOURS[hour], -420)) + at(hour, g(...AGENDA, cl.agenda()), PAPER) + g(560, -20, 1, her(hour)),
})

/** What each of them has been left ready: the lot on the ticket, the slot in the diary. */
export const READY = [[RAIL, 70, 569], [AGENDA, 8, 212]].map(([[x, y, k], u, v]) => [Math.round(x + u * k), Math.round(y + v * k)])

// ── The shelf: what runs at Innogando, one thing per project ──────────
const SHELF_BOX = [0, 0, 608, 400]
const shelf = (thing, keep = []) => both((hour) => sheet({ box: SHELF_BOX, body: at(hour, thing(), { tint: [150, 146, 128], hue: 0.78, level: 0.84, gamma: 1.24, floor: [22, 27, 24], keep }) }))
const SCREEN = ['#DFE7E0', '#FFFFFF', '#A9CDB4', '#BFD3C5']

// ── The hall at HackUDC: by night the light comes from the laptops ────
const HALL_BOX = [0, 0, 2160, 1040]
const pools = `<radialGradient id="pl"><stop offset="0" stop-color="#F9DFA6" stop-opacity=".42"/><stop offset=".5" stop-color="#F9DFA6" stop-opacity=".13"/><stop offset="1" stop-color="#F9DFA6" stop-opacity="0"/></radialGradient>${[330, 830, 1330, 1830].map((x) => `<ellipse cx="${x}" cy="190" rx="330" ry="330" fill="url(#pl)"/>`).join('')}`
const hallBack = (hour) => sheet({ box: HALL_BOX, body: at(hour, of.hallBack(), { tint: [96, 122, 160], hue: 0.36, level: 0.25, gamma: 1.7, keep: ['#FCE3AC'] }) + (hour === 'night' ? pools : '') })
const hallFront = (hour) => sheet({ box: HALL_BOX, body: at(hour, of.hallFront(), { tint: [140, 146, 156], hue: 0.78, level: 0.66, gamma: 1.5, keep: ['#A9CDB4', '#8FB0C2', '#E0DCCB', '#D9A08C'] }) })

// ── The headland at A Coruña: the lighthouse is lit at night ──────────
const COAST_BOX = co.COAST
const SHORE = { tint: [104, 140, 186], hue: 0.42, level: 0.44, gamma: 1.6, keep: ['#FCE3AC'] }
const [bx, by] = co.LAMP
const beam = `<linearGradient id="bm" gradientUnits="userSpaceOnUse" x1="${bx}" y1="${by}" x2="120" y2="250"><stop offset="0" stop-color="#FCE3AC" stop-opacity=".62"/><stop offset=".5" stop-color="#FCE3AC" stop-opacity=".16"/><stop offset="1" stop-color="#FCE3AC" stop-opacity="0"/></linearGradient><path d="M${bx} ${by - 12}L0 90V400L${bx} ${by + 12}Z" fill="url(#bm)"/><radialGradient id="bh"><stop offset="0" stop-color="#FCE3AC" stop-opacity=".7"/><stop offset="1" stop-color="#FCE3AC" stop-opacity="0"/></radialGradient><circle cx="${bx}" cy="${by}" r="150" fill="url(#bh)"/>`
const coastBack = (hour) => sheet({ box: COAST_BOX, body: (hour === 'night' ? nightSky(...COAST_BOX, 33, 150) + beam : co.sky()) + at(hour, co.farSea(hour), SHORE) })
const coastFront = (hour) => sheet({ box: COAST_BOX, body: at(hour, co.nearSea() + co.hill() + co.tower() + co.slope(), SHORE) + at(hour, co.people(), { ...SHORE, hue: 0.76, level: 0.72, gamma: 1.45 }) })

// ── 1hack: a hundred places, a hundred people ─────────────────────────
const crowd = (cols) => both((hour) => sheet({ box: cr.crowdBox(cols), plain: true, body: at(hour, cr.crowd(cols), { tint: [150, 160, 176], hue: 0.8, level: 0.66, gamma: 1.35, floor: [26, 31, 31] }) }))

/** viewBox of each stage, shared by its art and its live layer. */
export const boxes = { fields: fi.FIELDS, pasture: PASTURE_BOX, kitchen: KITCHEN_BOX, clinic: CLINIC_BOX, bench: BENCH_BOX, service: KITCHEN_BOX, reception: CLINIC_BOX, ares: ARES_BOX, coast: COAST_BOX }

/** Out of focus behind the hero. Blurring it would cost a phone more than
    drawing the page, so it ships already blurred: `backdrop.mjs` renders
    these two to public/backdrop, and the OG image draws them itself. */
export const backdrops = { valley: both(valley) }
/** Every file the site serves: name → { day, night }, or night alone. */
export const plates = {
  cow: { day: cowDay, night: cowNight },
  'pasture-back': both(pastureBack), 'pasture-front': both(pastureFront),
  'fields-back': both(fieldsBack), 'fields-front': both(fieldsFront),
  'kitchen-back': both(kitchenBack), 'kitchen-front': both(kitchenFront),
  'service-back': both(kitchenBack), 'service-front': both(service),
  'reception-back': both(receptionBack), 'reception-front': both(receptionFront),
  'bench-back': both(benchBack), 'bench-front': both(benchFront),
  'shelf-mugs': shelf(of.mugs), 'shelf-leads': shelf(of.leads), 'shelf-clock': shelf(of.clock), 'shelf-phone': shelf(of.phone, SCREEN),
  'hall-back': both(hallBack), 'hall-front': both(hallFront),
  'coast-back': both(coastBack), 'coast-front': both(coastFront),
  'crowd-wide': crowd(25), 'crowd-tall': crowd(10),
  farmer: both(farmer), cook: both(cook), receptionist: both(receptionist),
  'clinic-back': { night: clinicBack }, 'clinic-front': { night: clinicFront },
  'ares-back': { night: aresBack }, 'ares-front': { night: aresFront },
}
