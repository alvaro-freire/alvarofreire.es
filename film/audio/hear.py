"""
Does it come through? A local speech recognizer listens to a finished file,
music and effects included, and writes what it hears next to the script.

  WHISPER_DIR=… python film/audio/hear.py public/film/wide.mp4

Needs `pip install sherpa-onnx scipy` and sherpa-onnx-whisper-small.tar.bz2, unpacked,
from github.com/k2-fsa/sherpa-onnx/releases (asr-models). Exits 1 under 95 %.
"""
import difflib, json, os, re, subprocess, sys, unicodedata
from pathlib import Path
import numpy as np, sherpa_onnx
from scipy import signal

HERE, D, SR = Path(__file__).parent, Path(os.environ.get("WHISPER_DIR") or sys.exit("WHISPER_DIR: the folder of the Whisper model")), 16000
LISTENER = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=str(D / "small-encoder.int8.onnx"), decoder=str(D / "small-decoder.int8.onnx"),
    tokens=str(D / "small-tokens.txt"), language="en", num_threads=4)


def listen(a, sr=SR):
    s = LISTENER.create_stream()
    if sr != SR: a = signal.resample_poly(a, SR, sr)
    s.accept_waveform(SR, np.concatenate([np.zeros(SR // 4), a, np.zeros(SR // 2)]).astype(np.float32))
    LISTENER.decode_stream(s)
    return s.result.text.strip()


def words(t):
    t = unicodedata.normalize("NFD", t.lower().replace("co-founded", "cofounded"))
    return re.sub(r"[^a-z0-9 ]", "", t).split()


def letters(t): return "".join(words(t))


if __name__ == "__main__":
    said = json.loads((HERE / "timing.json").read_text())["lines"]
    for f in sys.argv[1:]:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vn", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
        a, got, total = np.frombuffer(raw, np.float32), 0, 0
        print(f)
        for l in said:
            h = listen(a[max(0, int((l["start"] - 0.15) * SR)): int((l["end"] + 0.2) * SR)])
            x, y = words(l["text"]), words(h)
            n = sum(b.size for b in difflib.SequenceMatcher(None, x, y, autojunk=False).get_matching_blocks())
            got, total = got + n, total + len(x)
            print(f"  {n:2d}/{len(x):<2d} {h}")
        print(f"  {got} of {total} words")
        if got < 0.95 * total: sys.exit(1)
