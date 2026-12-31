"""
The score: a small muiñeira in D for harp, strings, frame drum and tambourine,
written to the picture. 96 BPM in 6/8 — beat 0.625 s, bar 1.25 s, 24 bars, 30 s.

Played by a sampler over two CC0 libraries of real instruments by Versilian
Studios: VSCO 2 Community Edition and VCSL (github.com/sgossner). Point
$SAMPLES at a folder with both checkouts, then: python film/audio/score.py

Writes build/music.wav (bus, no ducking) and build/sfx.wav.
"""
import json, os, re
from functools import lru_cache
from pathlib import Path
import numpy as np, soundfile as sf
from scipy import signal

HERE = Path(__file__).parent; BUILD = HERE / "build"; BUILD.mkdir(exist_ok=True)
S = Path(os.environ["SAMPLES"]); SR = 48000; TOTAL = 30.0
BAR, BEAT, E = 1.25, 0.625, 0.625 / 3
rng = np.random.default_rng(7)
N = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}


def midi(name):
    m = re.fullmatch(r"([A-G]#?)(-?\d)", name); return N[m[1]] + 12 * (int(m[2]) + 1)


@lru_cache(None)
def load(path):
    a, sr = sf.read(path, always_2d=True)
    a = a[:, :2] if a.shape[1] > 1 else np.repeat(a, 2, 1)
    if sr != SR: a = signal.resample_poly(a, SR, sr, axis=0)
    env = np.abs(a).max(1); on = np.argmax(env > env.max() * 0.04)
    return a[max(0, on - int(0.004 * SR)):]


def measure(a, guess):
    """Fundamental near `guess` (MIDI), as a float MIDI number. Harmonic sum over the sustain."""
    x = a.mean(1)[int(0.05 * SR):int(0.65 * SR)]
    X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 18)); fr = np.fft.rfftfreq(1 << 18, 1 / SR)
    best = (-1, guess)
    for c in np.arange(-0.6, 0.6, 0.03):
        f = 440 * 2 ** ((guess + c - 69) / 12); s = sum(np.interp(f * h, fr, X) / h ** 0.5 for h in range(1, 6) if f * h < 16000)
        if s > best[0]: best = (s, guess + c)
    return best


class Instrument:
    def __init__(self, folder, pattern, layers, octave=None, skip=()):
        self.map = {}
        for p in sorted((S / folder).glob("*.wav")):
            m = re.search(pattern, p.name)
            if not m or p.name in skip or m["v"] not in layers: continue
            self.map.setdefault(layers.index(m["v"]), {}).setdefault(midi(m["n"]), []).append(str(p))
        # Libraries disagree about which C is middle C: let the recordings say
        if octave is None:
            layer = self.map[0]; votes = []
            for n in list(layer)[:: max(1, len(layer) // 5)]:
                sc = {o: measure(load(layer[n][0]), n + o)[0] * (1.15 if o == 0 else 1) for o in (0, 12)}
                votes.append(max(sc, key=sc.get))
            octave = max(set(votes), key=votes.count)
        self.octave, self.rr = octave, {}

    @lru_cache(None)
    def root(self, path, n): return measure(load(path), n + self.octave)[1]

    def note(self, m, layer):
        layer = min(layer, max(self.map)); notes = self.map[layer]
        n = min(notes, key=lambda k: (abs(k + self.octave - m), k)); takes = notes[n]
        i = self.rr.get((layer, n), 0); self.rr[(layer, n)] = i + 1; path = takes[i % len(takes)]
        ratio = 2 ** ((m - self.root(path, n)) / 12); a = load(path)
        t = np.arange(0, len(a) - 1, ratio); k = t.astype(int); fr = (t - k)[:, None]
        return a[k] * (1 - fr) + a[k + 1] * fr


V = "VSCO-2-CE/Strings/"
harp = Instrument("VCSL/Chordophones/Composite Chordophones/Folk Harp", r"_(?P<n>[A-G]#?\d)_(?P<v>v\d)_", ["v2", "v3"])
cello = Instrument(V + "Cello Section/susvib", r"_(?P<n>[A-G]#?\d)_(?P<v>v\d)_1", ["v1", "v3"], 12)
viola = Instrument(V + "Viola Section/susvib", r"_(?P<n>[A-G]#?\d)_(?P<v>v\d)_", ["v1", "v2"], 12)
violin = Instrument(V + "Violin Section/susVib", r"_(?P<n>[A-G]#?\d)_(?P<v>v\d)", ["v1", "v2"], 12)
vpizz = Instrument(V + "Violin Section/Pizz", r"_(?P<n>[A-G]#?\d)_(?P<v>v\d)_", ["v1", "v2"], 12)
cpizz = Instrument(V + "Cello Section/pizzT", r"_(?P<n>[A-G]#?\d)_(?P<v>v\d)_", ["v1", "v2"], 12)
bass = Instrument(V + "Solo Contrabass/Pizz", r"_(?P<n>[A-G]#?\d)_(?P<v>v\d)_", ["v1", "v3"], 12)
marimba = Instrument("VCSL/Idiophones/Struck Idiophones/Marimba", r"_(?P<n>[A-G]#?\d)_(?P<v>\w+)_", ["soft", "med"])
glock = Instrument("VCSL/Idiophones/Struck Idiophones/Glockenspiel", r"_(?P<v>\w+)_(?P<n>[A-G]#?\d)_", ["soft", "medium"])

I = "VCSL/Idiophones/Struck Idiophones/"; M = "VCSL/Membranophones/Struck Membranophones/"
drum = {k: [str(S / p) for p in v] for k, v in {
    "low": [M + f"Frame Drum/HDrumL_Hit_v2_rr{i}_Sum.wav" for i in (1, 2)], "LOW": [M + f"Frame Drum/HDrumL_Hit_v3_rr{i}_Sum.wav" for i in (1, 2)],
    "tap": [M + f"Frame Drum/HDrumS_HitMuted_v2_rr{i}_Sum.wav" for i in (1, 2)], "TAP": [M + f"Frame Drum/HDrumS_Hit_v2_rr{i}_Sum.wav" for i in (1, 2)],
    "bd": [M + f"Bass Drum 1/BDrumNew_hit_v3_rr{i}_Sum.wav" for i in (1, 2)], "BD": [M + f"Bass Drum 1/BDrumNew_hit_v5_rr{i}_Sum.wav" for i in (1, 2)],
    "tamb": [I + f"Tambourine 1/Tamb1_Hit_v{i}_rr1_Mid.wav" for i in (1, 2)], "shake": [I + f"Tambourine 1/Tamb1_Shake_rr{i}_Mid.wav" for i in (1, 2)],
    "roll": [I + "Tambourine 1/Tamb1_Roll_v2_rr1_Mid.wav"], "bell": [I + "Cowbells/Cowbell2_Muted_v2_rr1_Mid.wav", I + "Cowbells/Cowbell1_Muted_v2_rr1_Mid.wav"],
    "wood": [I + f"Woodblock/wood_click_pp_rr{i}.wav" for i in (1, 2, 3)], "sea": ["VCSL/Membranophones/Other Membranophones/Ocean Drum/OceanDrum_Sus_1_Mid.wav".replace("VCSL", str(S / "VCSL"), 1)],
}.items()}
peak = lru_cache(None)(lambda p: float(np.abs(load(p)).max()))

buses = {}
def put(bus, a, t, gain=1.0, pan=0.0, length=None, rel=0.12, att=0.0):
    b = buses.setdefault(bus, np.zeros((int((TOTAL + 6) * SR), 2)))
    if length is not None:
        n = min(len(a), int((length + rel) * SR)); a = a[:n].copy(); r = min(n, int(rel * SR)); a[-r:] *= (np.cos(np.linspace(0, np.pi, r)) * 0.5 + 0.5)[:, None]
    if att: a = a.copy(); k = min(len(a), int(att * SR)); a[:k] *= (np.sin(np.linspace(0, np.pi / 2, k)) ** 2)[:, None]
    i = max(0, int(t * SR)); n = min(len(a), len(b) - i); th = (pan + 1) * np.pi / 4
    b[i:i + n] += a[:n] * gain * np.array([np.cos(th), np.sin(th)]) * 1.414
def lvl(a, target=0.25): return a * target / (np.abs(a[: SR]).max() + 1e-9)
def play(inst, bus, name, t, g=1.0, layer=0, pan=0.0, length=None, rel=0.25, att=0.0, hum=0.006):
    m = midi(name) if isinstance(name, str) else name
    put(bus, lvl(inst.note(m, layer)), t + rng.uniform(-hum, hum), g * rng.uniform(0.92, 1.06), pan, length, rel, att)
def hit(name, t, g=1.0, pan=0.0, bus="perc", length=None, i=[0]):
    i[0] += 1; p = drum[name][i[0] % len(drum[name])]; put(bus, load(p) * 0.3 / peak(p), t + (0 if g > 0.8 else rng.uniform(-0.004, 0.004)), g, pan, length)
bar = lambda b, e=0: b * BAR + e * E

# ── 0–2.5 s · the stare. Two pizzicato steps and a distant bell. ──────────
for b, e, n, g in [(0, 0, "D2", .9), (0, 3, "A2", .6), (1, 0, "D2", .85), (1, 3, "F#2", .55), (1, 5, "A2", .5)]: play(cpizz, "pizz", n, bar(b, e), g, 0, -.15)
for b, e, n in [(0, 0, "D4"), (0, 3, "A4"), (1, 3, "D5")]: play(harp, "harp", n, bar(b, e), .3, 0, .2)
hit("bell", 0.32, .20, .55, "far"); hit("bell", 0.52, .12, .6, "far"); hit("bell", 1.95, .15, -.6, "far")

# ── Harmony per half bar from bar 2: (bass, arpeggio, pad) ───────────────
D, Cc, G, Fs, Em, A, Bm = (("D2", "D3 A3 D4 F#4 A4 D5", "D3 A3 F#4"), ("C2", "C3 G3 C4 E4 G4 C5", "C3 G3 E4"), ("G2", "G3 B3 D4 G4 B4 D5", "G2 D3 B3"),
    ("F#2", "F#3 A3 D4 F#4 A4 D5", "F#2 A3 D4"), ("E2", "E3 B3 E4 G4 B4 E5", "E3 B3 G4"), ("A2", "A2 E3 A3 C#4 E4 A4", "A2 E3 C#4"), ("B1", "B2 F#3 B3 D4 F#4 B4", "B2 F#3 D4"))
chords = {2: D, 3: D, 4: Cc, 5: G, 6: D, 7: Cc, 8: G, 9: Fs, 10: Em, 11: A, 12: D, 13: Bm, 14: G, 15: Em, 16: A, 17: G, 18: A, 19: Bm, 20: A, 21: D, 22: G, 23: D}

for b, (lo, arp, pad) in chords.items():
    ar, pd = arp.split(), pad.split(); quiet = 13 <= b <= 16; full = 6 <= b <= 7 or 20 <= b <= 21
    if b == 5: lo, ar = "A2", "A2 E3 A3 C#4 E4 A4".split()
    # harp figure: 1 . 3 4 5 6 with the thumb on the beat
    pattern = [0, 2, 3, 1, 4, 3] if not quiet else [0, None, 3, None, 4, None]
    if b < 23:
        for e, k in enumerate(pattern):
            if k is None: continue
            if b == 19 and e >= 3: k = {3: 2, 4: 4, 5: 5}[e]
            play(harp, "harp", ar[k], bar(b, e), (.62 if e in (0, 3) else .42) * (.7 if quiet else 1), 1 if full and e in (0, 3) else 0, (-.35 + .14 * k))
    # bass
    if b >= 4 and not quiet and b < 23:
        play(bass, "low", lo, bar(b), .85, 0, 0, .55); play(bass, "low", midi(lo) + (7 if b % 2 else 0), bar(b, 3), .55, 0, 0, .4)
    if quiet: play(bass, "low", lo, bar(b), .5, 0, 0, 1.0)
    # pads
    if b >= 3:
        g = {3: .10, 4: .16, 5: .24}.get(b, .30 if full else .15); L = BAR + .1 if b < 23 else 1.0
        g = .13 if quiet else g; g = .34 if b in (21, 22) else g
        for inst, n, p in ((cello, pd[0], .25), (cello, pd[1], .3), (viola, pd[2], .1)): play(inst, "pad", n, bar(b), g, 1 if full and b > 19 else 0, p, L, .45, .22 if b in (3, 13, 17) else .10, 0)

# ── The tune: harp and violins, bars 6–7 (the name), then again at the end ──
tune = [(6, 0, "D5", 2), (6, 2, "F#5", 1), (6, 3, "A5", 2), (6, 5, "F#5", 1), (7, 0, "G5", 1), (7, 1, "F#5", 1), (7, 2, "E5", 1), (7, 3, "C5", 2), (7, 5, "E5", 1)]
for b, e, n, d in tune:
    play(harp, "lead", n, bar(b, e), .85, 1, .1); play(violin, "vln", midi(n) - 12, bar(b, e), .34, 1, -.3, d * E - .02, .16, .05, 0)
# kitchen: the answer, passed to pizzicato and marimba, out of the way of the voice
for b, e, n in [(8, 0, "D5"), (8, 2, "B4"), (8, 3, "G4"), (8, 4, "A4"), (8, 5, "B4"), (9, 0, "A4"), (9, 3, "F#4"), (9, 5, "A4"), (10, 0, "B4"), (10, 2, "G4"), (10, 3, "E4"), (10, 5, "G4"), (11, 0, "A4"), (11, 1, "G4"), (11, 2, "E4"), (11, 3, "C#4"), (11, 5, "E4"), (12, 0, "D4")]:
    play(vpizz, "pizz", n, bar(b, e), .55, 0, -.25); play(marimba, "pizz", midi(n) - 12, bar(b, e), .38, 0, .3)
# farmer, cook, receptionist: one step up on each cut
for b, e, ns in [(17, 0, "G3 D4 B4"), (17.75, 0, "A3 E4 C#5"), (18.5, 0, "B3 F#4 D5")]:
    for k, n in enumerate(ns.split()): play(harp, "lead", n, bar(b, e) + k * .012, .7, 1, -.1 + .1 * k); play(vpizz, "pizz", midi(n), bar(b, e), .6, 1, -.3)
# the tune comes back and lands
for b, e, n, d in [(19.5, 0, "D5", 1), (19.5, 1, "E5", 1), (19.5, 2, "F#5", 1), (20, 0, "A5", 2), (20, 2, "G5", 1), (20, 3, "E5", 1), (20, 4, "F#5", 1), (20, 5, "G5", 1), (21, 0, "F#5", 2), (21, 2, "E5", 1), (21, 3, "D5", 3), (22, 0, "B4", 2), (22, 2, "A4", 1), (22, 3, "B4", 2), (22, 5, "C#5", 1)]:
    late = b >= 22
    play(harp, "lead", n, bar(b, e), .75 if not late else .5, 0 if late else 1, .1); play(violin, "vln", midi(n) - (12 if not late else 0), bar(b, e), .30 if not late else .16, 1 if not late else 0, -.3, d * E - .02, .2, .05, 0)
for k, n in enumerate("D2 A2 D3 A3 D4 F#4 A4 D5".split()): play(harp, "lead", n, bar(23) + k * .045, .62 - k * .02, 0, -.4 + .1 * k)
play(harp, "lead", "D6", bar(23, 4), .35, 0, .3)

# ── Percussion: the muiñeira step, 1 . 3 4 . 6 ───────────────────────────
for b in range(4, 23):
    if 12.5 <= b <= 16 or b in (17, 18, 22): continue
    k = {4: .35, 5: .55}.get(b, .8 if b in (6, 7, 20, 21) else .5)
    for e, n, g in [(0, "low", 1), (2, "tap", .45), (3, "low", .7), (5, "tap", .5), (4, "tap", .25)]: hit(n, bar(b, e), g * k, .12 if n == "tap" else -.05)
    if b >= 5:
        for e, g in enumerate([.5, .16, .28, .42, .18, .34]): hit("tamb" if e in (0, 3) else "shake", bar(b, e), g * k * .62, .38, length=.3)
hit("BD", bar(6), .95); hit("LOW", bar(6), .7); hit("bd", bar(8), .5); hit("BD", bar(19.5), .6); hit("BD", bar(21), .75)
for b in (17, 17.75, 18.5): hit("BD", bar(b), .7); hit("TAP", bar(b), .6); hit("tamb", bar(b), .3, .3)
hit("roll", bar(5, 1), .16, .3, length=.8)
for b in (13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5): hit("wood", bar(b), .16, .5, "far")      # the clinic's clock

# ── Effects on picture ───────────────────────────────────────────────────
T = json.loads((HERE / "cues.json").read_text())
def tone(ns, t, g=.4, pan=0.0, inst=glock, layer=0):
    for k, n in enumerate(ns.split()): play(inst, "fix", n, t + k * .07, g, layer, pan, hum=0)
def noise(sec, lo, hi, seed=0):
    x = np.random.default_rng(seed).standard_normal((int(sec * SR), 2)); return signal.sosfilt(signal.butter(2, [lo, hi], "band", fs=SR, output="sos"), x, axis=0)
def whoosh(t, sec, g, lo=300, hi=2600, pan=(-.6, .6), seed=1):
    n = int(sec * SR); x = noise(sec, lo, hi, seed); u = np.linspace(0, 1, n); env = np.where(u < .55, (u / .55) ** 2.2, ((1 - u) / .45) ** 1.6)
    y = signal.sosfilt(signal.butter(1, 900, "low", fs=SR, output="sos"), x, axis=0); x = x * u[:, None] * .5 + y * (1 - u)[:, None]
    p = (np.interp(u, [0, 1], pan) + 1) * np.pi / 4; x = x * env[:, None] * np.stack([np.cos(p), np.sin(p)], 1); put("fx", x / np.abs(x).max(), t, g)

tone("A5 D6", T["collar"], .75)
tone("A5 D6", T["phone"], .5, .1)
for i, t in enumerate(T["fixes"]): tone(["D5", "E5", "F#5", "A5", "B5", "D6", "E6", "F#6"][i], t, .30, -.6 + 1.2 * i / 8)
whoosh(T["pullback"], 1.5, .10, 180, 1400, (0, 0), 2); whoosh(T["to_kitchen"], .8, .26, seed=3); whoosh(T["nightfall"], 1.1, .13, 160, 1200, seed=4); whoosh(T["to_ares"], .9, .16, 200, 1500, seed=5); whoosh(T["line_out"], .95, .07, 500, 3200, (.1, .8), 6)
# shutter: two short clicks
for dt, g in ((0, .5), (.055, .35)): x = noise(.018, 1500, 9000, 6) * np.exp(-np.arange(int(.018 * SR)) / (.004 * SR))[:, None]; put("fx", x / np.abs(x).max(), T["shutter"] + dt, g * .5)
# the ticket prints: a rattle per row, and a fix on the last
for i, t in enumerate(T["rows"]):
    for k in range(7 if i < 3 else 5): x = noise(.012, 1800, 7000, 20 + i * 9 + k) * np.exp(-np.arange(int(.012 * SR)) / (.003 * SR))[:, None]; put("fx", x / np.abs(x).max(), t + k * .034, .10, -.35)
tone("A5 D6", T["rows"][-1] + .18, .5, -.2)
# the phone, twice, on a wooden desk
for t0 in T["buzz"]:
    n = int(.26 * SR); t = np.arange(n) / SR; x = np.tanh(3 * np.sin(2 * np.pi * 158 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 29 * t)) * np.minimum(1, np.minimum(t / .015, (.26 - t) / .03))
    x = signal.sosfilt(signal.butter(2, [110, 1500], "band", fs=SR, output="sos"), x); put("fx", np.repeat(x[:, None], 2, 1), t0, .08, .35)
tone("F#5", T["ask"], .32, .3); tone("A5 D6", T["answer"], .5, .2); tone("F#5", T["reply"], .28, .3)
for i, t in enumerate(T["people"]): tone(["B5", "C#6", "D6"][i], t + .2, .5, .15)
tone("A5 D6 F#6", T["home"], .5, .1)
# the sea at Ares, and a light switch
sea = load(drum["sea"][0]); sea = signal.sosfilt(signal.butter(2, 2600, "low", fs=SR, output="sos"), sea[: int(4.6 * SR)], axis=0); u = np.linspace(0, 1, len(sea))
put("fx", sea / np.abs(sea).max() * (np.minimum(1, u / .22) * np.minimum(1, (1 - u) / .2))[:, None], T["to_ares"], .13)
x = noise(.02, 900, 5000, 60) * np.exp(-np.arange(int(.02 * SR)) / (.0035 * SR))[:, None]; put("fx", x / np.abs(x).max(), T["lights_out"], .16, .4)
# morning air under the first ten seconds
air = noise(11, 200, 900, 9); u = np.linspace(0, 11, len(air)); air *= (np.minimum(1, u / .5 + .5) * np.clip((10.6 - u) / 1.5, 0, 1) * (.75 + .25 * np.sin(u * 1.7)))[:, None]; put("fx", air / np.abs(air).max(), 0, .035)


# ── Room and mix ─────────────────────────────────────────────────────────
def hall(sec, bright, seed):
    r = np.random.default_rng(seed); n = int(sec * SR); t = np.arange(n) / SR; x = r.standard_normal((n, 2)) * np.exp(-6.9 * t / sec)[:, None]
    x = signal.sosfilt(signal.butter(1, bright, "low", fs=SR, output="sos"), x, axis=0); x[: int(.012 * SR)] = 0
    for d, g in ((.013, .5), (.021, .42), (.031, .34), (.044, .25)): x[int(d * SR)] += r.choice([-1, 1], 2) * g * 14
    x = signal.sosfilt(signal.butter(2, 180, "high", fs=SR, output="sos"), x, axis=0); return x / np.sqrt((x ** 2).sum(0)).mean()
ir = hall(1.9, 4200, 3)
GAIN = dict(harp=(.62, .30), lead=(.60, .34), pizz=(.62, .24), vln=(1.0, .36), pad=(1.0, .34), low=(.80, .10), perc=(.72, .16), far=(.6, .9), fix=(.42, .45), fx=(1.0, .10))
def mix(names):
    out = np.zeros((int((TOTAL + 6) * SR), 2))
    for n in names:
        dry, wet = GAIN[n]; b = buses[n] * dry
        if n in ("harp", "lead", "pad", "vln"): b = signal.sosfilt(signal.butter(2, 90, "high", fs=SR, output="sos"), b, axis=0)
        out += b + np.stack([signal.fftconvolve(b[:, c], ir[:, c])[: len(b)] for c in (0, 1)], 1) * wet
    return out[: int(TOTAL * SR)]
music, fx = mix(["harp", "lead", "pizz", "vln", "pad", "low", "perc", "far"]), mix(["fix", "fx"])
sf.write(BUILD / "music.wav", music, SR, subtype="FLOAT"); sf.write(BUILD / "sfx.wav", fx, SR, subtype="FLOAT")
print("music peak", np.abs(music).max().round(3), "sfx peak", np.abs(fx).max().round(3), "octaves", {k: v.octave for k, v in dict(harp=harp, marimba=marimba, glock=glock, cello=cello, bass=bass).items()})
