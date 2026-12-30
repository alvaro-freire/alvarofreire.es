"""
A recording of someone reading the script → one clean piece of audio per line.

One file, any format, the lines in order with a pause after each. Stumbles and
second goes can stay in: every stretch between two silences is written down by
the same local recognizer as hear.py, and each line takes the stretch that says
it best, the last one if there are several.
"""
import difflib, subprocess, sys
import numpy as np
from hear import listen, letters

SR = 48000


def decode(path, filters):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-vn", "-af", filters, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype("float64")


def loudness(a, step=0.02):
    n = int(step * SR)
    return 20 * np.log10(np.sqrt((a[: len(a) // n * n].reshape(-1, n) ** 2).mean(1)) + 1e-7)


def stretches(a):
    """Where someone speaks: [start, end] in samples, split at silences of 0.28 s."""
    db = loudness(a)
    room, voice = np.percentile(db, 10), np.percentile(db, 95)
    on = np.where(db > max(room + 9, voice - 34))[0]
    if voice - room < 15 or not len(on): sys.exit("The voice is too close to the noise of the room. Record it nearer to the microphone.")
    cuts = np.split(on, np.where(np.diff(on) > 14)[0] + 1)
    n = int(0.02 * SR)
    return [(max(0, c[0] - 4) * n, min(len(db), c[-1] + 7) * n) for c in cuts if len(c) > 5]


def cut(path, lines, lang):
    room = np.clip(np.percentile(loudness(decode(path, "highpass=f=70")), 10), -78, -22)
    a = decode(path, f"highpass=f=70,afftdn=nr=12:nf={room:.0f}")
    parts = stretches(a)
    heard = [listen(a[i:j], SR, lang) for i, j in parts]
    # Best way of giving each line, in order, a run of one to five stretches
    best = {0: (0.0, [])}
    for l in lines:
        want, following = letters(l["text"]), {}
        for used, (total, path_) in best.items():
            for i in range(used, len(parts)):
                for j in range(i, min(i + 5, len(parts))):
                    s = difflib.SequenceMatcher(None, want, letters(" ".join(heard[i: j + 1])), autojunk=False).ratio()
                    if total + s >= following.get(j + 1, (-1,))[0]: following[j + 1] = (total + s, path_ + [(i, j, s)])
        best = following
        if not best: sys.exit(f"There are fewer pieces of speech in the recording than lines. Stuck at: {l['text']}")
    # The last of equals: a second go is there because the first one was worse
    _, runs = max(best.values(), key=lambda b: (round(b[0], 2), b[1][-1][1]))
    out, lost = {}, []
    for l, (i, j, s) in zip(lines, runs):
        said = " ".join(heard[i: j + 1])
        print(f"{l['id']:8s} {s * 100:3.0f} %  {parts[i][0] / SR:6.2f} s  {said}")
        if s < 0.6: lost.append(l["text"])
        out[l["id"]] = a[parts[i][0]: parts[j][1]]
    if lost: sys.exit("Not in the recording, or not clear enough to find:\n  " + "\n  ".join(lost))
    return out


def fit(a, room):
    """Faster, if it has to be, without changing the pitch. Past 15 % it starts to show."""
    k = min(1.15, len(a) / SR / room)
    if k <= 1: return a
    raw = subprocess.run(["ffmpeg", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={k:.4f}", "-f", "f64le", "-"], input=a.tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float64).copy()
