"""
Narration. Three providers, same timing file.

  python film/audio/voice.py                          local Kokoro-82M (free, offline)
  python film/audio/voice.py --provider recording --take <file>   someone reading the script (see take.py)
  python film/audio/voice.py --provider elevenlabs --voice <voice_id>

Kokoro needs `pip install kokoro-onnx soundfile scipy pyloudnorm` and the two
model files from github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
in $KOKORO_DIR. ElevenLabs reads ELEVENLABS_API_KEY. A recording needs what
hear.py needs, and nothing leaves this machine.

Writes build/voice/<id>.wav (48 kHz mono, dry), build/voice.wav (treated, placed
on the film's clock), timing.json and captions.vtt.
"""
import argparse, json, os, sys, urllib.request, io
from pathlib import Path
import numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy import signal

HERE = Path(__file__).parent
BUILD = HERE / "build"
SR, TOTAL = 48000, 30.0
LINES = json.loads((HERE / "script.json").read_text())["lines"]


def kokoro():
    from kokoro_onnx import Kokoro
    d = Path(os.environ.get("KOKORO_DIR", HERE / "models"))
    k = Kokoro(str(d / "kokoro-v1.0.onnx"), str(d / "voices-v1.0.bin"))
    # Half Michael, half Puck: the warmth of one, the inflection of the other
    voice = 0.5 * k.get_voice_style("am_michael") + 0.5 * k.get_voice_style("am_puck")
    def say(line):
        out = []
        for part in line["say"].split(" | "): # a held breath
            a, sr = k.create(part, voice=voice, speed=line["speed"], is_phonemes=True, trim=False)
            out += [np.zeros(int(0.3 * sr))] * bool(out) + [tighten(a.astype("float64"), sr)]
        return np.concatenate(out), sr
    return say


def elevenlabs(voice_id):
    key = os.environ.get("ELEVENLABS_API_KEY", "set-by-proxy")
    def say(line):
        i = LINES.index(line)
        body = {
            "text": line["text"], "model_id": "eleven_multilingual_v2",
            "voice_settings": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.25, "speed": line["speed"]},
            "previous_text": " ".join(l["text"] for l in LINES[:i]) or None,
            "next_text": " ".join(l["text"] for l in LINES[i + 1:]) or None,
        }
        req = urllib.request.Request(
            f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=pcm_24000",
            data=json.dumps(body).encode(), headers={"xi-api-key": key, "content-type": "application/json"})
        pcm = np.frombuffer(urllib.request.urlopen(req).read(), dtype="<i2")
        return pcm / 32768.0, 24000
    return say


def recording(path):
    import take
    lines = take.cut(path, LINES)
    ends = [l["at"] - 0.08 for l in LINES[1:]] + [TOTAL - 0.6]
    return lambda l: (take.fit(tighten(lines[l["id"]], take.SR), ends[LINES.index(l)] - l["at"]), take.SR)


def tighten(a, sr):
    """Trim silence to 20 ms before the first sound and 60 ms after the last."""
    env = signal.sosfiltfilt(signal.butter(2, 30, "low", fs=sr, output="sos"), np.abs(a))
    on = np.where(env > env.max() * 0.018)[0]
    i, j = max(0, on[0] - int(0.02 * sr)), min(len(a), on[-1] + int(0.06 * sr))
    a = a[i:j].copy()
    n = int(0.008 * sr); a[:n] *= np.linspace(0, 1, n); m = int(0.04 * sr); a[-m:] *= np.linspace(1, 0, m)
    return a


def shelf(a, f0, gain, kind):
    """RBJ shelving / peaking filter."""
    A, w, q = 10 ** (gain / 40), 2 * np.pi * f0 / SR, 0.8
    c, s = np.cos(w), np.sin(w); al = s / (2 * q); r = 2 * np.sqrt(A) * al
    if kind == "peak": b, d = [1 + al * A, -2 * c, 1 - al * A], [1 + al / A, -2 * c, 1 - al / A]
    elif kind == "high": b, d = [A * ((A + 1) + (A - 1) * c + r), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - r)], [(A + 1) - (A - 1) * c + r, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - r]
    else: b, d = [A * ((A + 1) - (A - 1) * c + r), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - r)], [(A + 1) + (A - 1) * c + r, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - r]
    return signal.lfilter(np.array(b) / d[0], np.array(d) / d[0], a)


def compress(a, thr=-24, ratio=2.6, att=0.006, rel=0.12):
    env = np.abs(a); ca, cr = np.exp(-1 / (att * SR)), np.exp(-1 / (rel * SR)); g = 0.0; out = np.empty_like(env)
    for i, x in enumerate(env):
        g = ca * g + (1 - ca) * x if x > g else cr * g + (1 - cr) * x
        out[i] = g
    db = 20 * np.log10(out + 1e-9); red = np.where(db > thr, (thr - db) * (1 - 1 / ratio), 0)
    return a * 10 ** (red / 20)


def treat(a):
    a = signal.sosfilt(signal.butter(2, 75, "high", fs=SR, output="sos"), a)
    a = shelf(a, 170, 1.6, "low"); a = shelf(a, 420, -2.0, "peak"); a = shelf(a, 3400, 2.0, "peak"); a = shelf(a, 9000, 2.5, "high")
    return compress(a)


def stamp(t): return f"{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{t % 60:06.3f}"


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--provider", default="kokoro"); ap.add_argument("--voice"); ap.add_argument("--take")
    o = ap.parse_args()
    say = {"kokoro": kokoro, "recording": lambda: recording(o.take or sys.exit("--take <file> is required")),
           "elevenlabs": lambda: elevenlabs(o.voice or sys.exit("--voice <voice_id> is required"))}[o.provider]()
    (BUILD / "voice").mkdir(parents=True, exist_ok=True)
    meter, out, timing = pyln.Meter(SR), np.zeros(int(TOTAL * SR)), []
    for l in LINES:
        a, sr = say(l)
        a = signal.resample_poly(tighten(a, sr), SR, sr)
        sf.write(BUILD / "voice" / f"{l['id']}.wav", a, SR)
        a = treat(a)
        pad = np.concatenate([a, np.zeros(max(0, SR // 2 - len(a)))])
        a = a * 10 ** ((-19 - meter.integrated_loudness(np.tile(pad, 3))) / 20)
        i = int(l["at"] * SR); out[i:i + len(a)] += a[: len(out) - i]
        timing.append({"id": l["id"], "start": l["at"], "end": round(l["at"] + len(a) / SR, 3), "text": l["text"]})
        print(f"{l['id']:8s} {l['at']:6.2f} → {timing[-1]['end']:6.2f}")
    for a, b in zip(timing, timing[1:]):
        if a["end"] > b["start"] + 0.05: print(f"!! {a['id']} runs {a['end'] - b['start']:.2f} s into {b['id']}: it has to fit in {b['start'] - a['start']:.1f} s")
    sf.write(BUILD / "voice.wav", out, SR)
    (HERE / "timing.json").write_text(json.dumps({"provider": o.provider, "lines": timing}, indent=2, ensure_ascii=False) + "\n")
    vtt = "WEBVTT\n\n" + "\n\n".join(f"{stamp(t['start'])} --> {stamp(min(t['end'] + 0.25, n['start'] if n else TOTAL))}\n{t['text']}" for t, n in zip(timing, timing[1:] + [None]))
    (HERE / "captions.vtt").write_text(vtt + "\n")
