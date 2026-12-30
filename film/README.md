# The film

*Álvaro Freire, in thirty seconds.* One day in the places the software runs,
with one yellow line through all of them. Drawn, scored and animated in code,
built with [HyperFrames](https://github.com/heygen-com/hyperframes). It has its
own toolchain and is not a dependency of the site: the site only serves the
encoded files in `public/film/` and reuses the drawings in `art/`.

| File | What it is |
|---|---|
| `STORYLINES.md`, `SPEC.md` | The ideas that were considered, and the shot list of the one that was made |
| `art/*.mjs` | Every drawing, as functions that return SVG (also used by `components/scenes/`) |
| `art/render.mjs` | Drawings → `assets/plates/*.webp` (`node film/art/render.mjs [name prefix]`) |
| `art/lettering.py` | Words drawn in the scenes → outlines, for the site's copies |
| `audio/script.json` | The narration: when, how fast, what the captions say and how it is pronounced |
| `audio/voice.py` | Narration → audio (Kokoro locally, or ElevenLabs) |
| `audio/score.py` | The music and the sounds, written in code over sampled instruments |
| `audio/mix.py` | Voice + score → `assets/mix.wav`, `captions.vtt`, `timing.json` |
| `index.html`, `film.css`, `film.js` | The composition, 1920×1080 |
| `compositions/tall.html` | The phone cut, 1080×1350: same film, other framing |
| `render.sh` | From all of the above to `public/film/` |

## Change something

```bash
film/render.sh          # everything
film/render.sh wide     # one cut, reusing plates and audio
film/render.sh tall
```

It needs Node 22, ffmpeg with x264, SVT-AV1, libopus and libwebp, Chromium
(Playwright) and a Python environment with `kokoro`, `librosa`, `soundfile`
and `numpy`. `HYPERFRAMES=/path/to/hyperframes` uses an installed binary
instead of `npx`. Two folders come from the environment: `SAMPLES` (checkouts of both sample libraries, for the
score) and `KOKORO_DIR` (the Kokoro model files, for the voice).
A cut takes several minutes to render: keep the shell open, HyperFrames cancels
when its parent exits.

If a fact in the film changes (the role, the number of people), change it in
three places: `film.js` / `index.html` (what is written), `audio/script.json`
(what is said) and `lib/film.js` (the transcript on the page).

## The voice

Today it is Kokoro, a local model, and the page says it is synthetic. To use
ElevenLabs, with `ELEVENLABS_API_KEY` in the environment (not needed where a proxy adds the key):

```bash
python film/audio/voice.py --provider elevenlabs --voice <voice id>
python film/audio/score.py && python film/audio/mix.py
film/render.sh wide && film/render.sh tall
cp film/audio/captions.vtt public/film/
```

This path is written but has not been run yet. Each line keeps its start time
from `script.json`; if the new voice is slower, `timing.json` shows which lines
run into the next one. With a clone of Álvaro's own voice, the line on the home
page about the synthetic voice stays true and should stay.

## Credits

Instrument samples: [VCSL](https://github.com/sgossner/VCSL) and VSCO 2 CE by
Versilian Studios (CC0). Voice: [Kokoro-82M](https://github.com/hexgrad/kokoro)
(Apache 2.0). Typefaces: Archivo, Instrument Sans and Spline Sans Mono (OFL).
