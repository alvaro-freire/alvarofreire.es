/**
 * Three people and one more, all from behind: the farmer, the cook, the
 * receptionist, and the one who builds the thing. Frame 1920 × 1080,
 * figures centred on x = 760 so the 640 px triptych crop keeps them whole.
 *
 * Each is a function of (k, part). `k` is how far they have turned to look at
 * what is on their right, 0 to 1: the outline of a head stays, and what is on
 * the back of it goes round. `part` is 'head' or 'body' for the film, which
 * moves one on the other; without it, the whole figure.
 */
import { shape, lin, rad, f, rng, spline } from './lib.mjs'
const TURN = 58 // how far the middle of a head's back travels, in units
/** A path on the back of a head of radius r, turned. Same path when k is 0. */
const turned = (d, k, r = 138) => {
  if (!k) return d
  let x = 0, y = 0, x0 = 0, y0 = 0
  const go = (X) => f(X - k * TURN * Math.max(0, 1 - ((X - 760) / r) ** 2))
  return d.replace(/([MLHVCQZmlhvcqz])([^A-Za-z]*)/g, (_, c, args) => {
    const n = (args.match(/-?\d*\.?\d+/g) ?? []).map(Number), rel = c === c.toLowerCase(), C = c.toUpperCase(), size = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, Z: 0 }[C]
    if (!size) { x = x0; y = y0; return 'Z' }
    let s = ''
    for (let i = 0; i < n.length; i += size) {
      const a = n.slice(i, i + size)
      const pts = C === 'H' ? [[a[0] + (rel ? x : 0), y]] : C === 'V' ? [[x, a[0] + (rel ? y : 0)]] : Array.from({ length: size / 2 }, (_, j) => [a[2 * j] + (rel ? x : 0), a[2 * j + 1] + (rel ? y : 0)])
      ;[x, y] = pts.at(-1); if (C === 'M' && !i) [x0, y0] = [x, y]
      s += (C === 'H' || C === 'V' ? 'L' : C) + pts.map((p) => `${go(p[0])} ${f(p[1])}`).join(' ')
    }
    return s
  })
}
const by = (x, s) => (x ? `<g transform="translate(${f(x)})">${s}</g>` : s)
const only = (part, head, body) => (part === 'head' ? head : part === 'body' ? body : `${head}
  ${body}`)
const S = { skin: '#D39A74', skinD: '#9C6243', skinL: '#EDBF9B' }
// Skin first: the back of the head down to the collar, with the nape in shade
const nape = (skin = S, y = 440, k = 0) => `${shape('M640 340C640 414 668 440 684 458C690 486 684 504 676 520H844C836 504 830 486 836 458C852 440 880 414 880 340Z', skin.skin, [lin(skin.skinD, 650, 520, 780, 430, 0.95), lin(skin.skinD, 760, y - 40, 760, y + 26, 0.6)])}<path d="${turned(`M752 ${y + 22}C748 ${y + 36} 748 ${y + 50} 752 ${y + 64}M770 ${y + 22}C774 ${y + 36} 774 ${y + 50} 770 ${y + 64}`, k)}" stroke="${skin.skinD}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`
const ear = [
  (y, skin) => `${shape(`M640 ${y}c-34 -10 -42 26 -26 52c10 16 24 14 30 4Z`, skin.skin, [lin(skin.skinD, 608, y + 46, 640, y + 14, 0.9)])}`,
  (y, skin) => `${shape(`M880 ${y}c34 -10 42 26 26 52c-10 16 -24 14 -30 4Z`, skin.skin, [lin(skin.skinD, 880, y + 60, 900, y, 0.7)])}`,
]
const ears = (y = 340, skin = S) => `${ear[0](y, skin)}${ear[1](y, skin)}${strands(`M622 ${y + 10}c-8 10 -6 24 2 34M898 ${y + 10}c8 10 6 24 -2 34`, skin.skinD, 4)}`
// Turned, the far ear goes behind the head and the near one comes in
const neck = (skin, yn, ye, k) => (k
  ? `${by(k * 17, ear[0](ye, skin) + strands(`M622 ${ye + 10}c-8 10 -6 24 2 34`, skin.skinD, 4))}${nape(skin, yn, k)}${by(k * -9, ear[1](ye, skin) + strands(`M898 ${ye + 10}c8 10 6 24 -2 34`, skin.skinD, 4))}`
  : `${nape(skin, yn)}${ears(ye, skin)}`)
const strands = (d, color, w = 5, o = 0.75) => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`
const shoulders = (d, fill, shades) => shape(d, fill, shades)
const TORSO = 'M690 470C620 500 500 520 430 570C370 620 350 780 340 1120H1180C1170 780 1150 620 1090 570C1020 520 900 500 830 470C800 500 720 500 690 470Z'

export const farmer = (k = 0, part) => {
  const J = { a: '#4F6E86', d: '#2C4356', l: '#86A3B4' }
  return only(part, `${neck(S, 440, 340, k)}
  ${shape(turned('M630 296H890C892 340 886 368 872 386C868 380 866 376 864 370C856 388 846 398 832 406L824 397C818 406 808 411 796 413L786 403C780 411 772 415 758 416L748 405C742 413 732 415 720 412L712 402C706 409 696 410 684 404C670 397 660 386 654 370C652 378 650 382 646 386C634 366 628 340 630 296Z', k), '#C4C0B4', [lin('#7C786B', 640, 430, 800, 310, 0.95)])}
  ${strands(turned('M656 322C656 340 658 354 664 366M676 330C676 352 680 372 688 388M698 320C698 336 699 350 702 362M718 344C718 366 722 382 726 396M742 324C741 342 742 356 743 368M764 346C764 368 764 384 762 400M786 322C786 338 785 352 783 364M806 340C806 362 803 380 798 394M828 324C828 340 826 354 822 366M848 332C848 350 845 366 838 380M868 320C868 334 866 346 862 356', k), '#8A8678', 4, 0.6)}
  ${shape('M592 300C566 236 640 142 772 138C900 136 966 214 936 284C924 312 880 318 760 318C660 318 604 324 592 300Z', '#23272A', [lin('#0D0F11', 590, 320, 740, 200, 0.95), rad('#545D61', 850, 196, 100, 46, 0.95)])}
  <path d="M768 140q2 -20 14 -26" stroke="#23272A" stroke-width="9" stroke-linecap="round" fill="none"/>`, `${shoulders(TORSO, J.a, [lin(J.d, 340, 900, 800, 760, 0.95), rad(J.l, 1010, 590, 170, 90, 0.95), lin(J.d, 760, 470, 760, 560, 0.7)])}
  ${shape('M676 474C720 520 800 520 844 474L872 508C820 566 700 566 648 508Z', J.a, [lin(J.d, 650, 540, 800, 480, 0.9)])}
  <path d="M760 560V1100" stroke="${J.d}" stroke-width="5"/><path d="M470 640C600 690 920 690 1050 640" stroke="${J.d}" stroke-width="6" fill="none" opacity="0.8"/>
  <path d="M452 700C440 830 436 960 436 1100M1068 700C1080 830 1084 960 1084 1100" stroke="${J.d}" stroke-width="7" fill="none" opacity="0.8"/>`)
}

export const cook = (k = 0, part) => {
  const W = { a: '#F1EFE6', d: '#A9AEA4', l: '#FFFFFF' }, K = { skin: '#B97E58', skinD: '#7C4A2E', skinL: '#DDA880' }
  return only(part, `${neck(K, 448, 344, k)}
  ${shape(turned('M628 310H892C894 352 888 380 874 400C870 394 867 389 865 382C857 400 846 411 832 418L823 408C816 418 806 423 794 425L784 414C778 423 770 427 757 428L747 416C741 425 731 427 719 424L711 413C705 421 695 422 683 416C669 408 659 397 653 380C651 389 649 394 645 398C632 378 626 350 628 310Z', k), '#2A211C', [lin('#110C09', 640, 440, 800, 300, 0.9), rad('#6B574A', 850, 372, 40, 40, 0.8)])}
  ${strands(turned('M656 346C657 362 660 374 666 386M680 344C681 366 685 384 692 400M704 352C705 370 708 386 712 398M812 352C811 370 808 386 804 398M834 344C833 364 829 382 822 396M860 342C859 358 856 370 850 382', k), '#0E0A08', 5)}
  ${shape('M622 322C612 214 668 150 760 148C852 150 908 214 898 322C850 340 670 340 622 322Z', '#2F5A43', [lin('#1B3A2A', 620, 330, 780, 190, 0.95), rad('#7BA187', 840, 210, 70, 50, 0.95)])}
  <path d="M620 316C680 338 840 338 900 316" stroke="#1B3A2A" stroke-width="10" fill="none"/>
  ${shape(turned('M744 330L716 436L752 410L766 334Z', k), '#2F5A43', [lin('#1B3A2A', 716, 430, 766, 340, 0.9)])}${shape(turned('M772 330L806 424L776 414L758 334Z', k), '#3D6B52', [lin('#1B3A2A', 800, 430, 766, 340, 0.8)])}`, `${shoulders(TORSO, W.a, [lin(W.d, 340, 900, 820, 740, 0.9), rad(W.l, 1010, 600, 170, 110, 0.9), lin(W.d, 760, 470, 760, 560, 0.7)])}
  ${shape('M680 470C720 512 800 512 840 470L858 500C810 552 710 552 662 500Z', W.a, [lin(W.d, 660, 540, 800, 480, 0.9)])}
  <path d="M600 520C640 700 700 830 760 900C820 830 880 700 920 520" stroke="#3A443C" stroke-width="30" fill="none"/><path d="M350 940C560 910 960 910 1170 940" stroke="#3A443C" stroke-width="34" fill="none"/>
  ${shape('M716 880h88v80h-88z', '#3A443C')}<path d="M740 950C700 1010 690 1060 700 1120M782 950C822 1010 832 1060 822 1120" stroke="#3A443C" stroke-width="28" fill="none"/>`)
}

export const receptionist = (k = 0, part) => {
  const J = { a: '#3F8C86', d: '#245A57', l: '#83BDB5' }, h = { a: '#5E2F1A', d: '#32170B', l: '#A2623C' }
  return only(part, `${neck(S, 452, 348, k)}
  ${strands(turned('M694 420c-8 16 -6 28 2 40M828 420c8 14 6 26 -2 38M706 428c-4 10 -2 18 2 26', k / 2, 90), h.a, 4, 1)}
  ${shape(turned('M630 338C624 214 688 162 760 162C832 162 896 214 890 338C888 376 876 402 856 418C824 440 792 438 760 424C728 438 696 440 664 418C644 402 632 376 630 338Z', k), h.a, [lin(h.d, 632, 440, 800, 280, 0.95), rad(h.l, 834, 256, 56, 90, 0.95)])}
  ${strands(turned('M644 336C652 266 692 208 734 186M676 416C670 340 696 246 744 190M720 428C708 340 728 250 752 192M760 420V196M800 428C812 340 792 250 768 192M844 416C850 340 824 246 776 190M876 336C868 266 828 208 786 186', k), h.d, 5)}
  ${by(k * -0.86 * TURN, `${shape('M690 180C672 108 716 70 764 70C812 70 852 108 834 180C806 204 718 204 690 180Z', h.a, [lin(h.d, 690, 190, 780, 104, 0.95), rad(h.l, 802, 104, 34, 26, 0.95)])}
  ${strands('M706 164C694 116 730 88 766 90C808 92 822 134 796 154C776 168 746 160 748 138C750 122 772 120 778 134', h.d, 5)}
  <path d="M694 180C730 200 796 200 832 180" stroke="${J.a}" stroke-width="17" fill="none" stroke-linecap="round"/>`)}`, `${shoulders(TORSO, J.a, [lin(J.d, 340, 900, 800, 760, 0.95), rad(J.l, 1010, 590, 170, 90, 0.95)])}
  <path d="M672 478C704 520 816 520 848 478" stroke="${J.d}" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M760 512V600" stroke="${J.d}" stroke-width="5" opacity=".8"/><path d="M470 640C600 690 920 690 1050 640" stroke="${J.d}" stroke-width="6" fill="none" opacity=".7"/>
  <path d="M452 700C440 830 436 960 436 1100M1068 700C1080 830 1084 960 1084 1100" stroke="${J.d}" stroke-width="7" fill="none" opacity="0.8"/>`)
}

/** Leaning on the railing, looking out, the lamp on his left. Local 420 × 760, feet at y = 748. */
export const me = (part) => {
  const T = { a: '#DDE2E8', d: '#5F7396', l: '#FFF6E2' }, P = { a: '#2A3552', d: '#121929', l: '#53658C' }, H = { a: '#2B1D16', d: '#120B08', l: '#6B4C38' }
  const K = { a: '#C38C70', d: '#66434A', l: '#EDC09A' }
  const r = rng(5)
  const curls = Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * 6.283, q = i % 2 ? 1 : 0.94; return [210 + Math.cos(a) * 62 * q + r() * 5, 96 + Math.sin(a) * 66 * q + r() * 5] })
  const throat = shape('M182 150H238V206H182Z', K.a, [lin(K.d, 240, 190, 192, 172, 0.95), lin(K.d, 0, 150, 0, 186, 0.7)])
  // Curls as they turn: open rings, each one looking its own way
  const lock = ([x, y, w, a]) => `<path d="M${-w} ${w * 0.3}C${-w} ${-w * 0.9} ${w * 0.9} ${-w} ${w} ${w * 0.1}C${w} ${w * 0.8} ${w * 0.1} ${w * 0.8} 0 ${w * 0.2}" transform="translate(${x} ${y}) rotate(${a})"/>`
  const skull = `${shape('M158 110c-14 -4 -16 18 -8 30c6 8 14 6 14 0Z', K.a, [rad(K.l, 150, 118, 8, 14, 0.9)])}${shape('M262 110c14 -4 16 18 8 30c-6 8 -14 6 -14 0Z', K.a, [lin(K.d, 274, 132, 256, 112, 0.9)])}
  ${shape(spline(curls, true, 1), H.a, [lin(H.d, 272, 150, 190, 84, 0.95), rad(H.l, 176, 62, 34, 34, 0.95)])}
  <g stroke="${H.d}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".8">${[[184, 62, 10, -20], [217, 48, 9, 30], [244, 70, 10, 70], [170, 94, 9, -60], [205, 86, 11, 160], [236, 104, 10, 20], [186, 124, 10, 200], [217, 130, 10, -30], [250, 132, 7, 90]].map(lock).join('')}</g>`
  // His left hand, laid along the top of the rail: four fingers side by side,
  // the little one nearest. The other is the same hand, seen in a mirror.
  const FINGERS = [[50, 524, 15, 530], [48, 531, 6, 538], [50, 538, 9, 545], [56, 545, 21, 551]]
  const hand = (lit) => `<g stroke-linecap="round" fill="none">${FINGERS.map(([x0, y0, x1, y1]) => `<path d="M${x0} ${y0}Q${(x0 + x1) / 2 - 4} ${y0 - 3} ${x1} ${y1}" stroke="${K.d}" stroke-width="14"/><path d="M${x0} ${y0 - 0.8}Q${(x0 + x1) / 2 - 4} ${y0 - 3.8} ${x1 + 0.6} ${y1 - 0.8}" stroke="${lit ? K.a : '#A87663'}" stroke-width="11"/>`).join('')}</g>
  ${shape('M44 506C38 514 36 522 42 530C44 540 46 548 54 553C66 557 80 554 86 546C90 538 86 522 80 508Z', lit ? K.a : '#A87663', [lin(K.d, 0, 560, 0, 532, 0.8), ...(lit ? [rad(K.l, 48, 520, 16, 14, 0.9)] : [])])}`
  // Upper arm, the elbow turned out, forearm down to the wrist
  const ARM = 'M92 300C84 352 62 388 46 420C37 440 34 456 37 474C40 492 43 504 43 518Q62 526 82 516C82 498 85 482 90 464C96 444 122 392 136 330Z'
  const arm = (lit) => `${shape(ARM, lit ? K.a : '#B27E67', lit ? [lin(K.d, 104, 470, 62, 446, 0.9), rad(K.l, 48, 430, 20, 70, 0.95), lin(K.d, 0, 330, 0, 372, 0.8)] : [lin(K.d, 34, 470, 96, 430, 0.95), lin(K.d, 0, 330, 0, 378, 0.9)])}<path d="M50 448q10 8 24 3" stroke="${K.d}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`
  const mirror = (x) => `<g transform="translate(420 0) scale(-1 1)">${x}</g>`
  const shoe = `<g transform="translate(6)">${shape('M128 716C124 726 120 734 119 742Q119 748 126 748H190Q196 748 196 741C196 730 194 722 192 714Z', '#DDE2E8', [lin(T.d, 200, 740, 140, 722, 0.85)])}<path d="M119 743H196" stroke="#8E9BB4" stroke-width="6"/><path d="M147 717v14h22v-14" fill="none" stroke="${T.d}" stroke-width="3.5"/></g>`
  const body = (between) => `
  <ellipse cx="236" cy="748" rx="150" ry="13" fill="#0C1226" opacity=".55"/><ellipse cx="214" cy="748" rx="92" ry="7" fill="#070B18" opacity=".6"/>
  ${shoe}${mirror(shoe)}
  ${shape('M148 420C141 500 139 556 141 606C142 650 140 690 137 722Q164 732 193 724C195 690 198 650 201 616C205 570 208 530 210 486C212 530 215 570 219 616C222 650 225 690 227 724Q256 732 283 722C280 690 278 650 279 606C281 556 279 500 272 420Z', P.a, [lin(P.d, 300, 600, 214, 590, 0.95), lin(P.d, 208, 640, 170, 630, 0.95), rad(P.l, 142, 520, 22, 190, 0.95), rad(P.l, 226, 600, 12, 120, 0.55)])}
  <path d="M210 446V490M160 462L163 502Q176 510 190 502L192 462ZM228 462L230 502Q244 510 257 502L260 462ZM150 612q18 9 40 3M232 614q20 7 38 0M146 710q22 8 42 2M233 711q22 7 42 0" stroke="${P.d}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
  ${between}
  ${hand(true)}${mirror(hand(false))}${arm(true)}${mirror(arm(false))}
  ${shape('M184 190C150 202 112 206 98 230C86 256 78 300 72 334C90 347 116 351 137 348L144 306L145 440Q210 454 275 440L276 306L283 348C304 351 330 347 348 334C342 300 334 256 322 230C308 206 270 202 236 190C224 204 196 204 184 190Z', T.a, [lin(T.d, 350, 360, 196, 296, 0.95), lin(T.d, 0, 456, 0, 392, 0.45), rad(T.l, 118, 232, 70, 56, 0.95)])}
  <path d="M184 190C196 204 224 204 236 190L243 195C228 213 192 213 177 195Z" fill="${T.d}" opacity=".5"/>
  <path d="M144 306C148 280 146 264 141 252M276 306C272 280 274 264 279 252M150 422q22 -6 36 -28M270 416q-22 -8 -36 -30" stroke="${T.d}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/>`
  if (part) return part === 'head' ? throat + skull : body('')
  return `${body(throat)}
  ${skull}`
}
