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
| `audio/voice.py`, `audio/take.py` | Narration → audio (Kokoro locally, a recording, or ElevenLabs) |
| `audio/score.py` | The music and the sounds, written in code over sampled instruments |
| `audio/mix.py` | Voice + score → `assets/mix.wav`, `captions.vtt`, `timing.json` |
| `audio/hear.py` | A local speech recognizer listens to the finished files: does it hear the words that were written? |
| `index.html`, `film.css`, `film.js` | The composition, 1920×1080 |
| `compositions/tall.html` | The upright cut (phones, tablets held upright), 1080×1350: same film, other framing |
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

Before publishing, check that a machine that has never read the script
understands it: `python film/audio/hear.py public/film/wide.mp4
public/film/tall.mp4`. It runs Whisper small locally through `sherpa-onnx`
(model folder in `WHISPER_DIR`), prints what it heard line by line and fails
under 95 % of the words. "Trazea" comes out as "Tracea": the model has never
seen the name.

If a fact in the film changes (the role, the number of people), change it in
three places: `film.js` / `index.html` (what is written), `audio/script.json`
(what is said) and `lib/film.js` (the transcript on the page).

## The voice

Today it is Kokoro, a local model, and the page says it is synthetic.

### Álvaro's own

The best one there is. Read these eleven lines into a phone, in one go, with a
second of silence after each. If one goes wrong, say it again and carry on: the
last good one is used. A quiet room with curtains and the phone a hand away
matter more than the microphone. The time is the most each line can take.

| Line | At most |
|---|---|
| This is one of my users. | 2.0 s |
| She wears a GPS collar. Nine of us write its software. | 4.6 s |
| I’m Álvaro Freire. | 1.4 s |
| I run that team. | 1.5 s |
| I co-founded Trazea: a cook photographs a label, and the record fills itself. | 5.2 s |
| And I’m building Aurasia. It answers a dental clinic’s WhatsApp when nobody can. | 5.3 s |
| A farmer. | 0.8 s |
| A cook. | 0.8 s |
| A receptionist. | 1.1 s |
| They use it on a Tuesday, without thinking about it. | 3.1 s |
| That’s the test. | 1.8 s |

```bash
python film/audio/voice.py --provider recording --take <file>
python film/audio/score.py && python film/audio/mix.py
film/render.sh wide && film/render.sh tall
cp film/audio/captions.vtt public/film/
python film/audio/hear.py public/film/wide.mp4
```

Everything runs on this machine. `take.py` finds each line in the recording,
takes the noise of the room out and speeds a line up by 15 % at most if it
doesn't fit; `voice.py` says which ones still don't. It has been tested with a
stand-in recording (another voice, a noisy room, a false start, a line said
twice), not with a person yet. Then the page can stop saying the voice is
synthetic: `components/Film.js`, the idle line.

### ElevenLabs

To use ElevenLabs, with `ELEVENLABS_API_KEY` in the environment (not needed where a proxy adds the key):

```bash
python film/audio/voice.py --provider elevenlabs --voice <voice id>
python film/audio/score.py && python film/audio/mix.py
film/render.sh wide && film/render.sh tall
cp film/audio/captions.vtt public/film/
```

This path is written but has not been run yet. The key that is connected can't
list voices, so the id has to come from Álvaro. Each line keeps its start time
from `script.json`; if the new voice is slower, `timing.json` shows which lines
run into the next one. With a clone of Álvaro's own voice, the line on the home
page about the synthetic voice stays true and should stay.

## Skills

The way of working comes from skills installed with [skills.sh](https://skills.sh)
(`npx skills add <repo>`), kept out of this repository: `hyperframes`,
`hyperframes-cli`, `hyperframes-registry` and `media-use` (heygen-com/hyperframes)
for the film; `frontend-design` (anthropics/skills), `impeccable`
(pbakaus/impeccable), `web-design-guidelines` (vercel-labs/agent-skills) and
`emil-design-eng`, `choreograph`, `improve-animations` (emilkowalski/skill) for the site.

## Credits

Instrument samples: [VCSL](https://github.com/sgossner/VCSL) and VSCO 2 CE by
Versilian Studios (CC0). Voice: [Kokoro-82M](https://github.com/hexgrad/kokoro)
(Apache 2.0). Recognizer: [Whisper](https://github.com/openai/whisper) small (MIT)
through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0). Typefaces: Archivo, Instrument Sans and Spline Sans Mono (OFL).
