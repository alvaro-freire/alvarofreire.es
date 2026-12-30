/**
 * The live layers: the data marks of each scene, over its art and in the
 * same coordinates. Signal yellow and nothing else, except the light of
 * the phone in the clinic. Motion is CSS (see "Stages" in globals.css);
 * `--i` is the order in which marks acquire.
 */
import { spline } from '@/film/art/lib.mjs'
import { boxes, HERD, collarOf, READ, CLINIC_PHONE, COLLARS } from '@/components/scenes/plates.mjs'

const Fix = ({ x, y, k = 1, i = 0, now }) => (
  <g className="live-fix" style={{ '--i': i }}>
    <circle cx={x} cy={y} r={Math.round(26 * k)} className="live-halo" />
    {now && <circle cx={x} cy={y} r={Math.round(30 * k)} className="live-ring" />}
    <circle cx={x} cy={y} r={Math.round(11 * k)} className="live-dot" />
  </g>
)

// Five cows, five milestones: the track runs through their collars
const waypoints = HERD.slice(3).map(collarOf)
const [first] = waypoints
const last = waypoints[waypoints.length - 1]
const track = spline([
  [boxes.pasture[0] - 20, first[1] + 60], first, [260, 1030], waypoints[1], [700, 900], waypoints[2], [1130, 930], waypoints[3], [1660, 940], last,
], false, 0.72)

export const pasture = (
  <>
    <path d={track} className="live-track" pathLength="100" />
    {waypoints.map(([x, y], i) => (
      <Fix key={x} x={Math.round(x)} y={Math.round(y)} i={i} now={i === waypoints.length - 1} />
    ))}
  </>
)

// The scanner closing on the label it is reading
const { x, y, w, h } = READ
const [x0, y0, x1, y1, a] = [x - 4, y - 4, x + w + 4, y + h + 4, 56]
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

// The track comes in from the day and stops next to him
export const ares = (
  <>
    <path d="M-120 750C20 756 130 770 250 754C390 736 470 716 560 728C640 740 668 800 676 880C682 950 660 990 690 1044" className="live-track" pathLength="100" />
    <Fix x={690} y={1044} i={4} now />
  </>
)

// Across the three plates of the home page: the collar, the lot, the slot
const reads = [277, 615, 953]
export const three = (
  <>
    <path d="M-60 238C20 262 180 170 277 201C400 240 480 250 615 201C740 156 830 172 953 201C985 208 1020 226 1060 236" className="live-track thin" pathLength="100" />
    {reads.map((cx, i) => <Fix key={cx} x={cx} y={201} k={0.36} i={i * 2} />)}
  </>
)
