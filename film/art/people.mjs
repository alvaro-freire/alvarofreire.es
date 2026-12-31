/**
 * The three people who use it, from behind: the farmer, the cook and the
 * receptionist. Frame 1920 × 1080, figures centred on x = 760 so the 640 px
 * triptych crop keeps them whole. The farmer is also out in the field, small.
 *
 * Each is a function of (k, part). `k` is how far they have turned to look at
 * what is on their right, 0 to 1: the outline of a head stays, and what is on
 * the back of it goes round. `part` is 'head' or 'body' for the film, which
 * moves one on the other; without it, the whole figure.
 */
import { shape, lin, rad, f } from './lib.mjs'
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

/**
 * The farmer out in the field, small, with what he uses in his left hand.
 * Local 420 × 760, feet at y = 748, the phone's screen at FIELD_PHONE.
 */
export const FIELD_PHONE = [44, 330]
export const farmerOut = (part) => {
  const J = { a: '#4F6E86', d: '#2C4356', l: '#86A3B4' }, P = { a: '#55564A', d: '#2A2C24', l: '#85866F' }, B = { a: '#2F5A43', d: '#1B3A2A', l: '#7BA187' }
  const skull = `<g transform="translate(-79 5) scale(.38)">${farmer(0, 'head')}</g>`
  const boot = `${shape('M150 640C150 676 146 706 132 726C126 736 126 748 134 748H194Q202 748 202 740C200 706 204 672 206 640Z', B.a, [lin(B.d, 128, 700, 182, 690, 0.95)])}<path d="M126 742H201" stroke="${B.d}" stroke-width="8"/><path d="M150 646H206" stroke="${B.l}" stroke-width="5" opacity=".7"/>`
  const [px, py] = FIELD_PHONE
  const body = `
  <ellipse cx="214" cy="748" rx="118" ry="11" fill="#1D3327" opacity=".45"/>
  <path d="M352 420L372 746" stroke="#8D683A" stroke-width="11" stroke-linecap="round"/><path d="M356 424L374 742" stroke="#C99F69" stroke-width="3.500" stroke-linecap="round" opacity=".8"/>
  ${boot}<g transform="translate(420 0) scale(-1 1)">${boot}</g>
  ${shape('M136 440C132 520 138 590 144 652Q176 664 208 652C210 600 211 560 212 520C214 560 214 600 216 652Q248 664 278 652C286 590 292 520 286 440Z', P.a, [lin(P.d, 140, 600, 232, 580, 0.95), lin(P.d, 0, 450, 0, 520, 0.9), rad(P.l, 280, 560, 22, 110, 0.9)])}
  <path d="M212 500V646M150 622q24 10 52 2M222 624q28 8 50 -2" stroke="${P.d}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
  <g class="phone"><rect x="${px - 24}" y="${py - 42}" width="48" height="84" rx="9" fill="#16191B" transform="rotate(-12 ${px} ${py})"/></g>
  ${shape('M66 352C56 344 44 350 40 360C34 372 42 386 56 388C66 392 80 386 84 376Z', S.skin, [lin(S.skinD, 60, 396, 64, 362, 0.9)])}
  ${shape('M322 420C318 436 326 452 342 454C358 456 368 444 366 428L356 408Z', S.skin, [lin(S.skinD, 330, 460, 348, 428, 0.9)])}
  ${shape('M112 218C92 240 76 300 74 348C72 364 66 372 62 380L92 402C116 390 128 372 134 348L148 290Z', J.a, [lin(J.d, 78, 372, 132, 320, 0.95)])}
  ${shape('M308 218C330 244 346 300 352 350C358 378 364 400 368 418L324 430C312 396 300 366 292 330L276 290Z', J.a, [rad(J.l, 344, 300, 18, 90, 0.9), lin(J.d, 300, 420, 330, 330, 0.9)])}
  ${shape('M184 196C156 206 122 208 108 226C100 248 118 300 126 340C126 392 124 440 120 474Q210 494 300 474C296 440 294 392 294 340C302 300 320 248 312 226C298 208 264 206 236 196C224 210 196 210 184 196Z', J.a, [lin(J.d, 116, 420, 236, 380, 0.95), lin(J.d, 0, 208, 0, 236, 0.6), rad(J.l, 292, 236, 34, 40, 0.95), rad(J.l, 292, 400, 14, 90, 0.7)])}
  ${shape('M180 196C196 214 224 214 240 196L250 210C230 232 190 232 170 210Z', J.a, [lin(J.d, 170, 226, 236, 200, 0.9)])}
  <path d="M210 232V478M134 262C172 282 248 282 286 262" stroke="${J.d}" stroke-width="3.5" fill="none" opacity=".75"/>`
  return part === 'head' ? skull : part === 'body' ? body : skull + body
}
