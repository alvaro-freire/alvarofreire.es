/**
 * Thirty seconds, drawn as a function of time.
 *
 * Every world is a stack of plates at different depths; one perspective
 * camera moves through them, and nothing remembers the previous frame:
 * renderAt(t) derives everything from t. Coordinates are "frame space",
 * 1920 × 1080. HyperFrames seeks it; ?t=12.5 freezes a frame in a browser.
 */
(() => {
  const root = document.getElementById('root'), stage = document.getElementById('stage'), type = document.getElementById('type')
  const BASE = document.currentScript.src.replace(/film\.js.*$/, '')
  const VW = +root.dataset.width, VH = +root.dataset.height, TALL = VH > VW
  root.style.width = VW + 'px'; root.style.height = VH + 'px'
  root.classList.toggle('tall', TALL)
  // What is written in the picture, in the language of the page
  const say = (en, es) => (document.documentElement.lang === 'es' ? es : en)

  // ── Time and easing ────────────────────────────────────────────────────
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
  const lerp = (a, b, k) => a + (b - a) * k
  const bez = (x1, y1, x2, y2) => (x) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let lo = 0, hi = 1, u = x
    for (let i = 0; i < 24; i++) { const X = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3; if (X < x) lo = u; else hi = u; u = (lo + hi) / 2 }
    return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3
  }
  const move = bez(0.6, 0, 0.2, 1), out = (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * clamp(x))), leave = bez(0.7, 0, 0.9, 0.5), soft = bez(0.4, 0, 0.4, 1), pull = bez(0.45, 0, 0.12, 1), dive = bez(0.7, 0, 0.75, 0.85), linear = (x) => x
  const seg = (t, a, d, e = out) => e(clamp((t - a) / d))
  const between = (t, a, b) => t >= a && t < b

  // ── Small DOM kit ──────────────────────────────────────────────────────
  const el = (tag, cls, parent, html = '') => { const n = document.createElement(tag); if (cls) n.className = cls; n.innerHTML = html; parent.append(n); return n }
  const NS = 'http://www.w3.org/2000/svg'
  const svgEl = (parent, w, h, html) => { const n = document.createElementNS(NS, 'svg'); n.setAttribute('width', w); n.setAttribute('height', h); n.innerHTML = html; parent.append(n); return n }
  const pick = (wide, tall) => (TALL ? tall : wide)
  const show = (n, on) => n.classList.toggle('off', !on)
  const tf = (n, x, y, s = 1, r = 0) => { n.style.transform = `translate(${x.toFixed(3)}px,${y.toFixed(3)}px)${s === 1 ? '' : ` scale(${s.toFixed(5)})`}${r ? ` rotate(${r.toFixed(3)}deg)` : ''}` }
  const op = (n, o) => { n.style.opacity = o >= 0.999 ? '' : o.toFixed(3) }
  const img = (name, w, parent) => { const n = el('img', '', parent); n.src = `${BASE}assets/plates/${name}.png`; n.style.width = w + 'px'; n.alt = ''; return n }
  const group = (parent, id) => { const g = el('div', '', parent); g.id = id; return g }

  // ── Camera: w = magnification of the plane at depth 1, C = its centre ──
  const V = [960, 474]
  const camera = (w, cx, cy) => ({ w, Z: 1 - 1 / w, c: [(V[0] + (cx - V[0]) * w - 960) / w, (V[1] + (cy - V[1]) * w - 540) / w] })
  const project = (cam, D, x, y) => { const q = D - cam.Z, s = D / q; return [V[0] + (x - V[0]) * s - cam.c[0] / q, V[1] + (y - V[1]) * s - cam.c[1] / q, s] }
  /** keys: [t, w, cx, cy, ease into this key]. Zooms turn around a fixed point: the centre is linear in 1/w. */
  const flight = (keys) => (t) => {
    let i = keys.findIndex((k) => k[0] > t)
    if (i === 0) return camera(...keys[0].slice(1, 4))
    if (i < 0) return camera(...keys.at(-1).slice(1, 4))
    const a = keys[i - 1], b = keys[i], e = (b[4] ?? move)((t - a[0]) / (b[0] - a[0]))
    const w = Math.exp(lerp(Math.log(a[1]), Math.log(b[1]), e))
    const k = Math.abs(a[1] - b[1]) < 0.12 ? e : (1 / w - 1 / a[1]) / (1 / b[1] - 1 / a[1])
    return camera(w, lerp(a[2], b[2], k), lerp(a[3], b[3], k))
  }
  /** Sprites: { n: node, D: depth, x, y: top left in frame space, k: scale } */
  const put = (cam, sp, dx = 0, dy = 0, dk = 1, r = 0) => {
    const q = sp.D - cam.Z
    if (q < 0.035) return show(sp.n, false)
    const [x, y, s] = project(cam, sp.D, sp.x + dx, sp.y + dy)
    show(sp.n, true); tf(sp.n, x, y, s * (sp.k ?? 1) * dk, r)
  }
  const fix = (parent) => { const n = el('div', 'fix', parent, '<b></b><i></i>'); return n }
  /** A fix acquires: the dot snaps in, one ring leaves. */
  const ping = (n, t, t0, size = 1) => {
    show(n, t >= t0); if (t < t0) return
    const a = seg(t, t0, 0.35), r = clamp((t - t0) / 0.95)
    n.children[1].style.transform = `scale(${(size * lerp(0.2, 1, a)).toFixed(3)})`
    n.children[0].style.transform = `scale(${(size * lerp(0.15, 1.5, out(r))).toFixed(3)})`; n.children[0].style.opacity = (r >= 1 ? 0 : (1 - r) ** 1.4).toFixed(3)
  }
  const line = (parent, w, h, d, width = 7) => { const s = svgEl(parent, w, h, `<path class="track" pathLength="1000" d="${d}" style="stroke-width:${width}"/>`); s.p = s.firstChild; s.p.style.strokeDasharray = '1000 1100'; return s }
  const draw = (s, k) => { show(s, k > 0.002); s.p.style.strokeDashoffset = (1000 * (1 - k)).toFixed(2) }

  // ══ World 1 · the valley ═══════════════════════════════════════════════
  const valley = group(stage, 'valley'), back = group(valley, 'valley-back')
  const PA = [-440, -80], P = (name, D, parent = valley) => ({ n: img(name, 2800, parent), D, x: PA[0], y: PA[1] })
  const sky = P('pa-sky', 1e6, back)
  const noonSky = { n: el('div', '', back), D: 1e6, x: PA[0], y: PA[1] }
  noonSky.n.style.cssText = 'width:2800px;height:1240px;background:linear-gradient(#BFD5DA,#D5E3DF 45%,#EAEFE3 62%)'
  const sun = { n: img('pa-sun', 420, back), D: 400, x: 0, y: 0 }
  const far = P('pa-far', 24, back)
  const name = { n: el('div', 'd', back, 'RUMI'), D: 18, x: TALL ? 528 : 206, y: 0 }
  name.n.id = 'name'
  const ridge = P('pa-clear', 12, back)
  const TURBINES = [[1856, 382, 158], [2020, 356, 166], [560, 542, 92], [700, 546, 96]] // CLEAR in art/pasture.mjs
  const rotors = { n: svgEl(back, 2800, 1240, TURBINES.map(([x, y, h]) => `<g data-x="${x + 440}" data-y="${y - h - 1 + 80}"><path d="M0 0C2 -${h * 0.2} 3 -${h * 0.4} .6 -${h * 0.56}L-1 -${h * 0.56}C-2.6 -${h * 0.3} -2 -8 0 0Z" fill="#8FA296"/><path transform="rotate(120)" d="M0 0C2 -${h * 0.2} 3 -${h * 0.4} .6 -${h * 0.56}L-1 -${h * 0.56}C-2.6 -${h * 0.3} -2 -8 0 0Z" fill="#8FA296"/><path transform="rotate(240)" d="M0 0C2 -${h * 0.2} 3 -${h * 0.4} .6 -${h * 0.56}L-1 -${h * 0.56}C-2.6 -${h * 0.3} -2 -8 0 0Z" fill="#8FA296"/></g>`).join('')), D: 12, x: PA[0], y: PA[1] }
  const fog = P('pa-fog', 8, back), mid = P('pa-mid', 5, back)
  const near = P('pa-near', 2, back), ground = P('pa-ground', 1.22, back)

  const turf = { n: img('pa-turf', 2800, back), D: 1.22, x: PA[0], y: PA[1] + 1232 } // below the frame: the tall cut sees it

  // Herd: kind, ground x, ground y, size, facing left
  const HERD = [['stand', 1156, 742, 0.115, 0], ['graze', 800, 752, 0.12, 1], ['stand', 1560, 700, 0.1, 1], ['graze', 410, 832, 0.25, 1], ['stand', 150, 874, 0.28, 0], ['stand', 1290, 936, 0.44, 0], ['lie', 1140, 1030, 0.66, 0], ['graze', 1622, 1052, 0.82, 1]]
  const ORDER = [5, 3, 0, 1, 4, 6, 2, 7]
  const UNIT = { stand: [548, 230], graze: [534, 336], lie: [548, 362] }
  const herd = HERD.map(([kind, x, y, k, flip], i) => {
    const D = clamp(0.62 / k, 1.02, 5.6), n = el('div', '', k < 0.4 ? back : valley), im = img(`herd-${kind}`, 720, n), f = fix(n), u = UNIT[kind]
    if (flip) im.style.transform = 'translate(720px,0) scaleX(-1)'
    f.style.transform = `translate(${flip ? 720 - u[0] : u[0]}px,${u[1]}px)`
    return { n, f, D, x: x - 360 * k, y: y - 470 * k, k, at: i }
  })
  // Whose herd it is: out in the field behind them, with the phone in his hand
  const OK = 0.37, OUT = [1050, 938], HAND = [OUT[0] - (210 - 44) * OK, OUT[1] - (748 - 330) * OK]
  const farmer = { n: el('div', '', valley), D: 1.3, x: OUT[0] - 210 * OK, y: OUT[1] - 748 * OK, k: OK }
  farmer.head = img('pe-out-head', 420, farmer.n); farmer.head.style.transformOrigin = '210px 196px'; img('pe-out', 420, farmer.n)
  const screen = el('div', '', farmer.n); screen.style.cssText = 'left:25px;top:294px;width:38px;height:72px;border-radius:5px;background:linear-gradient(#EEF4EA,#C9DDCB);transform:rotate(-12deg);transform-origin:50% 50%'
  farmer.f = fix(farmer.n); farmer.f.style.transform = 'translate(44px,330px)'
  // The one who looks at you
  const HK = 0.34, hero = { n: el('div', '', valley), D: 1, x: 800 - 600 * HK, y: 1056 - 1690 * HK, k: HK }
  const cow = {}
  for (const part of ['body', 'collar', 'ear', 'tag', 'ear2', 'horns', 'head', 'muzzle', 'jaw', 'lids']) cow[part] = img(`cow-${part.replace('2', '')}`, 1200, part === 'body' || part === 'collar' ? hero.n : (cow.top ??= el('div', '', hero.n)))
  cow.led = fix(hero.n); cow.led.style.transform = 'translate(600px,884px)'
  // From her collar to his hand, and on behind him to the next one
  const [hx, hy] = [HAND[0] - PA[0], HAND[1] - PA[1]], trail = { n: line(valley, 2800, 1240, `M1240 862C1330 862 1330 ${hy - 66} ${hx - 62} ${hy - 72}C${hx - 18} ${hy - 74} ${hx} ${hy - 44} ${hx} ${hy}`, 8), D: 1.12, x: PA[0], y: PA[1] }
  const onward = { n: line(valley, 2800, 1240, `M${hx} ${hy}C${hx + 60} ${hy + 120} 1700 1010 1813 910C1862 866 1890 850 1940 844C2070 826 2150 852 2260 846C2370 840 2400 786 2490 782C2600 778 2700 830 2800 806`, 8), D: 1.2, x: PA[0], y: PA[1] }
  herd[6].n.before(onward.n, farmer.n)

  const valleyCam = flight([[0, 3.25, 736, 640], [1.7, 3.4, 742, 642, linear], [2.6, 3.5, 756, 690, soft], [5.05, 1, 960, 540, move], [7.1, 1.025, 966, 540, linear], [8.3, 1.03, 966, 512, soft], [10.2, 1.05, 990, 508, linear], [30, 1.05, 990, 508]].map(([t, w, x, y, e]) => (TALL ? [t, w * (t < 3 ? 0.8 : 1), t < 3 ? 806 : 960, t < 3 ? y - 12 : 604, e] : [t, w, x, y, e])))

  // ══ World 2 · the kitchen ══════════════════════════════════════════════
  // Evening and night fall on the valley first, then on the room
  const skies = ['linear-gradient(#8E8FB4,#F2B27C 34%,#D98E62 52%,#7E6A5C)', 'linear-gradient(#1F2D4E,#2C416D 40%,#26375B 58%,#17203A)'].map((c) => { const n = el('div', '', stage); n.style.cssText = `left:-500px;top:-200px;width:3000px;height:1500px;mix-blend-mode:multiply;background:${c}`; return n })
  const kitchen = group(stage, 'kitchen')
  const K = (n, D) => ({ n: img(n, 2400, kitchen), D, x: -240, y: -80 })
  const kWall = K('ki-wall', 1), kShaft = K('ki-shaft', 1), kBack = K('ki-back', 0.97)
  const ticket = { n: el('div', '', kitchen), D: 0.96, x: 800, y: 336, k: 0.71 }
  img('ki-ticket', 560, ticket.n)
  const VALUES = [['Aceite AOVE', 208], ['L-2026-0847', 320], ['15/03/2026', 432], ['Lote detectado', 544]].map(([v, y], i) => { const n = el('div', `m val${i === 3 ? ' ok' : ''}`, ticket.n, v); n.style.left = '54px'; n.style.top = y - 2 + 'px'; n.len = v.length + (i === 3 ? 2 : 0); return n })
  const kCounter = K('ki-counter', 0.92)
  const tin = { n: img('ki-tin', 460, kitchen), D: 0.9, x: 1235, y: 262, k: 0.84 }
  const phone = { n: el('div', '', kitchen), D: 0.8, x: 1560, y: 300, k: 0.8 }
  img('ki-hand', 640, phone.n)
  const view = el('div', 'view', phone.n); view.style.cssText = 'left:116px;top:66px;width:408px;height:640px'
  const vTin = img('ki-tin', 460, view), vLabel = img('ki-label', 320, view)
  const flash = el('div', '', view); flash.style.cssText = 'width:408px;height:640px;background:#fff'
  const br = svgEl(view, 408, 640, ''); br.style.width = '408px'
  img('ki-phone', 640, phone.n); img('ki-fingers', 640, phone.n)

  const PANE = [490, 140], WP = 7.8
  const kitchenCam = flight(pick(
    [[9.9, WP, ...PANE], [11.15, 1, 1010, 540, pull], [13.2, 1.38, 1412, 604, soft], [13.56, 1.4, 1412, 604, linear], [14.2, 1.84, 1062, 556, move], [15.2, 1.88, 1058, 556, linear], [15.84, WP, ...PANE, dive], [16, WP * 1.06, ...PANE, linear]],
    [[9.9, WP, ...PANE], [11.15, 1, 1160, 540, pull], [13.2, 1.2, 1580, 600, soft], [13.56, 1.21, 1580, 600, linear], [14.2, 1.72, 1010, 590, move], [15.2, 1.76, 1008, 590, linear], [15.84, WP, ...PANE, dive], [16, WP * 1.06, ...PANE, linear]]))
  // The room's own dark, with the four panes left out of it, and the last sun: the window's shape crossing the wall
  const shade = { n: el('div', '', kitchen), D: 1, x: -240, y: -80 }
  shade.n.style.cssText = 'width:2400px;height:1240px;mix-blend-mode:multiply;clip-path:path(evenodd,"M0 0H2400V1240H0ZM310 120H583V313H310ZM597 120H870V313H597ZM310 327H583V520H310ZM597 327H870V520H597Z")'
  const lastSun = { n: svgEl(kitchen, 620, 460, '<path d="M0 60L262 34V214L0 240ZM280 32L560 4V186L280 212ZM0 258L262 232V412L0 438ZM280 230L560 204V386L280 410Z" fill="#6B2C0A"/>'), D: 0.97, x: 0, y: 0 }
  lastSun.n.style.mixBlendMode = 'color-dodge'; lastSun.n.style.filter = 'blur(3px)'

  // ══ World 3 · the clinic ═══════════════════════════════════════════════
  const clinic = group(stage, 'clinic')
  const L = (n, D) => ({ n: img(n, 2400, clinic), D, x: -240, y: -80 })
  const dusk = el('div', '', clinic); dusk.style.cssText = 'left:-500px;top:-500px;width:3000px;height:2200px;background:#141C33'
  const cOut = L('cl-outside', 1.24), cWall = L('cl-wall', 1)
  const beam = { n: el('div', '', clinic), D: 1, x: pick(1180, 900), y: pick(-80, 150) }
  beam.n.style.cssText = 'width:1100px;height:1000px;background:radial-gradient(closest-side at 46% 40%,rgba(120,150,214,.46),rgba(110,140,205,.2) 55%,rgba(110,140,205,0))'
  const clock = { n: el('div', '', clinic), D: 1, x: pick(900, 1156), y: pick(120, 24) }
  img('cl-clock', 190, clock.n)
  svgEl(clock.n, 190, 190, `<g transform="translate(90 90)"><path d="M0 8V-40" stroke="#141926" stroke-width="8" stroke-linecap="round" transform="rotate(353.5)"/><path id="mh" d="M0 12V-62" stroke="#141926" stroke-width="5.5" stroke-linecap="round" transform="rotate(282)"/><circle r="6" fill="#141926"/></g>`)
  const SX = pick(1338, 1116) // the agent's bar; what is said starts 34 further in
  const SAY = [
    [say('23:47, a patient writes', '23:47, escribe un paciente'), '“Hola, ¿tenéis hueco el sábado para una limpieza?”', '', 118], [say('Aurasia, an AI, answers', 'Aurasia, una IA, contesta'), 'El sábado tengo hueco a las 10:30 y a las 12:00.', 'agent', 320], [say('23:48, booked', '23:48, reservado'), '“10:30, perfecto”', '', 526],
  ].map(([who, text, cls, y]) => ({ n: el('div', `say ${cls}`, clinic, `<div class="m">${who}</div><p>${text}</p>`), D: 1, x: SX, y: pick(y, y * 0.93 + 148) }))
  const cDesk = L('cl-desk', 0.93)
  const cPhone = { n: el('div', '', clinic), D: 0.92, x: pick(1118, 880), y: 352 }
  img('cl-phone', 240, cPhone.n)
  const lit = el('div', '', cPhone.n); lit.style.cssText = 'left:54px;top:12px;width:132px;height:340px;border-radius:18px;background:linear-gradient(#E9EFFB,#C4D3F2);overflow:hidden'
  const BUB = [[10, 64, 92, 46, '#fff'], [30, 122, 92, 62, '#8FA9DE'], [10, 196, 74, 32, '#fff']].map(([x, y, w, h, c]) => { const n = el('div', '', lit); n.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:13px;background:${c}`; return n })
  const bar = el('div', '', lit); bar.style.cssText = 'width:132px;height:44px;background:#5B76B4'
  const face = el('div', '', lit); face.style.cssText = 'left:12px;top:11px;width:22px;height:22px;border-radius:50%;background:#C4D3F2'
  const glow = { n: el('div', '', clinic), D: 0.92, x: pick(638, 400), y: -30 }
  glow.n.style.cssText = 'width:1200px;height:1200px;background:radial-gradient(closest-side,rgba(170,195,245,.42),rgba(140,170,230,.13) 45%,rgba(140,170,230,0));mix-blend-mode:screen'
  // The bar grows past the answer, turns under it and leaves: the farmer's shot has it next
  const booked = { n: line(clinic, 2400, 1240, pick('M1342 480V640C1342 724 1392 769 1476 769H2400', 'M1120 600V752C1120 826 1160 858 1232 858H2400'), 8), D: 1, x: 0, y: 0 }
  const chairs = L('cl-chairs', 0.8)
  const clinicCam = flight([[15.97, pick(5.4, 3.6), pick(640, 560), pick(330, 420)], [17.1, 1, pick(1176, 1312), 540, pull], [21.3, pick(1.2, 1.05), pick(1346, 1316), pick(504, 548), bez(0.35, 0, 0.75, 0.8)]])

  // ══ From the wall into Ares ════════════════════════════════════════════
  // The panel slides in at the size of the others and becomes the frame. The line crosses its edge in one stroke:
  // where Ares has it on that edge, this frame, is where the wall's end goes.
  const GATE = pick(1884, 1480), GATE_AT = 27
  const aresRect = (t) => { const e = seg(t, GATE_AT, 1.0, move); return TALL ? { x: lerp(GATE, 0, e), y: -80, w: 1920, h: 1240, s: 1 } : { x: lerp(GATE, 0, e), y: lerp(150, 0, e), w: lerp(584, 1920, e), h: lerp(670, 1080, e), s: Math.exp(lerp(Math.log(0.62), 0, e)) } }
  const aresCam = flight(pick([[27, 1, 960, 560], [30, 1.03, 956, 578, linear]], [[27, 1.002, 652, 540], [30, 1.03, 646, 546, linear]]))
  // Along the railing and down to the ground; on a phone it comes along the ground
  const HOME = pick('M-160 834C-100 828 -50 828 0 830C120 834 250 836 338 880C430 926 420 1088 540 1120C650 1146 800 1140 940 1130', 'M-160 1160C60 1158 240 1160 400 1146C560 1132 760 1140 940 1130')
  const homePath = document.createElementNS(NS, 'path'); homePath.setAttribute('d', HOME)
  const HOME_LEN = homePath.getTotalLength()
  /** Height and slope of the line at the panel's left edge, and how much of it is still to the left of it. */
  const gate = (t) => {
    const cam = aresCam(Math.max(t, GATE_AT)), r = aresRect(t), q = (l) => { const p = homePath.getPointAtLength(l), [x, y] = project(cam, 1, p.x - 240, p.y - 80); return [x * r.s, r.y + (y + pick(0, 80)) * r.s] }
    let lo = 0, hi = HOME_LEN * 0.6; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (q(m)[0] < 0) lo = m; else hi = m }
    const a = q(lo), b = q(lo + 12); return { y: a[1], m: (b[1] - a[1]) / (b[0] - a[0]), k: lo / HOME_LEN }
  }

  // ══ The three · match cuts, then a wall ════════════════════════════════
  const wall = group(stage, 'wall'), paper = el('div', '', wall); paper.id = 'paper'
  const FX = [1190, 560], CUT = [21.25, 22.1875, 23.125, 24.3]
  const plates = [
    ['farmer', 'RUMI', (p) => { const n = el('div', '', p); img('herd-stand', 720, n).style.transform = 'translate(720px,0) scaleX(-1)'; return { n, x: FX[0] - 172 * 1.12, y: FX[1] - 230 * 1.12, k: 1.12 } }],
    ['cook', 'Trazea', (p) => { const n = el('div', '', p); img('ki-ticket', 560, n); VALUES.slice(0, 3).forEach((v) => n.append(v.cloneNode(true))); const ok = el('div', 'm val', n, 'Lote detectado'); ok.style.left = '122px'; ok.style.top = '542px'; return { n, x: FX[0] - 70 * 0.47, y: FX[1] - 569 * 0.47, k: 0.47 } }],
    ['receptionist', 'Aurasia', (p) => { const n = img('cd-agenda', 420, p); const k = pick(0.72, 0.6); return { n, x: FX[0] - 8 * k, y: FX[1] - 212 * k, k } }],
  ].map(([id, product, thing], i) => {
    const n = el('div', 'plate', wall), inner = el('div', '', n), bg = img(`sh-${id}`, 1920, inner), obj = thing(inner), reach = svgEl(inner, 1920, 1240, ''), who = el('div', '', inner), heads = Array.from({ length: 8 }, (_, k) => img(`pe-${id}-${k}`, 440, who)), f = fix(inner); bg.style.top = '-80px'
    img(`pe-${id}`, 1920, who); for (const h of heads) { h.style.left = '540px'; h.style.top = '40px'; h.style.transformOrigin = '220px 440px' }
    f.style.transform = `translate(${FX[0]}px,${FX[1]}px)`
    const cap = el('div', 'd cap', wall, product)
    return { n, inner, bg, obj, who, heads, reach, f, cap, i }
  })
  const GAP = pick(24, 82), SC = pick(0.62, 0.5), CROP = pick([520, 0], [112, 44])
  const REST = (i) => pick([60 + 608 * i, 150, 584, 670], [508, -52 + 388 * i, 904, 306])
  const at = (i) => [REST(i)[0] + (FX[0] - CROP[0]) * SC, REST(i)[1] + (FX[1] - CROP[1]) * SC]
  const [f0, f1, f2] = [at(0), at(1), at(2)]
  // It hangs from what each of them has at hand. Behind them, in front of their place.
  const hang = ([ax, ay], [bx, by], d) => `C${ax + 40} ${ay + d * 1.05} ${ax + d} ${ay + d} ${(ax + bx) / 2} ${ay + d}C${bx - d} ${by + d} ${bx - 26} ${by + d * 1.1} ${bx} ${by}`
  /** The end of the wall's line: down beside the diary, clear of its hours, then level with the line in Ares. */
  const tail = (t) => {
    const { y, m } = gate(t), [x0, y0] = f2, low = Math.max(y, y0 + 121), end = `${GATE - 90} ${y - m * 90} ${GATE + 16} ${y + m * 16}`
    return TALL ? `C${x0 + 8} ${y0 + 60} ${x0 - 6} ${y - 6} ${x0 + 90} ${y}C${x0 + 200} ${y + 6} ${end}` : `C${x0 - 12} ${y0 + 34} ${x0 - 18} ${low} ${x0 + 34} ${low}C${x0 + 80} ${low} ${end}`
  }
  const RUN = pick([
    `M-30 ${f0[1] + 188}C150 ${f0[1] + 214} ${f0[0] - 26} ${f0[1] + 216} ${f0}`, hang(f0, f1, 194), hang(f1, f2, 194),
    tail(0),
  ], [
    `M440 ${f0[1] + 24}C640 ${f0[1] + 44} ${f0[0] - 40} ${f0[1] + 60} ${f0}`,
    `C${f0[0] + 230} ${f0[1] + 190} ${f1[0] - 210} ${f1[1] - 200} ${f1}`,
    `C${f1[0] + 230} ${f1[1] + 190} ${f2[0] - 210} ${f2[1] - 200} ${f2}`,
    tail(0),
  ])
  const DASH = 'class="track" pathLength="1000" stroke-dasharray="1000 1100"'
  const thread = svgEl(wall, 2600, 1300, `<path ${DASH} d="${RUN.join('')}"/>`); paper.after(thread); thread.p = thread.firstChild
  const whole = thread.p.cloneNode(); whole.removeAttribute('pathLength')
  const ALL = whole.getTotalLength(), marks = [0, 1, 2].map((i) => { const p = whole.cloneNode(); p.setAttribute('d', RUN.slice(0, i + 1).join('')); return p.getTotalLength() })
  // In the plate: its own way in from the left edge, then the wall's path from where the crop will cut it
  plates.forEach((p, i) => {
    const [x, y] = at(i), local = (q) => [FX[0] + (q.x - x) / SC, FX[1] + (q.y - y) / SC], pts = []
    let n = i ? marks[i - 1] : 0
    if (!TALL) while (whole.getPointAtLength(n).x < REST(i)[0]) n++
    for (let l = n; l < ALL; l += 2) pts.push(local(whole.getPointAtLength(l)))
    const [a, b] = pts, k = 230 / Math.hypot(b[0] - a[0], b[1] - a[1])
    const enter = TALL ? '' : `M-60 856C170 856 ${a[0] - (b[0] - a[0]) * k} ${a[1] - (b[1] - a[1]) * k} ${a}`
    p.reach.innerHTML = `<path ${DASH} d="${enter}${pts.map((q, j) => `${j || enter ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('')}"/>`
    if (i === 2) p.before = p.reach.firstChild.getAttribute('d').split('L').slice(0, Math.ceil((marks[2] - n) / 2) + (enter ? 1 : 0)).join('L')
    const path = p.reach.p = p.reach.firstChild, own = path.cloneNode(); own.removeAttribute('pathLength')
    const total = own.getTotalLength(), after = (ALL - marks[i]) / SC
    p.mark = 1 - after / total // where the hand is, along the plate's own path
    p.next = p.mark + (i < 2 ? (marks[i + 1] - marks[i]) / SC / total : 1 - p.mark)
  })
  /** While Ares opens, the end of the line follows it: on the wall, and in the third plate. */
  const follow = (t) => {
    const p = plates[2], [x, y] = at(2), pts = []
    whole.setAttribute('d', RUN.slice(0, 3).join('') + tail(t)); thread.p.setAttribute('d', whole.getAttribute('d'))
    const len = whole.getTotalLength(), local = (q) => `${(FX[0] + (q.x - x) / SC).toFixed(1)} ${(FX[1] + (q.y - y) / SC).toFixed(1)}`
    for (let l = marks[2]; l < len; l += 4) pts.push(local(whole.getPointAtLength(l)))
    p.reach.p.setAttribute('d', p.before + 'L' + pts.join('L'))
  }
  /** How much of the line plate i shows: up to the mark just after the cut, out of the frame by the next one. */
  const reached = (p, t) => {
    const c = CUT[p.i]
    if (t < c + 0.42) return p.mark * seg(t, c, 0.24, bez(0.3, 0, 0.6, 1))
    if (p.i === 2) return lerp(p.mark, 1, seg(t, 26.05, 0.9, bez(0.5, 0, 0.7, 1)))
    return t >= CUT[p.i + 1] ? p.next : lerp(p.mark, p.next, pick(0.6, [0.36, 0.75][p.i]) * seg(t, c + 0.42, 0.5, soft))
  }

  // ══ World 4 · Ares ═════════════════════════════════════════════════════
  const ares = group(stage, 'ares'), aIn = el('div', '', ares)
  const A = (n, D) => ({ n: img(n, 2400, aIn), D, x: -240, y: -80 })
  const aSky = { ...A('ar-sky', 1e6), x: pick(-240, -940) }, aShore = A('ar-shore', 9), aWater = A('ar-water', 4)
  const glints = { n: svgEl(aIn, 2400, 1240, Array.from({ length: 46 }, (_, i) => { const a = Math.sin(i * 127.1) * 43758.5453, u = a - Math.floor(a), b = Math.sin(i * 311.7) * 24634.6345, v = b - Math.floor(b); return `<path data-p="${(u * 6.28).toFixed(2)}" d="M${(300 + u * 1350).toFixed(0)} ${(752 + v * 150).toFixed(0)}h${(26 + v * 66).toFixed(0)}" stroke="#A8B4DC" stroke-width="${(2 + v * 1.8).toFixed(1)}" stroke-linecap="round"/>` }).join('')), D: 4, x: -240, y: -80 }
  const aPier = A('ar-pier', 2.4)
  const boats = [['ar-boat1', 560, 770], ['ar-boat3', 300, 800], ...pick([['ar-boat2', 820, 800]], [])].map(([n, x, y]) => ({ n: img(n, 280, aIn), D: 1.7, x, y }))
  const aVillage = { ...A('ar-village', 1.9), x: pick(-240, -400) }, aGlow = A('ar-lampglow', 1), aProm = { ...A('ar-promenade', 1), x: pick(-240, -330) }, aRail = { ...A('ar-rail', 1), x: pick(-240, -330) }, aLamp = A('ar-lamp', 1)
  const lampOff = { n: svgEl(aIn, 200, 100, '<path d="M0 34h88l-14 16h-60z" fill="#3A4468"/>'), D: 1, x: 256, y: 380 }
  const night = el('div', '', aIn) // under the track: the light goes out, the track does not
  const home = { n: line(aIn, 2400, 1240, HOME, 8), D: 1, x: -240, y: -80 }
  const homeFixAt = [700, 1050]
  const homeFix = { n: fix(aIn), D: 1, x: homeFixAt[0], y: homeFixAt[1] }
  night.style.cssText = 'left:-300px;top:-200px;width:2600px;height:1600px;background:' + pick('radial-gradient(circle at 780px 740px,rgba(10,15,34,.72),rgba(10,15,34,.5) 420px,rgba(10,15,34,0) 1050px)', 'radial-gradient(1050px 560px at 780px 900px,rgba(10,15,34,.72),rgba(10,15,34,.5) 40%,rgba(10,15,34,0))') // and so does the moon, which on phones is over the lamp
  const endAt = el('div', 'm light', aIn, '43.43° N · 8.24° W · Ares'); endAt.id = 'endat'

  // ══ Type in the corner ═════════════════════════════════════════════════
  const tag = (name, sub, from, to, cls = 'light') => ({ n: el('div', `tag ${cls}`, type, `<div class="d">${name}</div><div class="m">${sub}</div>`), from, to })
  const tags = [
    tag('Innogando', say('GPS collars for cattle', 'collares GPS para vacas'), 8.3, 9.98, 'light narrow'),
    tag('Trazea', say('food traceability', 'trazabilidad alimentaria'), 11.0, 13.75, ''), tag('Aurasia', say('being tested with dental clinics', 'en pruebas con clínicas dentales'), 16.5, 21.25),
  ]
  const place = el('div', 'place', type, '<div class="m">43.36° N · 7.47° W\nAbadín, Lugo</div>')
  const count = el('div', '', type, '10+'), countL = el('div', 'm', type, say('engineers build it,\nhardware and software', 'ingenieros hacen\nel hardware y el software'))
  count.id = 'count'; countL.id = 'countl'
  const CORNER = TALL ? [64, 1202] : [96, 896]

  /** Type arrives by rising out of its own baseline, and leaves the same way. */
  const rise = (n, x, y, h, t, from, to, d = 0.55) => {
    const on = t >= from && t < to; show(n, on); if (!on) return
    const a = seg(t, from, d), b = seg(t, to - 0.32, 0.32, leave), dy = (1 - a) * h - b * h * 0.6
    tf(n, x, y + dy); n.style.clipPath = `inset(${Math.max(0, -dy)}px -20px ${Math.max(0, dy)}px -20px)`; op(n, 1 - b)
  }

  // ═══════════════════════════════════════════════════════════════════════
  const FIXES = [4.896, 5, 5.104, 5.208, 5.313, 5.417, 5.521, 5.625]
  const ROWS = [13.56, 13.8, 14.04, 14.28]

  function drawValley(t) {
    const on = t < 16; show(valley, on); if (!on) return
    const cam = valleyCam(t), kc = kitchenCam(t)
    // Through the kitchen window: the same valley, seen from further and further in
    if (t < 9.9) valley.style.transform = ''
    else {
      const u = clamp((kc.w - 1) / (WP - 1)), W = [350, 240], S = project(kc, 1, ...W), m = 0.5 * kc.w ** (Math.log(2) / Math.log(WP))
      const S0 = project(camera(WP, ...PANE), 1, ...W), pt = [lerp(1330 + (S[0] - 350) * 0.1, S0[0], u), lerp(560, S0[1], u)]
      valley.style.transform = `translate(${S[0] - pt[0] * m}px,${S[1] - pt[1] * m}px) scale(${m})`
    }
    const inWindow = t > 11.2
    const blur = 11 * (1 - seg(t, 2.9, 1.7, soft)); back.style.filter = blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : ''
    put(cam, sky); put(cam, noonSky); const noon = seg(t, 10.0, 1.0, soft); op(noonSky.n, noon); show(noonSky.n, noon > 0)
    const up = seg(t, 7.2, 1.5, out); put(cam, sun, TALL ? 1010 : 1290, lerp(620, pick(312, 372), up)); op(sun.n, 1 - noon)
    put(cam, far)
    const nm = seg(t, 7.42, 1.05, out) - seg(t, 9.22, 0.5, bez(0.6, 0, 0.9, 0.6)), named = t > 7.4 && t < 9.72
    show(name.n, named); if (named) put(cam, name, 0, lerp(640, TALL ? 232 : 152, nm))
    put(cam, ridge); put(cam, rotors)
    for (const [i, g] of [...rotors.n.children].entries()) g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) rotate(${(t * 58 + i * 47) % 360})`)
    put(cam, fog, Math.sin(t * 0.23) * 40 + t * 9 - 60); op(fog.n, 1 - noon * 0.8)
    put(cam, mid); put(cam, near); put(cam, ground); put(cam, turf)
    for (const h of herd) {
      const breathe = 1 + Math.sin(t * 2.1 + h.at * 1.9) * 0.0022
      put(cam, h, 0, 0, breathe); ping(h.f, t, FIXES[ORDER.indexOf(h.at)], h.k < 0.2 ? 2.7 : h.k < 0.4 ? 1.5 : 1)
    }
    // She chews, blinks, and moves one ear
    put(cam, hero)
    if (cam.w > 0.99 && !inWindow) {
      const ch = t * 6.6, bite = 0.5 - 0.5 * Math.cos(ch), side = Math.sin(ch) * (0.6 + 0.4 * Math.sin(t * 0.7))
      const nod = Math.sin(t * 1.1) * 0.5 + seg(t, 0.35, 0.7, soft) * 1.6 - seg(t, 2.25, 0.6, soft) * 2.2
      cow.top.style.transformOrigin = '600px 780px'; cow.top.style.transform = `translate(${Math.sin(t * 0.9) * 3}px,${(bite * -3).toFixed(2)}px) rotate(${nod.toFixed(3)}deg)`
      cow.jaw.style.transform = `translate(${(side * 15).toFixed(2)}px,${(bite * 17).toFixed(2)}px)`; cow.muzzle.style.transform = `translate(${(side * 4).toFixed(2)}px,${(bite * -3).toFixed(2)}px)`
      const lid = (t0, a = 0.07, h = 0.05, b = 0.13) => clamp(Math.min((t - t0) / a, 1 - (t - t0 - a - h) / b)); const close = Math.max(0, lid(0.62), lid(2.28), lid(2.62), lid(4.3), lid(6.9))
      show(cow.lids, close > 0.02); cow.lids.style.transformOrigin = '600px 250px'; cow.lids.style.transform = `scaleY(${close.toFixed(3)})`
      const flick = (t0) => (t < t0 ? 0 : Math.exp(-(t - t0) * 5) * Math.sin((t - t0) * 27)); const e1 = flick(1.25) + flick(3.5) * 0.7, e2 = flick(1.62) * 0.4
      cow.ear.style.transformOrigin = '385px 290px'; cow.ear.style.transform = `rotate(${(e1 * 17).toFixed(3)}deg)`
      cow.tag.style.transformOrigin = '385px 290px'; cow.tag.style.transform = `rotate(${(e1 * 17 + (t > 1.3 ? flick(1.31) * 5 : 0)).toFixed(3)}deg)`
      cow.ear2.style.transformOrigin = '600px 290px'; cow.ear2.style.transform = `scaleX(-1) rotate(${(e2 * 9).toFixed(3)}deg)`
    }
    ping(cow.led, t, 2.5, t < 4 ? 1.35 : lerp(1.35, 1.6, seg(t, 4, 1)))
    // Where she is, in his hand: he looks at it, and the line goes on to the rest
    const got = 7.95; put(cam, trail); draw(trail.n, seg(t, 6.5, got - 6.5, soft)); put(cam, onward); draw(onward.n, seg(t, 8.35, 1.6, soft))
    for (const l of [trail, onward]) op(l.n, t > 10.6 ? 1 - seg(t, 10.6, 0.3, linear) : 1)
    // He steps out from behind her, into focus, as he is named
    const step = seg(t, 2.7, 1.45, soft), soften = 7 * (1 - seg(t, 2.9, 1.1, soft))
    put(cam, farmer, (step - 1) * pick(112, 150), -Math.abs(Math.sin(step * Math.PI * 2)) * 5); farmer.n.style.filter = soften > 0.2 ? `blur(${soften.toFixed(2)}px)` : ''; if (step <= 0) show(farmer.n, false)
    show(screen, t >= got); op(screen, seg(t, got, 0.25, soft)); ping(farmer.f, t, got, 1.5)
    const look = seg(t, got - 0.1, 0.5, move); farmer.head.style.transform = `translate(${(look * -5).toFixed(2)}px,${(look * 7).toFixed(2)}px) rotate(${(look * -9 + Math.sin(t * 0.8) * 1.2 * (1 - look)).toFixed(3)}deg)`
  }

  function drawKitchen(t) {
    const on = between(t, 9.9, 16), eve = seg(t, 14.8, 0.6, soft), nox = seg(t, 15.2, 0.55, soft); show(kitchen, on)
    skies.forEach((n, i) => { const k = [eve * (1 - nox), nox][i]; show(n, on && k > 0); op(n, k) }); if (!on) return
    const cam = kitchenCam(t)
    put(cam, kWall); put(cam, kShaft); op(kShaft.n, 1 - eve); put(cam, kBack); put(cam, ticket); put(cam, kCounter); put(cam, tin)
    const arrive = seg(t, 11.15, 1.15, out), go = seg(t, 13.6, 0.58, leave), hold = Math.sin(t * 2.3) * 3, press = clamp(Math.min((t - 13.3) / 0.1, (13.62 - t) / 0.16))
    put(cam, phone, (1 - arrive) * 330 + go * 380 + hold, (1 - arrive) * 900 + go * 900 + Math.cos(t * 1.7) * 3 + press * 5, 1, (1 - arrive) * 9 + go * 10); if (go >= 1 || arrive <= 0) show(phone.n, false)
    // The viewfinder searches, then settles on the label
    const settle = seg(t, 12.0, 1.0, move), wob = 1 - seg(t, 12.7, 0.4, soft), vx = lerp(-90, 0, settle) + Math.sin(t * 5) * 5 * wob, vy = lerp(70, 0, settle) + Math.cos(t * 4.1) * 5 * wob, vs = lerp(0.86, 1.06, settle)
    tf(vTin, 204 + vx - 230 * vs, 322 + vy - 350 * vs, vs * 1.0); tf(vLabel, 204 + vx - 160 * vs, 322 + vy - 250 * vs, vs); show(vLabel, false)
    const lock = seg(t, 12.62, 0.6, move), sn = seg(t, 13.28, 0.12, linear), m = lerp(26, 42, lock) - sn * 5, a = 64, top = lerp(40, 96, lock) - sn * 5
    br.innerHTML = t > 11.7 && t < 13.75 ? `<path class="br" style="opacity:${lerp(0.55, 1, lock)}" d="M${m} ${top + a}V${top}H${m + a}M${408 - m - a} ${top}H${408 - m}V${top + a}M${408 - m} ${640 - top - a}V${640 - top}H${408 - m - a}M${m + a} ${640 - top}H${m}V${640 - top - a}"/>` : ''
    op(flash, t < 13.44 ? 0 : (1 - seg(t, 13.44, 0.34, soft)) * 0.96); show(flash, t >= 13.42 && t < 13.8)
    VALUES.forEach((n, i) => { const k = clamp(Math.ceil(((t - ROWS[i]) / 0.24) * n.len) / n.len); show(n, k > 0); n.style.clipPath = `inset(-6px ${((1 - k) * 100).toFixed(2)}% -6px -6px)` })
    // The day runs out: low sun slides along the tiles and is gone
    const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k)))})`, room = (day, dusk, dark) => mix(day.map((v, i) => lerp(v, dusk[i], eve)), dark, nox), W = [255, 255, 255]
    show(shade.n, eve > 0); put(cam, shade); shade.n.style.background = `linear-gradient(97deg,${room(W, [236, 206, 186], [84, 98, 150])} 14%,${room(W, [206, 186, 186], [48, 58, 104])} 52%,${room(W, [176, 162, 176], [28, 36, 72])})`
    const sun = seg(t, 14.88, 0.88, linear); show(lastSun.n, sun > 0 && sun < 1); put(cam, lastSun, lerp(pick(560, 520), pick(1240, 1140), sun), lerp(470, 330, sun)); op(lastSun.n, Math.min(1, sun * 4, (1 - sun) * 2.6))
  }

  function drawClinic(t) {
    const on = between(t, 16, 21.25); show(clinic, on); if (!on) return
    const cam = clinicCam(t); put(cam, cOut); put(cam, cWall); put(cam, clock); put(cam, cDesk)
    const buzz = between(t, 16.5, 16.76) || between(t, 16.86, 17.12) ? Math.sin(t * 190) * 2.6 : 0; put(cam, cPhone, buzz)
    const wake = seg(t, 16.52, 0.3, soft), on2 = wake * (1 + 0.16 * (between(t, 17.6, 18.1) ? 1 - seg(t, 17.65, 0.4) : 0)); op(lit, wake); show(lit, wake > 0)
    put(cam, glow); op(glow.n, Math.min(1, on2)); show(glow.n, wake > 0); put(cam, beam); op(beam.n, seg(t, 16.7, 0.7, soft)); show(beam.n, t > 16.7)
    SAY.forEach((s, i) => { const t0 = [16.95, 17.65, 19.6][i], a = seg(t, t0, 0.5); show(BUB[i], t >= t0 - 0.08); BUB[i].style.scale = lerp(0.6, 1, seg(t, t0 - 0.08, 0.3)); show(s.n, t >= t0); if (t >= t0) { put(cam, s, 0, (1 - a) * 26); op(s.n, seg(t, t0, 0.22, linear) * (i === 0 ? lerp(1, 0.72, seg(t, 17.65, 0.5)) : 1)); s.n.style.setProperty('--bar', seg(t, t0 + 0.05, 0.5, move)) } })
    put(cam, booked); draw(booked.n, seg(t, 20.05, 1.2, bez(0.5, 0, 0.8, 0.8)))
    put(cam, chairs)
  }

  function drawWall(t) {
    const on = between(t, 21.25, 28.05); show(wall, on); if (!on) return
    const ink = (p, n, width) => { p.style.strokeDashoffset = (1000 * (1 - n)).toFixed(2); p.style.strokeWidth = width.toFixed(3) }
    const e = seg(t, CUT[3], 0.85, move), gx = aresRect(t).x - GATE
    follow(t)
    tf(wall, gx, 0); tf(paper, -600, -200); show(paper, t > CUT[3] - 0.05)
    plates.forEach((p, i) => {
      const live = t >= CUT[i] && (t < CUT[i + 1] || t >= CUT[3]); show(p.n, live); show(p.cap, false); if (!live) return
      const rest = REST(i), age = t - CUT[i], pulling = t >= CUT[3], base = pick(1, 1.075), drift = base * (1 + 0.034 * out(age / 1.5) * (pulling ? 0 : 1))
      // The third plate shrinks off the frame, and the other two hang beside it at the same scale
      const FULL = pick([0, 0, 1920, 1080], [0, -80, 1920, 1240])
      const s = pulling ? Math.exp(lerp(Math.log(base * 1.034), Math.log(SC), e)) : drift, m = s / SC, last = FULL.map((v, j) => lerp(v, REST(2)[j], e))
      // What is in the third plate hasn't got to its place yet: the line outside it and the other two are off by as much
      const lag = !pulling ? [0, 0] : [0, 1].map((j) => lerp(FX[j], at(2)[j], e) - last[j] - (at(2)[j] - REST(2)[j]) * m)
      const r = !pulling ? FULL : i === 2 ? last : pick([last[0] - (2 - i) * (584 + GAP) * m, last[1], 584 * m, last[3]], [last[0], last[1] - (2 - i) * (306 + GAP) * m, last[2], 306 * m])
      const own = [r[0] + (FX[0] - CROP[0]) * s + lag[0], r[1] + (FX[1] - CROP[1]) * s + lag[1]], F2 = [0, 1].map((j) => (!pulling ? FX[j] : i === 2 ? lerp(FX[j], at(2)[j], e) : own[j]))
      p.n.style.width = r[2] + 'px'; p.n.style.height = r[3] + 'px'; tf(p.n, r[0], r[1]); tf(p.inner, F2[0] - r[0] - FX[0] * s, F2[1] - r[1] - FX[1] * s, s)
      ink(p.reach.p, reached(p, t), 8 / s) // eight pixels on screen, near or far
      if (i === 2) { tf(thread, last[0] - REST(2)[0] * m + lag[0], last[1] - REST(2)[1] * m + lag[1], m); ink(thread.p, lerp(marks[2] / ALL, 1, (reached(p, t) - p.mark) / (1 - p.mark)), 8 / m) } // it moves with the plates
      // Each looks up at the thing, and by the time they are side by side is back at work
      const look = seg(t, CUT[i] + 0.1, 0.46, move) - seg(t, 25.3 + i * 0.3, 0.7, move), pose = Math.round(look * 7)
      p.heads.forEach((h, j) => { show(h, j === pose); if (j === pose) h.style.transform = `translate(${(look * 9).toFixed(2)}px,${(look * 5).toFixed(2)}px) rotate(${(look * 5.5).toFixed(3)}deg)` })
      const push = out(age / 0.9); tf(p.who, i === 2 ? 0 : (1 - push) * -26, (1 - push) * 14); tf(p.obj.n, p.obj.x, p.obj.y, p.obj.k)
      ping(p.f, t, CUT[i] + 0.2, 1.25)
      const c0 = [24.72, 24.98, 25.24][i]; if (t >= c0) { rise(p.cap, r[0], r[1] + r[3] + pick(30, 14), 70, t, c0, 99) }
    })
    // Side by side, the line in the gap waits until the edges it joins are nearly in place
    const joined = pick(seg(t, CUT[3] + 0.34, 0.14, linear), 1); show(thread, t >= CUT[3] && joined > 0); op(thread, joined)
  }

  function drawAres(t) {
    const on = t >= GATE_AT; show(ares, on); if (!on) return
    const r = aresRect(t); ares.style.cssText = `position:absolute;left:0;top:0;overflow:hidden;width:${r.w}px;height:${r.h}px;transform:translate(${r.x}px,${r.y}px)`
    tf(aIn, 0, pick(0, 80), r.s)
    const cam = aresCam(t), dark = seg(t, 29.45, 0.09, linear)
    put(cam, aSky); put(cam, aShore); put(cam, aWater); put(cam, glints); put(cam, aPier)
    for (const g of glints.n.children) g.setAttribute('opacity', (0.12 + 0.5 * Math.max(0, Math.sin(t * 1.9 + +g.dataset.p * 3)) ** 2).toFixed(3))
    boats.forEach((b, i) => put(cam, b, Math.sin(t * 0.5 + i) * 3, Math.sin(t * 1.5 + i * 2) * 4, 1, Math.sin(t * 1.2 + i * 1.7) * 0.9))
    put(cam, aVillage); put(cam, aGlow); op(aGlow.n, 1 - dark); put(cam, aProm); put(cam, aRail); put(cam, aLamp); put(cam, lampOff); show(lampOff.n, dark > 0.5)
    op(night, dark); show(night, dark > 0)
    put(cam, home); draw(home.n, lerp(gate(t).k, 1, seg(t, GATE_AT, 1.72, bez(0.35, 0.1, 0.3, 1)))); put(cam, homeFix); ping(homeFix.n, t, 28.7, 1.2)
    rise(endAt, ...pick([722, 1022], [545, 1106]), 60, t, 28, 99)
  }

  function drawType(t) {
    for (const g of tags) rise(g.n, ...CORNER, 184, t, g.from, g.to)
    rise(place, ...(TALL ? [64, 64] : [96, 84]), 110, t, -1, pick(2.55, 1.98))
    const c0 = 4.7 // whole by the word "ten", while the collars light one by one
    rise(count, TALL ? 64 : 96, TALL ? 90 : 96, 290, t, c0, 7.32); rise(countL, TALL ? 520 : 556, TALL ? 256 : 262, 100, t, c0 + 0.1, 7.32)
  }

  function renderAt(t) {
    t = clamp(t, 0, 29.999)
    if (TALL) { const k = 1350 / 1240; tf(stage, VW / 2 - 960 * k, 80 * k, k) }
    drawValley(t); drawKitchen(t); drawClinic(t); drawWall(t); drawAres(t); drawType(t)
  }

  window.addEventListener('hf-seek', (e) => renderAt(e.detail.time))
  window.renderAt = renderAt
  renderAt(+new URLSearchParams(location.search).get('t') || 0)
})()
