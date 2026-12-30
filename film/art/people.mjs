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

/** Leaning on the railing, looking out. Local 420 × 760, feet at y = 750. */
export const me = (part) => {
  const T = { a: '#E6EAEE', d: '#6F83A2', l: '#FFFFFF' }, P = { a: '#26314A', d: '#141B2C', l: '#46587E' }, H = { a: '#2B1D16', d: '#120B08', l: '#5A4133' }
  const r = rng(5)
  const curls = Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * 6.283, q = i % 2 ? 1 : 0.94; return [210 + Math.cos(a) * 62 * q + r() * 5, 96 + Math.sin(a) * 66 * q + r() * 5] })
  const throat = `${shape('M182 150H238V206H182Z', '#B9836A', [lin('#6E4A48', 182, 200, 232, 160, 0.9)])}`
  const skull = `${shape('M158 110c-14 -4 -16 18 -8 30c6 8 14 6 14 0ZM262 110c14 -4 16 18 8 30c-6 8 -14 6 -14 0Z', '#B9836A')}
  ${shape(spline(curls, true, 1), H.a, [lin(H.d, 150, 150, 230, 80, 0.95), rad(H.l, 246, 62, 30, 26, 0.95)])}`
  const body = (between) => `
  ${shape('M150 420C146 520 140 640 136 736H196C200 640 206 540 210 470C214 540 222 640 226 736H286C282 640 276 520 270 420Z', P.a, [lin(P.d, 136, 600, 230, 600, 0.95), rad(P.l, 274, 480, 30, 180, 0.8)])}
  <path d="M130 734h70v18h-74q-4 -14 4 -18zM222 734h66q10 4 8 18h-74z" fill="#DDE2E8"/>
  ${between}
  ${shape('M80 300C74 366 60 440 40 512C36 526 40 538 52 542C66 546 76 538 80 524C98 462 124 392 134 330Z', '#B9836A', [lin('#6E4A48', 30, 460, 116, 420, 0.95)])}
  ${shape('M340 300C346 366 360 440 380 512C384 526 380 538 368 542C354 546 344 538 340 524C322 462 296 392 286 330Z', '#C9947A', [lin('#6E4A48', 296, 480, 366, 420, 0.7)])}
  ${shape('M26 520C22 534 24 548 34 550H82C92 548 92 534 84 526C70 516 42 510 26 520Z', '#B9836A', [lin('#6E4A48', 24, 552, 70, 520, 0.9)])}
  ${shape('M394 520C398 534 396 548 386 550H338C328 548 328 534 336 526C350 516 378 510 394 520Z', '#C9947A', [lin('#6E4A48', 340, 554, 380, 520, 0.7)])}
  ${shape('M184 190C150 202 112 206 98 230C86 256 80 300 76 330C92 342 116 346 134 344L142 300L146 446H274L278 300L286 344C304 346 328 342 344 330C340 300 334 256 322 230C308 206 270 202 236 190C224 204 196 204 184 190Z', T.a, [lin(T.d, 80, 380, 250, 300, 0.95), rad(T.l, 292, 236, 60, 60, 0.9)])}
  <path d="M142 300C146 276 144 262 140 250M278 300C274 276 276 262 280 250" stroke="${T.d}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>`
  if (part) return part === 'head' ? throat + skull : body('')
  return `${body(throat)}
  ${skull}`
}
