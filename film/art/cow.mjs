/**
 * The user. A Rubia Galega seen head-on: the hero of the opening shot.
 * Drawn once at full size in separate parts (body, collar, ears, jaw, head,
 * lids) so the film can make her chew, blink and flick an ear.
 *
 * Local space: 1200 × 1700, head centred on x = 600.
 */
import { shape, lin, rad, f, rng } from './lib.mjs'

export const C = {
  coat: '#CC8D4E', deep: '#9C6032', dark: '#6E3F22', light: '#E9B67A', cream: '#F3DFC0', pale: '#FBEFDB',
  muzzle: '#E4B79C', muzzleDeep: '#B97F68', nostril: '#5B3027', horn: '#EFE3C9', hornDeep: '#B9A581', tip: '#4B3B2E',
  eye: '#23160F', strap: '#2A312B', strapLight: '#4A554B', unit: '#39443B', unitLight: '#5D6A5F', hoof: '#3E332B', signal: '#E8B931',
}
const mirror = (s) => `<g transform="translate(1200 0) scale(-1 1)">${s}</g>`

// Short hair strokes, for the topknot and the chest
function hair(seed, n, [x0, y0, x1, y1], len, color, w = 3, lean = 0) {
  const r = rng(seed)
  let d = ''
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), l = len * (0.6 + r() * 0.8), k = (r() - 0.5) * 10 + lean
    d += `M${f(x)} ${f(y)}q${f(k * 0.4)} ${f(l * 0.5)} ${f(k)} ${f(l)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

// A lock of hair: a tapered, slightly curved blade from root to tip
function lock([x0, y0], [x1, y1], w, bend, fill, shades = []) {
  const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2
  return shape(`M${f(x0 - w)} ${f(y0)}Q${f(mx - w * 0.9)} ${f(my)} ${f(x1)} ${f(y1)}Q${f(mx + w * 0.9)} ${f(my)} ${f(x0 + w)} ${f(y0)}Q${f(x0)} ${f(y0 - w * 0.9)} ${f(x0 - w)} ${f(y0)}Z`, fill, shades)
}

export const body = () => {
  const barrel = 'M600 600C760 596 905 660 962 800C1010 925 1000 1090 935 1190C880 1262 740 1290 600 1290C460 1290 320 1262 265 1190C200 1090 190 925 238 800C295 660 440 596 600 600Z'
  const leg = 'M372 1080C420 1062 520 1070 552 1100C566 1180 552 1290 540 1400C534 1470 540 1540 548 1600L556 1650C500 1668 432 1666 396 1650L406 1600C412 1530 402 1460 388 1390C368 1290 352 1170 372 1080Z'
  const hoof = 'M392 1640C440 1652 510 1652 560 1640L572 1692C520 1704 430 1704 380 1692Z'
  const back = 'M330 1180C360 1170 420 1180 430 1210C430 1330 420 1450 418 1600L350 1600C348 1470 318 1330 330 1180Z'
  const legs = (s) => s
  const one = `${shape(back, C.dark, [])}<path d="M344 1590h78v40h-86z" fill="${C.hoof}"/>`
  const front = `${shape(leg, C.coat, [lin(C.deep, 350, 1250, 480, 1250, 0.95), lin(C.deep, 460, 1080, 460, 1200, 0.7), lin(C.cream, 470, 1660, 470, 1440, 0.95)])}${shape(hoof, C.hoof, [lin('#1E1813', 380, 1680, 500, 1680, 0.9)])}`
  return `
  <ellipse cx="560" cy="1690" rx="520" ry="34" fill="#22382B" opacity="0.55"/>
  ${legs(one)}${mirror(one)}
  ${shape(barrel, C.coat, [
    lin(C.deep, 180, 900, 560, 860, 0.95), lin(C.dark, 600, 1330, 600, 1040, 0.85),
    rad(C.light, 880, 760, 210, 190, 0.95), rad(C.deep, 600, 640, 330, 220, 0.8),
  ])}
  ${front}${mirror(front).replace(/<\/g>$/, '')}</g>
  ${shape('M470 700C520 690 680 690 730 700C772 800 760 960 716 1080C690 1150 640 1190 604 1196C566 1190 512 1150 486 1080C440 960 428 800 470 700Z', C.coat, [
    lin(C.deep, 430, 900, 600, 900, 0.9), rad(C.light, 700, 900, 110, 240, 0.85), lin(C.dark, 600, 660, 600, 860, 0.8),
  ])}
  ${[
    [[540, 960], [520, 1070], 24, -8, C.coat], [[660, 960], [684, 1064], 24, 8, C.light], [[600, 950], [600, 1110], 30, 0, C.coat],
    [[566, 1030], [552, 1146], 22, -6, C.coat], [[634, 1030], [650, 1140], 22, 6, C.coat], [[600, 1080], [604, 1196], 22, 6, C.coat],
  ].map(([a, b, w, k, c]) => lock(a, b, w, k, c, [lin(C.deep, a[0] - 30, b[1], a[0] + 26, a[1] + 20, 0.95)])).join('')}`
}

export const collar = () => `
  ${shape('M404 716C470 800 730 800 796 716L812 776C742 872 458 872 388 776Z', C.strap, [lin('#141814', 390, 780, 600, 800, 0.9), rad(C.strapLight, 730, 790, 90, 60, 0.8)])}
  <path d="M414 742C480 822 720 822 786 742" fill="none" stroke="${C.strapLight}" stroke-width="4" stroke-dasharray="12 10" opacity="0.9"/>
  ${shape('M508 806h184a22 22 0 0 1 22 22v92a34 34 0 0 1 -34 34h-160a34 34 0 0 1 -34 -34v-92a22 22 0 0 1 22 -22z', C.unit, [lin('#1C231E', 480, 960, 600, 860, 0.95), rad(C.unitLight, 680, 826, 110, 60, 0.9)])}
  <path d="M512 822h176" stroke="${C.unitLight}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="600" cy="884" r="29" fill="#161B17"/>`

export const ear = () => shape('M372 268C318 214 196 190 112 226C92 236 92 254 108 268C170 326 300 352 384 326C404 316 396 290 372 268Z', C.coat, [
    lin(C.deep, 240, 350, 240, 240, 0.95), rad(C.light, 200, 216, 120, 36, 0.8),
  ]) + shape('M352 280C300 246 210 232 142 246C196 290 290 312 356 306C368 302 366 290 352 280Z', C.muzzle, [lin(C.muzzleDeep, 250, 320, 250, 250, 0.9)])
  + hair(9, 16, [210, 252, 330, 284], 30, C.cream, 4, -14)

export const tag = () => `
  ${shape('M128 262h92a10 10 0 0 1 10 10v104a16 16 0 0 1 -16 16h-80a16 16 0 0 1 -16 -16v-104a10 10 0 0 1 10 -10z', C.signal, [lin('#B98A17', 120, 400, 190, 320, 0.8)])}
  <circle cx="174" cy="278" r="8" fill="#6B5210"/>
  <g fill="#3B2E0B"><rect x="140" y="304" width="7" height="34"/><rect x="152" y="304" width="4" height="34"/><rect x="161" y="304" width="9" height="34"/><rect x="175" y="304" width="4" height="34"/><rect x="184" y="304" width="6" height="34"/><rect x="195" y="304" width="9" height="34"/><rect x="140" y="350" width="64" height="9"/><rect x="140" y="366" width="42" height="9"/></g>`

export const horns = () => {
  const h = shape('M424 196C360 176 286 128 262 34C258 18 272 10 282 24C316 84 380 116 452 124C470 150 456 188 424 196Z', C.horn, [
    lin(C.hornDeep, 300, 160, 370, 90, 0.95), lin(C.tip, 258, 6, 300, 96, 1), lin(C.deep, 470, 170, 410, 160, 0.8),
  ])
  return h + mirror(h)
}

export const head = () => {
  const face = 'M600 128C676 122 752 142 792 190C812 226 806 268 790 306C770 356 752 420 740 486C732 540 748 590 744 636L456 636C452 590 468 540 460 486C448 420 430 356 410 306C394 268 388 226 408 190C448 142 524 122 600 128Z'
  const ring = 'M424 268C452 244 506 246 526 276C538 300 520 336 486 344C450 350 420 330 416 304C414 290 416 276 424 268Z'
  const eye = 'M434 284C450 264 498 264 514 288C510 316 488 328 468 326C448 322 436 306 434 284Z'
  const side = `
    ${shape(ring, C.cream, [lin(C.light, 470, 350, 470, 270, 0.9)])}
    <path d="${eye}" fill="${C.eye}"/>
    <ellipse cx="478" cy="298" rx="23" ry="20" fill="#3D2416"/>
    <path d="M430 280C450 256 500 256 520 286" fill="none" stroke="${C.dark}" stroke-width="9" stroke-linecap="round"/>
    <path d="M428 282l-22 -8M434 272l-18 -16M446 264l-10 -20" stroke="${C.dark}" stroke-width="5" stroke-linecap="round"/>`
  return `
  ${shape(face, C.coat, [
    lin(C.deep, 392, 380, 560, 380, 0.95), rad(C.light, 730, 240, 130, 170, 0.95), rad(C.light, 640, 430, 70, 200, 0.8),
    lin(C.cream, 600, 660, 600, 520, 0.95), rad(C.deep, 600, 118, 190, 70, 0.7),
  ])}
  ${side}<g transform="translate(1200 0) scale(-1 1)">${side}</g>
  <circle cx="490" cy="288" r="8" fill="#FFF7E6"/><circle cx="738" cy="288" r="8" fill="#FFF7E6"/>
  ${[
    [[520, 132], [486, 214], 22, -10, C.coat], [[690, 130], [716, 206], 22, 10, C.light],
    [[548, 118], [520, 244], 26, -14, C.light], [[660, 116], [688, 238], 26, 14, C.light],
    [[576, 108], [560, 268], 28, -12, C.coat], [[636, 108], [650, 262], 28, 14, C.light],
    [[606, 100], [602, 286], 30, 10, C.light], [[590, 100], [582, 226], 20, -8, C.cream], [[628, 102], [628, 220], 18, 8, C.cream],
  ].map(([a, b, w, k, c]) => lock(a, b, w, k, c, [lin(C.deep, a[0] - 30, b[1], a[0] + 20, a[1] + 30, 0.7)])).join('')}
  ${shape('M494 136C520 84 570 74 600 78C632 74 684 86 706 134C690 146 664 140 646 128C620 142 588 140 566 126C546 142 516 148 494 136Z', C.light, [lin(C.deep, 490, 150, 600, 100, 0.75), rad(C.cream, 654, 98, 60, 26, 0.9)])}`
}

// Muzzle (upper lip + nostrils) moves a little with the jaw; the jaw carries the chew
export const muzzle = () => {
  const m = 'M600 508C664 506 736 526 764 576C784 618 772 668 736 690C700 708 650 700 600 700C550 700 500 708 464 690C428 668 416 618 436 576C464 526 536 506 600 508Z'
  const nostril = 'M486 596C494 566 534 562 548 588C552 606 540 622 520 618C508 616 500 628 490 622C482 616 482 606 486 596Z'
  return `
  ${shape(m, C.muzzle, [lin(C.muzzleDeep, 420, 640, 560, 620, 0.9), rad(C.pale, 690, 560, 80, 40, 0.95), lin(C.muzzleDeep, 600, 730, 600, 660, 0.9), lin(C.cream, 600, 496, 600, 560, 0.9)])}
  <path d="${nostril}" fill="${C.nostril}"/><g transform="translate(1200 0) scale(-1 1)"><path d="${nostril}" fill="${C.nostril}"/></g>
  <path d="M600 640V700" stroke="${C.muzzleDeep}" stroke-width="6" stroke-linecap="round"/>
  <g fill="${C.muzzleDeep}" opacity="0.8"><circle cx="484" cy="656" r="3.4"/><circle cx="504" cy="668" r="3.4"/><circle cx="526" cy="660" r="3.4"/><circle cx="716" cy="656" r="3.4"/><circle cx="696" cy="668" r="3.4"/><circle cx="674" cy="660" r="3.4"/></g>`
}

export const jaw = () => shape('M470 640C520 660 680 660 730 640C742 706 700 764 600 766C500 764 458 706 470 640Z', C.cream, [lin(C.muzzleDeep, 480, 760, 600, 690, 0.95), lin(C.muzzleDeep, 600, 690, 600, 736, 0.55)])

export const lids = () => {
  const l = 'M428 270C450 244 504 246 524 278C530 312 498 336 468 334C440 330 424 304 428 270Z'
  const s = `${shape(l, C.coat, [lin(C.deep, 470, 250, 470, 330, 0.7)])}<path d="M430 306C450 332 496 334 522 304" fill="none" stroke="${C.dark}" stroke-width="8" stroke-linecap="round"/>`
  return s + mirror(s)
}
