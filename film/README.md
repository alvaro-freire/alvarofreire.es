# The film

*A farm, a kitchen, a clinic.* Thirty seconds, in English and in Spanish: one day in the places the software runs,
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
| `audio/script.json` | The narration in both languages: when each phrase starts, what the captions say, which voice reads it |
| `audio/voice.py`, `audio/take.py` | Narration → `captions.<lang>.vtt` and `timing.json` (ElevenLabs, or a recording). The readings in use are in `audio/takes/` |
| `audio/score.py` | The music and the sounds, written in code over sampled instruments |
| `audio/mix.py` | Voice + score → `assets/mix.<lang>.wav` |
| `audio/hear.py` | A local speech recognizer listens to the finished files: does it hear the words that were written? |
| `index.html`, `film.css`, `film.js` | The composition, 1920×1080 |
| `compositions/tall.html` | The upright cut (phones, tablets held upright), 1080×1350: same film, other framing |
| `compositions/*-es.html` | The same two in Spanish: `lang` on the page decides what is written in the picture |
| `render.sh` | From all of the above to `public/film/` |

## Change something

```bash
film/render.sh                    # everything
film/render.sh wide-es tall-es    # these cuts, reusing plates and audio
```

It needs Node 22, ffmpeg with x264, SVT-AV1, libopus and libwebp, Chromium
(Playwright) and a Python environment with `librosa`, `pyloudnorm`,
`soundfile` and `numpy`. `HYPERFRAMES=/path/to/hyperframes` uses an installed
binary instead of `npx`. `SAMPLES` is the folder with the checkouts of both
sample libraries, for the score. A cut takes several minutes to render: keep
the shell open, HyperFrames cancels when its parent exits.

Before publishing, check that a machine that has never read the script
understands it: `python film/audio/hear.py public/film/wide.mp4
public/film/wide-es.mp4`. It runs Whisper small locally through `sherpa-onnx`
(model folder in `WHISPER_DIR`), prints what it heard line by line and fails
under 95 %. "Trazea" comes out as "Tracea" or "Tra Thea": it has never seen the
name, and that is how it sounds.

If a fact in the film changes, change it in three places: `film.js` (what is
written, in both languages), `audio/script.json` (what is said) and
`lib/film.js` (the transcript on the page).

## The voice

Humble, on purpose: it doesn't say his name or his job. The user is the farmer,
not the cow; the team builds the hardware and the software; and it says "still
being tested" where that is the truth.

Two men read it, from ElevenLabs' library: **Warren** in English and **Aaron
Abad**, from Spain, in Spanish. The Spanish has to be peninsular, and a label in
a voice library is no proof of it: "cocinas", "Aurasia" and "vaca" have to sound
different. Ten voices labelled Spanish were compared by the sound of their c
and z against their s; most of them say both the same way. Each reads the whole
script in one go, so that "A farmer. A cook. A receptionist." sounds like a
list, and `voice.py` cuts the reading where the service says each line starts.
The readings in use are in `audio/takes/`: rebuilding the film asks for nothing
and costs nothing.

To change a voice, a word or just the reading, edit `audio/script.json` (`id`,
`take` is any number, `say_en` spells a name the way it sounds) and run what
follows. If only the end changes and the rest is good, `again` reads from one
line on and leaves the first reading alone: the last two lines are read that
way.

```bash
python film/audio/voice.py          # asks ElevenLabs only for what changed
python film/audio/mix.py en && python film/audio/mix.py es
film/render.sh
```

A new request needs `ELEVENLABS_API_KEY`, unless a proxy adds the key.
`voice.py` says when a line runs into the next one. The captions are cut from
the same timings.

### Álvaro's own

Still the best one there is. Read the lines into a phone, in one go, with a
second of silence after each. If one goes wrong, say it again and carry on: the
last good one is used. A quiet room with curtains and the phone a hand away
matter more than the microphone. The time is the most each line can take.

| English | Spanish | At most |
|---|---|---|
| This cow wears a GPS collar. | Esta vaca lleva un collar GPS. | 2.0 s |
| The farmer uses it. | Lo usa el ganadero. | 1.5 s |
| More than ten of us build it, hardware and software. | Más de diez ingenieros hacemos el hardware y el software. | 3.3 s |
| And the farmer knows where each cow is. | Y el ganadero sabe dónde está cada vaca. | 2.6 s |
| Trazea is for cooks. | Trazea es para cocinas. | 2.1 s |
| One photo of the label, and the record fills itself. | Una foto de la etiqueta, y el registro se rellena solo. | 3.1 s |
| Aurasia is still being tested. | Aurasia aún está en pruebas. | 1.9 s |
| It answers a dental clinic’s WhatsApp when nobody can. | Contesta el WhatsApp de la clínica cuando nadie puede. | 3.0 s |
| A farmer. | Un ganadero. | 0.9 s |
| A cook. | Una cocinera. | 0.8 s |
| A receptionist. | Una recepcionista. | 1.4 s |
| I work on software for people like them. | Trabajo en software para gente como ellos. | 3.0 s |
| From a small town in Galicia. | Desde un pueblo de Galicia. | 1.7 s |

```bash
python film/audio/voice.py en --take <file>     # or es
python film/audio/mix.py en
film/render.sh wide tall
python film/audio/hear.py public/film/wide.mp4
```

Everything runs on this machine. `take.py` finds each line in the recording,
takes the noise of the room out and speeds a line up by 15 % at most if it
doesn't fit; `voice.py` says which ones still don't. It has been tested with a
stand-in recording in English, not with a person yet. Then the page can stop
saying the voices are synthetic: `components/Film.js`, the idle line.

## Skills

The way of working comes from skills installed with [skills.sh](https://skills.sh)
(`npx skills add <repo>`), kept out of this repository: `hyperframes`,
`hyperframes-cli`, `hyperframes-registry` and `media-use` (heygen-com/hyperframes)
for the film; `frontend-design` (anthropics/skills), `impeccable`
(pbakaus/impeccable), `web-design-guidelines` (vercel-labs/agent-skills) and
`emil-design-eng`, `choreograph`, `improve-animations` (emilkowalski/skill) for the site.

## Credits

Instrument samples: [VCSL](https://github.com/sgossner/VCSL) and VSCO 2 CE by
Versilian Studios (CC0). Voices: Warren and Aaron Abad, from
the library of [ElevenLabs](https://elevenlabs.io). Recognizer:
[Whisper](https://github.com/openai/whisper) small (MIT) through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0). Typefaces: Archivo, Instrument Sans and Spline Sans Mono (OFL).
