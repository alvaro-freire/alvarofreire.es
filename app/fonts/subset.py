"""The site's font files, cut from the variable originals.

  python app/fonts/subset.py <Archivo[wdth,wght]> <SplineSansMono[wght]> <InstrumentSans>

Latin-1 plus the punctuation the site prints. Every byte here is waited for
by the first screen, so: headings get one width, the condensed numerals are a
file of their own that loads when they are reached, and the mono one weight.
Needs fonttools and brotli.
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

here = Path(__file__).parent
KEEP = [*range(0x20, 0x7F), *range(0xA0, 0x100), *map(ord, "–—‘’“”…•‹›€™−↗←→")]

def cut(src, axes, name, features, text=None):
    font = TTFont(src)
    if "fvar" in font:
        have = {a.axisTag for a in font["fvar"].axes}
        font = instancer.instantiateVariableFont(font, {k: v for k, v in axes.items() if k in have})
    o = subset.Options(layout_features=features, flavor="woff2", hinting=False, notdef_outline=True, name_IDs=[0, 1, 2, 3, 4, 6, 13, 14])
    s = subset.Subsetter(o)
    s.populate(unicodes=[ord(c) for c in text] if text else KEEP)
    s.subset(font)
    font.flavor = "woff2"
    font.save(here / name)
    print(f"{(here / name).stat().st_size:6d}  {name}")

archivo, spline, instrument = sys.argv[1:4]
cut(archivo, {"wght": (700, 800), "wdth": 116}, "archivo-expanded.woff2", ["kern", "liga", "ccmp", "locl", "mark"])
cut(archivo, {"wght": 700, "wdth": 68}, "archivo-numerals.woff2", ["kern", "tnum"], "0123456789.,:%+-−–<>~×/ abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ")
cut(spline, {"wght": 400}, "spline-mono-400.woff2", ["ccmp", "locl"])
cut(instrument, {}, "instrument-400.woff2", ["kern", "liga", "ccmp", "locl", "mark"])
