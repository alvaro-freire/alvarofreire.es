"""Outlines for the lettering that is drawn into the plates.

A scene file is shown through <img>, where page fonts don't exist, so the few
words inside the art (a tin's label, a ticket) ship as paths. Run after
changing any of them:  python film/art/lettering.py
Writes lettering.json: "Family|text" -> [advance in em, path in 1000/em].
"""
import json, re
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

here = Path(__file__).parent
fonts = here / "../assets/fonts"
archivo = instantiateVariableFont(TTFont(fonts / "archivo.woff2"), {"wght": 800, "wdth": 116})
spline = TTFont(fonts / "spline-500.woff2")
WORDS = {
    "Archivo": ["ACEITE", "AOVE", "Registro"],
    "Spline": ["Lote", "L-2026-0847", "Fecha", "15/03/2026", "Producto", "Estado", "10:00", "10:30", "11:00", "11:30", "limpieza", "Aceite AOVE", "Lote detectado"],
}

def outline(font, text):
    gs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font["head"].unitsPerEm
    pen, x, k = SVGPathPen(gs, ntos=lambda v: str(round(v))), 0, 1000 / upm
    for ch in text:
        g = gs[cmap[ord(ch)]]
        g.draw(TransformPen(pen, (k, 0, 0, -k, x * k, 0)))
        x += g.width
    return [round(x * k / 1000, 4), re.sub(r"\s+", " ", pen.getCommands())]

out = {f"{fam}|{w}": outline(archivo if fam == "Archivo" else spline, w) for fam, words in WORDS.items() for w in words}
(here / "lettering.json").write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n")
print(len(out), "words", (here / "lettering.json").stat().st_size, "bytes")
