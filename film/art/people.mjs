/**
 * Three people and one more, all from behind: the farmer, the cook, the
 * receptionist, and the one who builds the thing. Frame 1920 × 1080,
 * figures centred on x = 760 so the 640 px triptych crop keeps them whole.
 */
import { shape, lin, rad, f, rng, spline } from './lib.mjs'
const S = { skin: '#D39A74', skinD: '#9C6243', skinL: '#EDBF9B' }
const neck = (skin = S) => shape('M690 330H830V520H690Z', skin.skin, [lin(skin.skinD, 690, 430, 790, 430, 0.9), lin(skin.skinD, 760, 380, 760, 470, 0.7)])
const ears = (y = 340, skin = S) => `${shape(`M632 ${y}c-26 -8 -34 26 -18 52c10 16 24 14 28 4Z`, skin.skin, [lin(skin.skinD, 608, y + 40, 636, y + 20, 0.9)])}${shape(`M888 ${y}c26 -8 34 26 18 52c-10 16 -24 14 -28 4Z`, skin.skin, [lin(skin.skinD, 880, y + 60, 900, y, 0.7)])}`
const skull = (fill, shades) => shape('M632 330C628 210 690 164 760 164C830 164 892 210 888 330C888 400 862 456 820 470H700C658 456 632 400 632 330Z', fill, shades)
const shoulders = (d, fill, shades) => shape(d, fill, shades)
const TORSO = 'M690 470C620 500 500 520 430 570C370 620 350 780 340 1120H1180C1170 780 1150 620 1090 570C1020 520 900 500 830 470C800 500 720 500 690 470Z'

export const farmer = () => {
  const J = { a: '#4F6E86', d: '#2C4356', l: '#86A3B4' }
  return `${neck()}${ears()}
  ${skull('#B9B4A6', [lin('#7C786B', 640, 440, 800, 300, 0.95)])}
  <path d="M690 452q10 24 8 40M716 462q6 20 4 34M804 462q-4 20 -2 34M830 452q-10 24 -8 40" stroke="#8D887A" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${shape('M592 300C566 236 640 142 772 138C900 136 966 214 936 284C924 312 880 318 760 318C660 318 604 324 592 300Z', '#23272A', [lin('#0D0F11', 590, 320, 740, 200, 0.95), rad('#545D61', 850, 196, 100, 46, 0.95)])}
  <path d="M768 140q2 -20 14 -26" stroke="#23272A" stroke-width="9" stroke-linecap="round" fill="none"/>
  ${shoulders(TORSO, J.a, [lin(J.d, 340, 900, 800, 760, 0.95), rad(J.l, 1010, 590, 170, 90, 0.95), lin(J.d, 760, 470, 760, 560, 0.7)])}
  ${shape('M676 474C720 520 800 520 844 474L872 508C820 566 700 566 648 508Z', J.a, [lin(J.d, 650, 540, 800, 480, 0.9)])}
  <path d="M760 560V1100" stroke="${J.d}" stroke-width="5"/><path d="M470 640C600 690 920 690 1050 640" stroke="${J.d}" stroke-width="6" fill="none" opacity="0.8"/>
  <path d="M452 700C440 830 436 960 436 1100M1068 700C1080 830 1084 960 1084 1100" stroke="${J.d}" stroke-width="7" fill="none" opacity="0.8"/>`
}

export const cook = () => {
  const W = { a: '#F1EFE6', d: '#A9AEA4', l: '#FFFFFF' }, K = { skin: '#B97E58', skinD: '#7C4A2E', skinL: '#DDA880' }
  return `${neck(K)}${ears(344, K)}
  ${skull('#2A211C', [lin('#110C09', 640, 440, 800, 300, 0.9), rad('#57463B', 830, 380, 50, 80, 0.8)])}
  ${shape('M622 322C612 214 668 150 760 148C852 150 908 214 898 322C850 340 670 340 622 322Z', '#2F5A43', [lin('#1B3A2A', 620, 330, 780, 190, 0.95), rad('#7BA187', 840, 210, 70, 50, 0.95)])}
  <path d="M620 316C680 338 840 338 900 316" stroke="#1B3A2A" stroke-width="10" fill="none"/>
  ${shape('M744 330L716 436L752 410L766 334Z', '#2F5A43', [lin('#1B3A2A', 716, 430, 766, 340, 0.9)])}${shape('M772 330L806 424L776 414L758 334Z', '#3D6B52', [lin('#1B3A2A', 800, 430, 766, 340, 0.8)])}
  ${shoulders(TORSO, W.a, [lin(W.d, 340, 900, 820, 740, 0.9), rad(W.l, 1010, 600, 170, 110, 0.9), lin(W.d, 760, 470, 760, 560, 0.7)])}
  ${shape('M680 470C720 512 800 512 840 470L858 500C810 552 710 552 662 500Z', W.a, [lin(W.d, 660, 540, 800, 480, 0.9)])}
  <path d="M600 520C640 700 700 830 760 900C820 830 880 700 920 520" stroke="#3A443C" stroke-width="30" fill="none"/><path d="M350 940C560 910 960 910 1170 940" stroke="#3A443C" stroke-width="34" fill="none"/>
  ${shape('M716 880h88v80h-88z', '#3A443C')}<path d="M740 950C700 1010 690 1060 700 1120M782 950C822 1010 832 1060 822 1120" stroke="#3A443C" stroke-width="28" fill="none"/>`
}

export const receptionist = () => {
  const J = { a: '#3F8C86', d: '#245A57', l: '#83BDB5' }, h = { a: '#6E3C22', d: '#3E1F10', l: '#A9683F' }
  return `${neck()}${ears(352)}
  ${skull(h.a, [lin(h.d, 632, 440, 800, 280, 0.95), rad(h.l, 830, 260, 60, 90, 0.95)])}
  ${shape('M690 180C676 112 716 76 764 76C812 76 850 112 834 180C806 204 718 204 690 180Z', h.a, [lin(h.d, 690, 190, 780, 110, 0.95), rad(h.l, 800, 108, 34, 24, 0.95)])}
  <path d="M700 176C730 194 796 194 826 176" stroke="${J.a}" stroke-width="13" fill="none" stroke-linecap="round"/>
  <path d="M668 250C660 330 676 410 704 456M720 214C704 300 716 400 736 462M800 214C816 300 806 400 786 462M852 250C862 330 846 410 818 456" stroke="${h.d}" stroke-width="5" fill="none" opacity="0.75" stroke-linecap="round"/>
  <circle cx="614" cy="404" r="6" fill="#E9E4D6"/><circle cx="906" cy="404" r="6" fill="#E9E4D6"/>
  ${shoulders(TORSO, J.a, [lin(J.d, 340, 900, 800, 760, 0.95), rad(J.l, 1010, 590, 170, 90, 0.95)])}
  ${shape('M676 474L760 600L844 474C820 500 700 500 676 474Z', S.skin, [lin(S.skinD, 680, 480, 780, 520, 0.8)])}
  <path d="M668 470L760 606L852 470" stroke="${J.d}" stroke-width="14" fill="none" stroke-linejoin="round"/>
  <path d="M452 700C440 830 436 960 436 1100M1068 700C1080 830 1084 960 1084 1100" stroke="${J.d}" stroke-width="7" fill="none" opacity="0.8"/>`
}

/** Leaning on the railing, looking out. Local 420 × 760, feet at y = 750. */
export const me = () => {
  const T = { a: '#E6EAEE', d: '#6F83A2', l: '#FFFFFF' }, P = { a: '#26314A', d: '#141B2C', l: '#46587E' }, H = { a: '#2B1D16', d: '#120B08', l: '#5A4133' }
  const r = rng(5)
  const curls = Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * 6.283, q = i % 2 ? 1 : 0.94; return [210 + Math.cos(a) * 62 * q + r() * 5, 96 + Math.sin(a) * 66 * q + r() * 5] })
  return `
  ${shape('M150 420C146 520 140 640 136 736H196C200 640 206 540 210 470C214 540 222 640 226 736H286C282 640 276 520 270 420Z', P.a, [lin(P.d, 136, 600, 230, 600, 0.95), rad(P.l, 274, 480, 30, 180, 0.8)])}
  <path d="M130 734h70v18h-74q-4 -14 4 -18zM222 734h66q10 4 8 18h-74z" fill="#DDE2E8"/>
  ${shape('M182 150H238V206H182Z', '#B9836A', [lin('#6E4A48', 182, 200, 232, 160, 0.9)])}
  ${shape('M80 300C74 366 60 440 40 512C36 526 40 538 52 542C66 546 76 538 80 524C98 462 124 392 134 330Z', '#B9836A', [lin('#6E4A48', 30, 460, 116, 420, 0.95)])}
  ${shape('M340 300C346 366 360 440 380 512C384 526 380 538 368 542C354 546 344 538 340 524C322 462 296 392 286 330Z', '#C9947A', [lin('#6E4A48', 296, 480, 366, 420, 0.7)])}
  ${shape('M26 520C22 534 24 548 34 550H82C92 548 92 534 84 526C70 516 42 510 26 520Z', '#B9836A', [lin('#6E4A48', 24, 552, 70, 520, 0.9)])}
  ${shape('M394 520C398 534 396 548 386 550H338C328 548 328 534 336 526C350 516 378 510 394 520Z', '#C9947A', [lin('#6E4A48', 340, 554, 380, 520, 0.7)])}
  ${shape('M184 190C150 202 112 206 98 230C86 256 80 300 76 330C92 342 116 346 134 344L142 300L146 446H274L278 300L286 344C304 346 328 342 344 330C340 300 334 256 322 230C308 206 270 202 236 190C224 204 196 204 184 190Z', T.a, [lin(T.d, 80, 380, 250, 300, 0.95), rad(T.l, 292, 236, 60, 60, 0.9)])}
  <path d="M142 300C146 276 144 262 140 250M278 300C274 276 276 262 280 250" stroke="${T.d}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
  ${shape('M158 110c-14 -4 -16 18 -8 30c6 8 14 6 14 0ZM262 110c14 -4 16 18 8 30c-6 8 -14 6 -14 0Z', '#B9836A')}
  ${shape(spline(curls, true, 1), H.a, [lin(H.d, 150, 150, 230, 80, 0.95), rad(H.l, 246, 62, 30, 26, 0.95)])}`
}
