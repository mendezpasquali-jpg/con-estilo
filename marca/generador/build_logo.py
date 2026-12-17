"""Genera las piezas del logo de Con Estilo como SVG con el texto convertido a trazos.

Uso: python build_logo.py <carpeta_salida>
"""
import os, sys
from text2path import text2path

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
ARCHIVO = os.path.join(HERE, "fonts", "Archivo.ttf")
INK = "#262524"

# Corona: cinco puntas, la central mas alta, valles concavos y una banda fina.
CROWN = {
    "d": "M2 64L2 30Q14 74 26 13Q38 74 50 0Q62 74 74 13Q86 74 98 30L98 64Z"
         "M2 70H98V73.5H2Z",
    "bbox": (2, 0, 98, 73.5),
}

# Nombre en Archivo 600 (la tipografia del sitio), sin bajada.
WORD = text2path(ARCHIVO, "Con Estilo", 100, {"wght": 600, "wdth": 100}, -0.02)


def fmt(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def size(el, s=1.0):
    x0, y0, x1, y1 = el["bbox"]
    return (x1 - x0) * s, (y1 - y0) * s


def place(el, left, top, s=1.0):
    """Ubica el elemento de modo que la esquina superior izquierda de su tinta quede en (left, top)."""
    x0, y0, _, _ = el["bbox"]
    tx, ty = left - x0 * s, top - y0 * s
    return f'<path transform="translate({fmt(tx)} {fmt(ty)}) scale({fmt(s)})" d="{el["d"]}"/>'


def svg(w, h, body, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(w)} {fmt(h)}" role="img">'
        f'<title>{title}</title><g fill="{INK}">{body}</g></svg>\n'
    )


ww, wh = size(WORD)
cap = WORD["capHeight"]

pieces = {}

# Isotipo: favicon y avatar
cw, ch = size(CROWN)
pieces["isotipo.svg"] = svg(cw, ch, place(CROWN, 0, 0), "Con Estilo")

# Logotipo: solo el nombre (imagen para compartir)
pieces["logotipo.svg"] = svg(ww, wh, place(WORD, 0, 0), "Con Estilo")

# Vertical: corona sobre el nombre
cs = (ww * 0.2) / cw
ccw, cch = size(CROWN, cs)
g1 = cap * 0.32
W = ww
body = place(CROWN, (W - ccw) / 2, 0, cs)
body += place(WORD, 0, cch + g1)
pieces["logo-vertical.svg"] = svg(W, cch + g1 + wh, body, "Con Estilo")

# Horizontal: corona a la izquierda del nombre (encabezado y pie)
cs2 = cap * 0.95 / ch
ccw2, cch2 = size(CROWN, cs2)
gx = cap * 0.32
body = place(CROWN, 0, (wh - cch2) / 2 - cap * 0.04, cs2)
body += place(WORD, ccw2 + gx, 0)
pieces["logo-horizontal.svg"] = svg(ccw2 + gx + ww, wh, body, "Con Estilo")

os.makedirs(OUT, exist_ok=True)
for name, content in pieces.items():
    with open(os.path.join(OUT, name), "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    print(f"{name}: {len(content)} bytes")
