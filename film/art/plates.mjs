import { svg, grainFilter } from './lib.mjs'
import * as cow from './cow.mjs'
import * as pa from './pasture.mjs'
import { sideCow } from './herd.mjs'
import * as ki from './kitchen.mjs'
import * as cl from './clinic.mjs'
import * as pe from './people.mjs'
import * as ar from './ares.mjs'
import { readFileSync } from 'node:fs'

// The site's own faces, embedded so the plates can carry type
const font = (file) => `data:font/woff2;base64,${readFileSync(new URL(file, import.meta.url)).toString('base64')}`
const FONTS = `<style>@font-face{font-family:Archivo;src:url(${font('../assets/fonts/archivo.woff2')});font-weight:700 800;font-stretch:62% 125%}@font-face{font-family:Spline;src:url(${font('../assets/fonts/spline-500.woff2')});font-weight:400 500}</style>`

const G = grainFilter('grain', 0.55)
const cowPlate = (body) => () => ({ w: 1200, h: 1720, scale: 1.4, svg: svg(1200, 1720, body, G) })
const herd = (kind, tone) => () => ({ w: 720, h: 500, scale: 1, svg: svg(720, 500, sideCow(kind, { tone }), G, '-40 -40 720 500') })
const G8 = grainFilter('grain', 0.8)
const room = (m, make, bg) => () => ({ w: m.W, h: m.H, scale: 1, bg, svg: svg(m.W, m.H, make(), G8 + FONTS) })
const small = (w, h, make, scale = 1) => () => ({ w, h, scale, svg: svg(w, h, make(), G8 + FONTS) })
// A head apart from its body, in eight poses: from the work to what is on the right
export const POSES = 8, HEAD = [540, 40, 440, 560]
const person = (name) => ({
  [`pe-${name}`]: small(1920, 1120, () => pe[name](0, 'body')),
  ...Object.fromEntries(Array.from({ length: POSES }, (_, i) => [`pe-${name}-${i}`, () => ({ w: HEAD[2], h: HEAD[3], scale: 1, svg: svg(HEAD[2], HEAD[3], pe[name](i / (POSES - 1), 'head'), G8, HEAD.join(' ')) })])),
})
const pasture = (make, bg) => () => ({ w: pa.W, h: pa.H, scale: 1, bg, svg: svg(pa.W, pa.H, make(), G8) })

export const plates = {
  'cow-body': cowPlate(cow.body()),
  'cow-collar': cowPlate(cow.collar()),
  'cow-ear': cowPlate(cow.ear()),
  'cow-tag': cowPlate(cow.tag()),
  'cow-horns': cowPlate(cow.horns()),
  'cow-head': cowPlate(cow.head()),
  'cow-muzzle': cowPlate(cow.muzzle()),
  'cow-jaw': cowPlate(cow.jaw()),
  'cow-lids': cowPlate(cow.lids()),
  'pe-out': small(420, 760, () => pe.farmerOut('body'), 1.5), 'pe-out-head': small(420, 760, () => pe.farmerOut('head'), 1.5),
  'herd-stand': herd('stand', 0), 'herd-graze': herd('graze', 1), 'herd-lie': herd('lie', 2),
  'pa-sky': pasture(pa.sky, '#F1ECDD'),
  'pa-sun': () => ({ w: 420, h: 420, scale: 1, svg: svg(420, 420, pa.sun(), G8) }),
  'pa-far': pasture(pa.far), 'pa-ridge': pasture(() => pa.ridgePlate()), 'pa-clear': pasture(() => pa.ridgePlate(pa.CLEAR)), 'pa-rotors': pasture(pa.rotorPlate), 'pa-mid': pasture(() => pa.midPlate()), 'pa-back': pasture(() => pa.midPlate({ granary: false })),
  'pa-near': pasture(pa.nearPlate), 'pa-ground': pasture(pa.groundPlate), 'pa-turf': pasture(pa.turf), 'pa-lens': pasture(pa.lensGrass),
  'pa-fog': pasture(() => pa.fog(0.95)),

  'ki-noon': small(560, 400, () => ki.outside('noon')), 'ki-dusk': small(560, 400, () => ki.outside('dusk')), 'ki-night': small(560, 400, () => ki.outside('night')),
  'ki-wall': room(ki, ki.wall), 'ki-shaft': room(ki, ki.shaft), 'ki-back': room(ki, ki.back), 'ki-counter': room(ki, () => ki.counter({ doors: [1590] })),
  'ki-tin': small(460, 670, ki.tin, 2), 'ki-label': small(320, 440, () => ki.label(0, 0), 3),
  'ki-hand': small(640, 1100, ki.handBack), 'ki-phone': small(640, 1100, ki.phone), 'ki-fingers': small(640, 1100, ki.fingers),
  'ki-ticket': small(560, 660, ki.ticket, 1.5),
  'cl-outside': room(cl, cl.outside), 'cl-wall': room(cl, cl.wall), 'cl-desk': room(cl, () => cl.desk(cl.NIGHT, 430)), 'cl-chairs': room(cl, cl.chairs),
  'cl-clock': small(190, 190, cl.clock, 1.5), 'cl-phone': small(240, 430, cl.phone, 1.5),
  'cd-outside': room(cl, cl.outsideDay), 'cd-wall': room(cl, () => cl.wall(cl.MORNING)), 'cd-desk': room(cl, () => cl.desk(cl.MORNING)),
  'cd-agenda': small(420, 520, cl.agenda, 1.5),
  ...person('farmer'), ...person('cook'), ...person('receptionist'),
  'ar-sky': room(ar, ar.sky), 'ar-shore': room(ar, ar.shore), 'ar-water': room(ar, ar.water), 'ar-pier': room(ar, ar.pier), 'ar-village': room(ar, ar.village),
  'ar-promenade': room(ar, ar.promenade), 'ar-rail': room(ar, ar.rail), 'ar-lamp': room(ar, ar.lamp), 'ar-lampglow': room(ar, ar.lampGlow),
  'ar-boat1': small(280, 200, () => `<g transform="translate(10 40)">${ar.boat('#B9503C', '#E4E1DC')}</g>`), 'ar-boat2': small(280, 200, () => `<g transform="translate(10 40)">${ar.boat('#3E6C8C', '#D9D3C6')}</g>`), 'ar-boat3': small(280, 200, () => `<g transform="translate(10 40)">${ar.boat('#D8D4CE', '#8FA5B8')}</g>`),

  // Backgrounds of the three match cuts, flattened from the plates above.
  // The fix sits at (1240, 560) in every one of them.
  'sh-farmer': { w: 1920, h: 1240, layers: ['pa-sky', 'pa-far', 'pa-ridge', 'pa-rotors', 'pa-fog', 'pa-back', 'pa-near', 'pa-ground'].map((n) => [n, -1750, -496, 1.745 * 2800]) },
  'sh-cook': { w: 1920, h: 1240, layers: [['ki-noon', 70, 120, 560], ...['ki-wall', 'ki-shaft', 'ki-back', 'ki-counter'].map((n) => [n, -240, 0, 2400])] },
  'sh-receptionist': { w: 1920, h: 1240, layers: ['cd-outside', 'cd-wall', 'cd-desk'].map((n) => [n, -240, 0, 2400]) },
}
