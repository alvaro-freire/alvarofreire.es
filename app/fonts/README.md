# Self-hosted fonts

Cut from the variable originals by `subset.py` to the weights, widths and
characters the site prints (Latin-1 and its punctuation). The first screen
waits for the three marked ones: 44 kB, against 113 kB before the cut.

| File | Use | First screen |
|---|---|---|
| `archivo-expanded.woff2` | Headings: Archivo at width 116, weights 700–800 | yes |
| `instrument-400.woff2` | Text: Instrument Sans | yes |
| `spline-mono-400.woff2` | Annotations: Spline Sans Mono | yes |
| `archivo-numerals.woff2` | Condensed figures: Archivo at width 68, weight 700 | no, fetched when reached |
| `archivo-expanded-800.ttf` | OG image only (satori can't read woff2) | never served |

```bash
pip install fonttools brotli
python app/fonts/subset.py film/assets/fonts/archivo.woff2 \
  film/assets/fonts/spline-500.woff2 film/assets/fonts/instrument-400.woff2
```

The film keeps the uncut files (`film/assets/fonts/`): it sets Archivo at two
widths and Spline at 500. A word in an alphabet outside Latin-1 falls back to
the system font; add its range to `KEEP` in `subset.py` first.

All three families are under the SIL Open Font License 1.1 (`OFL-*.txt`).
