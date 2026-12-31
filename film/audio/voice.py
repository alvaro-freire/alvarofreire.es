"""
Narration, in English and in Spanish.

  python film/audio/voice.py                         both, from the readings in takes/
  python film/audio/voice.py en --take <file>        someone reading the script (see take.py)

The voices are ElevenLabs'. Each reads its whole script in one go, the way a
person would, and the reading is cut where the service says each line starts.
When only the end of the script changes, `again` in script.json asks for a
second reading from that line on, given the lines before it for the tone, and
the first one stays as it is.
Readings are kept in takes/: a new one is asked for (and paid for) only when a
line, the voice or its `take` changes in script.json. ELEVENLABS_API_KEY is
needed then, unless a proxy adds the key. A recording needs what hear.py needs,
and nothing leaves this machine.

Writes, per language, build/voice.<lang>.wav (treated, placed on the film's
clock) and captions.<lang>.vtt; and timing.json for both.
"""
import argparse, base64, hashlib, json, os, sys, urllib.error, urllib.request
from pathlib import Path
import numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy import signal

HERE = Path(__file__).parent
BUILD, TAKES = HERE / "build", HERE / "takes"
SR, TOTAL = 48000, 30.0
SCRIPT = json.loads((HERE / "script.json").read_text())


def lines(lang):
    return [{"id": l["id"], "at": l.get(f"at_{lang}", l["at"]), "text": l[lang], "say": l.get(f"say_{lang}", l[lang])} for l in SCRIPT["lines"]]


def reading(lang, said):
    """The whole script in one take, or in two: up to a line, and `again` from there."""
    voice = SCRIPT["voices"][lang]; again = voice.get("again")
    if not again: return part(lang, voice, voice["take"], said, [])
    k = [l["id"] for l in said].index(again["from"])
    return part(lang, voice, voice["take"], said[:k], []) | part(f"{lang}-again", voice, again["take"], said[k:], said[:k])


def part(name, voice, seed, said, before):
    """Some lines read in one go, cut where the service says each of them starts."""
    text, context = ("\n\n".join(l["say"] for l in x) for x in (said, before))
    body = json.dumps({"text": text, **({"previous_text": context} if context else {}), "model_id": "eleven_multilingual_v2", "seed": seed,
                       "voice_settings": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.2, "use_speaker_boost": True, "speed": 1.0}}).encode()
    of, f = hashlib.sha1(voice["id"].encode() + body).hexdigest()[:10], TAKES / name
    if not f.with_suffix(".json").exists() or json.loads(f.with_suffix(".json").read_text())["of"] != of:
        req = urllib.request.Request(
            f"https://api.elevenlabs.io/v1/text-to-speech/{voice['id']}/with-timestamps?output_format=pcm_48000",
            data=body, headers={"xi-api-key": os.environ.get("ELEVENLABS_API_KEY", "set-by-proxy"), "content-type": "application/json"})
        try: r = json.loads(urllib.request.urlopen(req, timeout=180).read())
        except urllib.error.HTTPError as e: sys.exit(f"ElevenLabs: {e.code} {e.read().decode()[:300]}")
        al = r["alignment"]
        if "".join(al["characters"]) != text: sys.exit("The timings are not of this text")
        TAKES.mkdir(exist_ok=True)
        sf.write(f.with_suffix(".flac"), np.frombuffer(base64.b64decode(r["audio_base64"]), "<i2"), SR, subtype="PCM_16")
        at, spans = 0, []
        for l in said:
            spans.append([al["character_start_times_seconds"][at], al["character_end_times_seconds"][at + len(l["say"]) - 1]])
            at += len(l["say"]) + 2
        f.with_suffix(".json").write_text(json.dumps({"of": of, "voice": voice["name"], "spans": spans}) + "\n")
    a, _ = sf.read(f.with_suffix(".flac")); spans = json.loads(f.with_suffix(".json").read_text())["spans"]
    # From halfway into the pause before a line to halfway into the one after
    cuts = [0] + [(p[1] + n[0]) / 2 for p, n in zip(spans, spans[1:])] + [len(a) / SR]
    return {l["id"]: tighten(a[int(i * SR): int(j * SR)], SR) for l, i, j in zip(said, cuts, cuts[1:])}


def recording(path, said, lang):
    import take
    got, ends = take.cut(path, said, lang), [l["at"] - 0.08 for l in said[1:]] + [TOTAL - 0.6]
    return {l["id"]: take.fit(tighten(got[l["id"]], take.SR), e - l["at"]) for l, e in zip(said, ends)}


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
    ap = argparse.ArgumentParser(); ap.add_argument("lang", nargs="*"); ap.add_argument("--take")
    o = ap.parse_args(); langs = o.lang or list(SCRIPT["voices"]); BUILD.mkdir(exist_ok=True)
    kept = HERE / "timing.json"; timing = json.loads(kept.read_text()) if kept.exists() else {}
    for lang in langs:
        said = lines(lang); got = recording(o.take, said, lang) if o.take else reading(lang, said)
        meter, out, times = pyln.Meter(SR), np.zeros(int(TOTAL * SR)), []
        # One gain for the whole reading: a voice drops at the end of a thought, and that stays
        whole = treat(np.concatenate([got[l["id"]] for l in said])); gain = 10 ** ((-19 - meter.integrated_loudness(whole)) / 20)
        for l in said:
            a = treat(got[l["id"]]) * gain
            i = int(l["at"] * SR); out[i:i + len(a)] += a[: len(out) - i]
            times.append({"id": l["id"], "start": l["at"], "end": round(l["at"] + len(a) / SR, 3), "text": l["text"]})
        print(lang, "  ".join(f"{t['id']} {t['start']:.2f}–{t['end']:.2f}" for t in times))
        for a, b in zip(times, times[1:] + [{"id": "the end", "start": TOTAL - 0.5}]):
            if a["end"] > b["start"] - 0.03: print(f"!! {lang} {a['id']} runs {a['end'] - b['start']:+.2f} s into {b['id']}")
        sf.write(BUILD / f"voice.{lang}.wav", out, SR); timing[lang] = times
        vtt = "WEBVTT\n\n" + "\n\n".join(f"{stamp(t['start'])} --> {stamp(min(t['end'] + 0.25, n['start'] - 0.05 if n else TOTAL))}\n{t['text']}" for t, n in zip(times, times[1:] + [None]))
        (HERE / f"captions.{lang}.vtt").write_text(vtt + "\n")
    kept.write_text(json.dumps(timing, indent=2, ensure_ascii=False) + "\n")
