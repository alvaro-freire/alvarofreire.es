/**
 * Heads from behind. What tells the back of a head from a face with nothing
 * on it is the nape: the hair ends in a ragged line above it, and grows from
 * a crown or a parting. So every head here is skin first, hair on top.
 *
 * Local space: crown at (0, -391), ears at y = -302, neck down to -160.
 * `over(ink)` draws what is worn or tied; `flat()` is the version for the
 * crowd, one <use> per head.
 */
import { shape, lin, rad } from './lib.mjs'

const SKULL = 'M-54 -286C-58 -352 -30 -384 0 -384C30 -384 58 -352 54 -286C54 -254 46 -232 33 -219C31 -200 34 -184 42 -172H-42C-34 -184 -31 -200 -33 -219C-46 -232 -54 -254 -54 -286Z'
const EARS = 'M-54 -302c-14 -4 -16 16 -8 28c6 8 12 6 14 0ZM54 -302c14 -4 16 16 8 28c-6 8 -12 6 -14 0Z'

const TOP = 'M-57 -284C-64 -352 -34 -391 0 -391C34 -391 64 -352 57 -284'
const CROP = `${TOP}C55 -268 50 -256 44 -249L41 -254C39 -244 36 -240 31 -235L28 -243L22 -231L15 -240L9 -229L3 -238L-5 -228L-10 -239L-17 -231L-23 -242L-30 -234C-35 -239 -38 -244 -40 -253L-44 -248C-50 -256 -55 -268 -57 -284Z`
const UP = `${TOP}C56 -268 51 -256 43 -248C29 -240 14 -238 0 -244C-14 -238 -29 -240 -43 -248C-51 -256 -56 -268 -57 -284Z`
const WHORL = 'M4 -368C-20 -366 -42 -340 -49 -292M3 -364C-16 -352 -31 -318 -34 -262M5 -362C0 -336 -10 -296 -12 -248M9 -362C18 -338 20 -298 14 -252M11 -365C30 -350 40 -314 40 -264M1 -372C-14 -384 -30 -376 -40 -358M10 -370C26 -380 42 -364 50 -326M-1 -369c3 -9 15 -8 14 1c-1 7 -10 8 -12 2'
const FALL = 'M-4 -352C-30 -338 -44 -290 -46 -150M-3 -338C-20 -310 -28 -240 -24 -136M3 -338C18 -310 24 -240 20 -134M5 -352C30 -338 44 -290 46 -150'

const plait = Array.from({ length: 6 }, (_, i) => { const y = -250 + i * 20, w = 17 - i; return `M-${w} ${y}C-${w + 5} ${y + 13} -9 ${y + 25} 0 ${y + 22}C9 ${y + 25} ${w + 5} ${y + 13} ${w} ${y}C8 ${y + 9} -8 ${y + 9} -${w} ${y}Z` }).join('')

export const CUTS = [
  { hair: CROP, strands: WHORL },
  // Short at the sides
  { hair: 'M-57 -322C-55 -368 -32 -391 0 -391C32 -391 55 -368 57 -322C48 -302 38 -300 30 -291C20 -297 10 -287 0 -293C-10 -287 -20 -297 -30 -291C-38 -300 -48 -302 -57 -322Z', faded: 'M-56 -326H56C58 -290 54 -262 44 -250C30 -234 16 -236 0 -238C-16 -236 -30 -234 -44 -250C-54 -262 -58 -290 -56 -326Z',
    strands: 'M4 -368C-18 -366 -38 -348 -47 -322M4 -364C-10 -352 -22 -328 -25 -302M8 -363C10 -342 8 -320 4 -300M11 -365C26 -352 34 -332 33 -304M1 -372C-12 -384 -28 -378 -38 -364M10 -370C24 -380 40 -368 48 -342M-1 -369c3 -9 15 -8 14 1c-1 7 -10 8 -12 2' },
  // Up in a bun
  { hair: `${UP}M-34 -384C-41 -428 -14 -441 2 -439C31 -438 42 -412 34 -384C20 -370 -20 -370 -34 -384Z`, wisps: 'M-31 -244q-3 11 3 19M25 -243q5 9 -1 17M-6 -243q1 8 -3 13',
    strands: 'M-51 -282C-46 -322 -30 -354 -12 -370M-34 -250C-33 -292 -21 -338 -7 -368M-12 -246C-12 -292 -6 -332 -2 -366M12 -246C12 -292 6 -332 2 -366M34 -250C33 -292 21 -338 7 -368M51 -282C46 -322 30 -354 12 -370M-20 -392C-28 -414 -8 -430 8 -424C24 -416 20 -394 4 -396C-6 -397 -6 -410 4 -410', tie: 'M-31 -379Q0 -365 31 -379' },
  // Tied back
  { hair: `${UP}M14 -318C33 -282 33 -218 21 -174C16 -152 8 -140 3 -120C-2 -136 -15 -150 -21 -174C-33 -218 -34 -282 -14 -318Z`, wisps: 'M-33 -244q-2 10 3 17M31 -244q4 8 0 16',
    strands: 'M-54 -298C-36 -314 -22 -320 -12 -319M-47 -342C-32 -338 -18 -330 -11 -323M-24 -378C-19 -356 -12 -338 -6 -326M2 -388V-328M27 -377C20 -356 13 -338 7 -326M48 -342C34 -338 20 -330 12 -323M54 -298C36 -314 22 -320 12 -319M-38 -250C-34 -274 -28 -290 -22 -300M38 -250C34 -274 28 -290 22 -300M-10 -306C-20 -266 -20 -214 -10 -166M9 -306C20 -266 20 -214 9 -168M0 -304C-2 -254 2 -204 0 -150', tie: 'M-15 -317Q0 -311 15 -317' },
  // Long, with its parting
  { hair: `M-58 -290C-64 -360 -34 -391 0 -391C34 -391 64 -360 58 -290C60 -236 68 -186 60 -142C57 -132 52 -126 44 -121L41 -131C36 -120 28 -114 17 -111L13 -121C8 -112 -2 -108 -13 -109L-16 -120C-22 -113 -30 -114 -38 -119L-42 -129C-46 -124 -52 -128 -57 -136C-68 -178 -60 -236 -58 -290Z`, strands: FALL, parting: 'M0 -390C-3 -376 2 -362 0 -342', long: true },
  // One plait
  { hair: `${UP}${plait}M-8 -131L-13 -104L-3 -110L2 -98L6 -110L13 -106L8 -131Z`, strands: 'M-6 -344C-34 -330 -46 -304 -42 -254M-4 -326C-20 -308 -26 -280 -18 -250M6 -344C34 -330 46 -304 42 -254M4 -326C20 -308 26 -280 18 -250', parting: 'M0 -390C-3 -374 3 -352 0 -336C-2 -312 2 -290 0 -262', plait, tie: 'M-9 -130Q0 -126 9 -130' },
  // Curls
  { hair: 'M-58 -300C-86 -324 -70 -364 -50 -366C-46 -396 -12 -404 2 -396C28 -408 56 -390 56 -366C82 -352 82 -316 62 -300C72 -280 56 -254 40 -258C32 -238 10 -236 2 -248C-10 -232 -30 -238 -36 -256C-56 -254 -70 -280 -58 -300Z',
    strands: 'M-56 -330c2 -16 24 -16 22 0c-2 12 -17 9 -15 -1M-26 -366c4 -16 26 -13 22 3c-4 11 -18 6 -14 -3M16 -364c4 -16 26 -12 22 4c-4 10 -17 6 -14 -4M-20 -322c2 -16 24 -16 22 0c-2 12 -17 9 -15 -1M20 -326c4 -16 26 -12 22 4c-4 10 -17 6 -14 -4M-44 -288c3 -15 23 -14 21 1c-2 11 -16 8 -14 -1M-6 -282c3 -15 23 -14 21 1c-2 11 -16 8 -14 -1M30 -286c3 -15 23 -14 21 1c-2 11 -16 8 -14 -1' },
  // A cap: the gap over the strap is what a cap has at the back
  { hair: CROP, strands: 'M-44 -290L-42 -256M-24 -286L-26 -250M-6 -284V-248M14 -286L16 -248M34 -288L34 -254', cap: true,
    dome: 'M-60 -294C-67 -362 -34 -397 0 -397C34 -397 67 -362 60 -294C50 -289 40 -287 27 -286C25 -314 -25 -314 -27 -286C-40 -287 -50 -289 -60 -294Z', seams: 'M0 -396V-309M-3 -395C-28 -372 -42 -336 -43 -291M3 -395C28 -372 42 -336 43 -291M-27 -288Q0 -282 27 -288', band: 'M-28 -289Q0 -283 28 -289' },
  // A wool hat with its fold
  { hair: CROP, strands: 'M-38 -274L-38 -252M-16 -270L-18 -246M6 -270V-246M28 -272L28 -250', cap: true,
    dome: 'M-58 -306C-66 -374 -32 -405 0 -405C32 -405 66 -374 58 -306ZM-64 -320C-30 -309 30 -309 64 -320L62 -283C30 -271 -30 -271 -62 -283Z', seams: 'M-64 -320C-30 -309 30 -309 64 -320M-50 -314L-49 -281M-34 -311L-33 -277M-17 -309L-17 -274M0 -308V-274M17 -309L17 -274M34 -311L33 -277M50 -314L49 -281M-2 -403C-22 -384 -32 -354 -33 -315M2 -403C22 -384 32 -354 33 -315M0 -402V-312' },
  // Headphones
  { hair: CROP, strands: WHORL, phones: true },
  { hair: `M-58 -290C-64 -360 -34 -391 0 -391C34 -391 64 -360 58 -290C60 -250 62 -214 56 -186C53 -176 48 -170 41 -166L38 -175C32 -165 24 -161 13 -159L10 -168C4 -160 -6 -157 -16 -159L-19 -168C-25 -162 -33 -163 -40 -168L-43 -177C-48 -173 -52 -178 -55 -186C-62 -214 -60 -250 -58 -290Z`, strands: 'M-4 -352C-28 -338 -42 -290 -43 -194M-3 -338C-18 -310 -26 -240 -22 -180M3 -338C16 -310 22 -240 18 -180M5 -352C28 -338 42 -290 43 -194', parting: 'M0 -390C-3 -376 2 -362 0 -342', long: true, phones: true },
]
const PHONES = '<path d="M-61 -296C-64 -412 64 -412 61 -296" stroke="#262B26" stroke-width="12" fill="none"/><path d="M-76 -314h22v54h-22a10 10 0 0 1 -9 -10v-34a10 10 0 0 1 9 -10ZM76 -314h-22v54h22a10 10 0 0 0 9 -10v-34a10 10 0 0 0 -9 -10Z" fill="#262B26"/><path d="M-79 -304v34M79 -304v34" stroke="#66736F" stroke-width="4"/>'

// Hair far enough from the skin it stands on: dark, light, shine
export const HAIR = { black: ['#1D1A1C', '#0B090A', '#5A555A'], brown: ['#3B2619', '#1E120B', '#7A5A44'], chestnut: ['#542C19', '#2D160B', '#965F3F'], ginger: ['#A8431C', '#69250C', '#DD8250'], straw: ['#E0CB95', '#A78A50', '#F8ECC6'], grey: ['#C3C1B9', '#85837B', '#F0EFE9'] }
export const PEOPLE = [
  [['#E6B793', '#AE7A58'], ['ginger', 'chestnut', 'straw', 'brown', 'grey', 'black']],
  [['#D39A74', '#9C6243'], ['brown', 'black', 'chestnut', 'brown', 'black', 'grey']],
  [['#B97E58', '#7C4A2E'], ['black', 'brown']],
  [['#8A5A3E', '#553322'], ['black']],
].map(([skin, hair]) => ({ skin, hair: hair.map((h) => HAIR[h]) }))

/** A fade needs hair darker than the skin it fades into. */
export const hairFor = (cut, hair) => (cut.faded ? hair.filter((h) => h !== HAIR.straw && h !== HAIR.grey && h !== HAIR.ginger) : hair)

/** [skin, hair]: the skin goes under the clothes and the hair over them. */
export function head(cut, [s, sd], [h, hd, hl], [w, wd, wl] = ['#5B6B5C', '#39443E', '#8FA08F']) {
  const line = (d, color, width, o = 1) => `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}/>`
  const under = shape(SKULL, s, [lin(sd, -40, -170, 24, -240, 0.95)]) + (cut.long ? '' : `<path d="${EARS}" fill="${s}"/>${line('M-61 -292c-4 6 -2 12 2 16M61 -292c4 6 2 12 -2 16', sd, 3, 0.8)}`)
  const over = `${cut.faded ? shape(cut.faded, s, [lin(h, 0, -306, 0, -228, 1)]) : ''}${cut.wisps ? line(cut.wisps, h, 3.5) : ''}
    ${shape(cut.hair, h, [lin(hd, -58, -220, 26, -330, 0.95), rad(hl, 30, -344, 26, 34, 0.8)])}${line(cut.strands, hd, 3.6, 0.75)}
    ${cut.plait ? line(cut.plait, hd, 3, 0.8) : ''}${cut.parting ? line(cut.parting, s, 4) : ''}${cut.tie ? line(cut.tie, w, 9) : ''}
    ${cut.cap ? shape(cut.dome, w, [lin(wd, -60, -290, 20, -360, 0.95), rad(wl, 30, -356, 26, 22, 0.8)]) + line(cut.seams, wd, 3.4) + (cut.band ? line(cut.band, w, 8) + `<circle cx="0" cy="-397" r="6" fill="${wd}"/>` : '') : ''}${cut.phones ? PHONES : ''}`
  return [under, over]
}

/** The same, without stipple and without color: `fill` is the hair, `color` the skin. */
export const flatSkin = `<path d="${SKULL}${EARS}"/>`
export const flatHead = (cut, i) => {
  const ink = (d, w, o) => `<path d="${d}" stroke="#141814" stroke-opacity="${o}" stroke-width="${w}" fill="none"/>`
  return `${cut.faded ? `<path d="${cut.faded}" fill-opacity=".38"/>` : ''}<path d="${cut.hair}"/>${ink(cut.strands, 5, 0.42)}${cut.plait ? ink(cut.plait, 4, 0.42) : ''}${cut.parting ? `<path d="${cut.parting}" stroke="currentColor" stroke-width="5" fill="none"/>` : ''}${cut.tie ? `<path d="${cut.tie}" stroke="${['#B9503C', '#3F8C86'][i % 2]}" stroke-width="10" fill="none"/>` : ''}${cut.cap ? `<path d="${cut.dome}" fill="${['#5B6B5C', '#B9503C'][i % 2]}"/>${ink(cut.seams, 4.5, 0.42)}` : ''}${cut.phones ? PHONES : ''}`
}
