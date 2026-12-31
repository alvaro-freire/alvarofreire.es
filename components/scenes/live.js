/**
 * The live layers: the data marks of each scene, over its art and in the
 * same coordinates. Signal yellow and nothing else, except the light of
 * the phone in the clinic. Motion is CSS (see "Stages" in globals.css);
 * `--i` is the order in which marks acquire.
 */
import { spline } from '@/film/art/lib.mjs'
import { COWS, collarAt } from '@/film/art/fields.mjs'
import { boxes, HERD, HIS_PHONE, collarOf, READ, CLINIC_PHONE, COLLARS, READY } from '@/components/scenes/plates.mjs'

const Fix = ({ x, y, k = 1, i = 0, now }) => (
  <g className="live-fix" style={{ '--i': i }}>
    <circle cx={x} cy={y} r={Math.round(26 * k)} className="live-halo" />
    {now && <circle cx={x} cy={y} r={Math.round(30 * k)} className="live-ring" />}
    <circle cx={x} cy={y} r={Math.round(11 * k)} className="live-dot" />
  </g>
)

// From collar to collar to the phone in the farmer's hand, and on behind him
const waypoints = HERD.slice(3).map(collarOf)
const [first] = waypoints
const last = waypoints[waypoints.length - 1]
const track = [
  [[boxes.pasture[0] - 20, first[1] + 60], first, [260, 1030], waypoints[1], [700, 900], waypoints[2], [1058, 778], [HIS_PHONE[0] - 14, HIS_PHONE[1] - 60], [HIS_PHONE[0] + 3, HIS_PHONE[1] - 16]],
  [[HIS_PHONE[0] + 50, HIS_PHONE[1] + 44], waypoints[3], [1660, 940], last],
].map((points) => spline(points, false, 0.72).replace(/\.\d+/g, ''))

export const pasture = (
  <>
    <clipPath id="past-him"><path d={`M${HIS_PHONE[0] + 86} 0h1600v1300h-1600z`} /></clipPath>
    <path d={track[0]} className="live-track" pathLength="100" />
    <g clipPath="url(#past-him)"><path d={track[1]} className="live-track" pathLength="100" /></g>
    {waypoints.map(([x, y], i) => <Fix key={x} x={Math.round(x)} y={Math.round(y)} i={i} />)}
    <g className="live-fix" style={{ '--i': 5 }}>
      <circle cx={HIS_PHONE[0]} cy={HIS_PHONE[1]} r="34" className="live-ring" />
      <rect x={HIS_PHONE[0] - 6} y={HIS_PHONE[1] - 12} width="12" height="24" rx="2" transform={`rotate(-12 ${HIS_PHONE[0]} ${HIS_PHONE[1]})`} fill="rgb(238 244 234)" />
    </g>
  </>
)

// From above: where each of them has been since the milking, and where she is
const DAYS = [
  [[1890, 420], [1700, 330], [1606, 420], [1560, 640], [1420, 560], [1250, 640], [1120, 520], [1060, 430], [960, 500], [930, 570]],
  [[-60, 520], [60, 470], [180, 420], [300, 480], [330, 600], [470, 680], [560, 740], [480, 760]],
  [[1604, 300], [1540, 420], [1470, 560], [1400, 620], [1370, 560]],
  [[-60, 760], [40, 800], [120, 720], [60, 620], [90, 520], [180, 510]],
  [[1652, 60], [1560, 120], [1470, 60], [1400, 150], [1330, 90], [1290, 116]],
]
export const fields = DAYS.map((day, i) => {
  const [x, y] = collarAt(COWS[i])
  return (
    <g key={x}>
      <path d={spline([...day, [x, y]], false, 0.9).replace(/\.\d+/g, '')} className="live-track thin" pathLength="100" />
      <Fix x={x} y={y} k={0.75} i={i + 2} now={!i} />
    </g>
  )
})

// The scanner closing on the two lines it is reading
const [x0, y0, x1, y1] = READ
const a = 44
export const kitchen = (
  <path
    className="live-read"
    d={`M${x0} ${y0 + a}V${y0}H${x0 + a}M${x1 - a} ${y0}H${x1}V${y0 + a}M${x1} ${y1 - a}V${y1}H${x1 - a}M${x0 + a} ${y1}H${x0}V${y1 - a}`}
    pathLength="100"
  />
)

// A phone lighting up in a dark room. No readable screen: it is a lamp.
const [px, py] = CLINIC_PHONE
export const clinic = (
  <g className="live-screen">
    <defs>
      <radialGradient id="glow">
        <stop offset="0" stopColor="rgb(170 195 245)" stopOpacity="0.5" />
        <stop offset="0.45" stopColor="rgb(140 170 230)" stopOpacity="0.16" />
        <stop offset="1" stopColor="rgb(140 170 230)" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="lit" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="rgb(233 239 251)" />
        <stop offset="1" stopColor="rgb(196 211 242)" />
      </linearGradient>
    </defs>
    <circle cx={px + 120} cy={py + 180} r="620" fill="url(#glow)" />
    <rect x={px + 54} y={py + 12} width="132" height="340" rx="18" fill="url(#lit)" />
    <path d={`M${px + 54} ${py + 56}V${py + 30}a18 18 0 0 1 18 -18h96a18 18 0 0 1 18 18v26z`} fill="rgb(91 118 180)" />
    <rect x={px + 64} y={py + 76} width="92" height="46" rx="13" fill="rgb(255 255 255)" />
    <rect x={px + 84} y={py + 134} width="92" height="62" rx="13" fill="rgb(143 169 222)" />
    <rect x={px + 64} y={py + 208} width="74" height="32" rx="13" fill="rgb(255 255 255)" />
  </g>
)

export const bench = COLLARS.map(([cx, cy, k], i) => <Fix key={cx} x={cx} y={Math.round(cy)} k={k} i={i} />)

export const [service, reception] = READY.map(([x, y]) => <Fix key={x} x={x} y={y} k={1.1} />)

// The track comes in from the day and stops next to him
export const ares = (
  <>
    <path d="M-120 750C0 754 40 756 98 800C190 846 180 1008 300 1040C410 1066 560 1060 700 1050" className="live-track" pathLength="100" />
    <Fix x={700} y={1050} i={4} now />
  </>
)

// From the people beside the path, and from you, up the hill as one line
const door = 'C1470 850 1590 800 1586 750C1584 722 1560 716 1562 684'
export const coast = (
  <>
    <path d={`M1229 1040C1240 980 1280 926 1340 890${door}`} className="live-track" pathLength="100" />
    <path d={`M1360 1100C1366 1030 1330 960 1340 890${door}`} className="live-track" pathLength="100" />
    <path d={`M1517 1040C1490 980 1370 960 1340 890${door}`} className="live-track" pathLength="100" />
    <Fix x={1562} y={672} i={5} now />
  </>
)

// Hung across the three plates of the home page: the collar, the lot, the slot
const reads = [240, 579, 917]
const tall = [557, 1367, 2177]
export const three = (
  <>
    <path d="M-60 306C60 322 226 330 240 201C262 316 356 312 420 310C500 308 566 322 579 201C600 316 690 312 756 310C838 308 904 322 917 201C930 300 984 306 1060 300" className="live-track thin" pathLength="100" />
    {reads.map((cx, i) => <Fix key={cx} x={cx} y={201} k={0.36} i={i * 2} />)}
  </>
)
// The same line on a phone, where the three plates are stacked
export const threeTall = (
  <>
    <path d="M-80 604C260 640 700 660 744 557C800 680 1010 760 744 940C520 1080 540 1220 744 1367C1010 1470 960 1610 744 1750C520 1890 540 2030 744 2177C770 2250 700 2362 860 2374C960 2380 1040 2372 1100 2372" className="live-track" pathLength="100" />
    {tall.map((cy, i) => <Fix key={cy} x={744} y={cy} k={1.3} i={i * 2} />)}
  </>
)
