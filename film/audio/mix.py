"""Voice over music: ducking, a dip for the consonants, loudness. `mix.py en|es` writes film/assets/mix.<lang>.wav."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy import signal
B = Path(__file__).parent / "build"; SR = 48000; LANG = sys.argv[1]
v, _ = sf.read(B / f"voice.{LANG}.wav"); m, _ = sf.read(B / "music.wav"); x, _ = sf.read(B / "sfx.wav")
n = len(v); m, x = m[:n], x[:n]; meter = pyln.Meter(SR)
db = lambda g: 10 ** (g / 20)
m = m * db(-20.5 - meter.integrated_loudness(m)); x = x * db(-27 - meter.integrated_loudness(x))
# Sidechain: looks 120 ms ahead, so a line's first word is never under the music; lets go over 350 ms
env = np.abs(v); w = int(.03 * SR); env = np.sqrt(np.convolve(env ** 2, np.ones(w) / w, "same")); key = (env > .012).astype(float); key = np.roll(key, -int(.12 * SR))
up, dn = np.exp(-1 / (.05 * SR)), np.exp(-1 / (.35 * SR)); g = np.zeros(n); s = 0.
for i in range(n): c = up if key[i] > s else dn; s = c * s + (1 - c) * key[i]; g[i] = s
sos = signal.butter(1, [900, 4200], "band", fs=SR, output="sos"); mid = signal.sosfiltfilt(sos, m, axis=0)
m = (m - mid * (g * .45)[:, None]) * (10 ** (-7 * g / 20))[:, None]; x = x * (10 ** (-2.0 * g / 20))[:, None]
# Where nobody speaks for half a second, the music comes forward: before the name, before the answer, at the end
said = json.loads((B.parent / "timing.json").read_text())[LANG]; lift = np.zeros(n)
for a, b in zip([l["end"] for l in said], [l["start"] for l in said[1:]] + [29.4]):
    if b - a < .5: continue
    i, j = int((a + .02) * SR), int((b - .1) * SR); r = int(.14 * SR); lift[i:j] = np.minimum(1, np.minimum(np.arange(j - i), np.arange(j - i)[::-1]) / r)
m = m * db(3.5 * lift)[:, None]
# A quiet line gets the music out of its way: at least 13 dB between them, from line to line
for l in said:
    i, j = int(l["start"] * SR), int(l["end"] * SR); r = int(.2 * SR); gap = 20 * np.log10(np.sqrt((v[i:j] ** 2).mean()) / np.sqrt(((m + x)[i:j] ** 2).mean()))
    if gap > 13: continue
    a, b = max(0, i - r), min(n, j + r); k = np.minimum(1, np.minimum(np.arange(b - a), np.arange(b - a)[::-1]) / r); m[a:b] *= db(-min(7, 13 - gap) * k)[:, None]
# a breath of room on the voice so it sits in the picture
r = np.random.default_rng(2); t = np.arange(int(.35 * SR)) / SR; ir = r.standard_normal((len(t), 2)) * np.exp(-6.9 * t / .35)[:, None]; ir = signal.sosfilt(signal.butter(1, 3500, "low", fs=SR, output="sos"), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0)).mean()
vs = np.repeat(v[:, None], 2, 1); vs = vs + np.stack([signal.fftconvolve(v, ir[:, c])[:n] for c in (0, 1)], 1) * .055
out = vs * db(1.2) + m + x
f = int(.7 * SR); out[-f:] *= (np.cos(np.linspace(0, np.pi, f)) * .5 + .5)[:, None]
out *= db(-15.0 - meter.integrated_loudness(out))
# look-ahead limiter at -1.2 dBFS (4x oversampled detection)
os4 = np.abs(signal.resample_poly(out, 4, 1, axis=0)).max(1)[: n * 4].reshape(-1, 4).max(1); need = np.minimum(1, db(-1.2) / np.maximum(os4, 1e-9)); L = int(.004 * SR)
need = np.minimum.reduce([np.roll(need, k) for k in range(-L, L + 1, 8)]); rel = np.exp(-1 / (.08 * SR)); s = 1.; gr = np.empty(n)
for i in range(n): s = need[i] if need[i] < s else rel * s + (1 - rel) * need[i]; gr[i] = s
gr = np.convolve(gr, np.hanning(L) / np.hanning(L).sum(), "same"); out *= gr[:, None]
sf.write(B.parent.parent / f"assets/mix.{LANG}.wav", out, SR, subtype="PCM_16")
tp = 20 * np.log10(np.abs(signal.resample_poly(out, 4, 1, axis=0)).max())
print(f"LUFS {meter.integrated_loudness(out):.1f}  true peak {tp:.1f} dB  max GR {20*np.log10(gr.min()):.1f} dB")
vv = meter.integrated_loudness(vs * db(1.2)); sp = key > 0
print(f"voice {vv:.1f} LUFS; bed under speech {20*np.log10(np.sqrt(((m+x)[sp]**2).mean())/np.sqrt((vs[sp]**2).mean())):.1f} dB vs voice")
