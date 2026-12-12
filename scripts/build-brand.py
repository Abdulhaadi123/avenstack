#!/usr/bin/env python3
"""
Builds the AvenstackTech logo files in public/brand/ as SVG.

The mark is an "A" whose crossbar is a stack of two layers: the top layer (ember) is the part of the stack that moves
things forward. The wordmark is set in Geist (app/fonts) and converted to outlines, so the files render identically
everywhere without the font installed.

    pip install fonttools uharfbuzz
    python3 scripts/build-brand.py
    node scripts/render-brand.mjs      # PNGs, the favicon and the app icon

The geometry here is mirrored by hand in components/Logo.tsx and lib/og.tsx: change all three together.
"""
import os
import sys

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, "app", "fonts")
OUT = os.path.join(ROOT, "public", "brand")

# palette (matches app/styles/tokens.css)
INK, PAPER_TEXT, MUTED_ON_LIGHT = "#0a0e17", "#0f1623", "#667085"
ON_DARK, MUTED_ON_DARK = "#f4f2ec", "#9aa3b5"
EMBER = "#ff6a2b"

# ---- the mark, on a 48 x 48 grid ----------------------------------------------------------------------------------
CX, TOP, BASE, W0, WB, TL = 24.0, 3.0, 45.0, 4.4, 22.0, 8.8
BARS = [(24.6, 30.2, "accent"), (33.4, 39.0, "main")]


def _outer_hw(y):
    return W0 + (y - TOP) / (BASE - TOP) * (WB - W0)


def mark_shapes(main, accent):
    """The mark as SVG elements: one A-shaped body (with its counter) and the two crossbar layers."""
    tip = TOP + ((TL - W0) / (WB - W0)) * (BASE - TOP)  # where the A's counter closes
    body = (
        f"M{CX - W0:.2f} {TOP:.2f}H{CX + W0:.2f}L{CX + WB:.2f} {BASE:.2f}H{CX + WB - TL:.2f}"
        f"L{CX:.2f} {tip:.2f}L{CX - WB + TL:.2f} {BASE:.2f}H{CX - WB:.2f}Z"
    )
    out = [f'<path d="{body}" fill="{main}"/>']
    for y0, y1, which in BARS:
        inner = lambda y: _outer_hw(y) - TL + 0.5  # a little under the legs, so there is no seam
        pts = [(CX - inner(y0), y0), (CX + inner(y0), y0), (CX + inner(y1), y1), (CX - inner(y1), y1)]
        d = "M" + "L".join(f"{x:.2f} {y:.2f}" for x, y in pts) + "Z"
        out.append(f'<path d="{d}" fill="{accent if which == "accent" else main}"/>')
    return "".join(out)


# ---- the wordmark: "Avenstack" in Geist SemiBold and "Tech" in Geist Regular, kerned, as outlines -------------------
def shaped_outline(font_file, text, size, x0, baseline, tracking_em=-0.02):
    """Returns (svg path data, advance width) for text set at `size`, starting at x0 on `baseline`."""
    blob = hb.Blob.from_file_path(font_file)
    face = hb.Face(blob)
    hbfont = hb.Font(face)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(hbfont, buf, {"kern": True, "liga": False})
    tt = TTFont(font_file)
    gs = tt.getGlyphSet()
    order = tt.getGlyphOrder()
    scale = size / tt["head"].unitsPerEm
    pen = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    x = x0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = order[info.codepoint]
        tp = TransformPen(pen, (scale, 0, 0, -scale, x + pos.x_offset * scale, baseline - pos.y_offset * scale))
        gs[name].draw(tp)
        x += pos.x_advance * scale + tracking_em * size
    return pen.getCommands(), x - x0


def wordmark(x0, baseline, size, main, muted):
    semibold = os.path.join(FONTS, "Geist-SemiBold.ttf")
    regular = os.path.join(FONTS, "Geist-Regular.ttf")
    d1, w1 = shaped_outline(semibold, "Avenstack", size, x0, baseline)
    join = -0.045 * size  # the two weights are shaped separately, so close the gap where they meet
    d2, w2 = shaped_outline(regular, "Tech", size, x0 + w1 + join, baseline)
    w1 += join
    return f'<path d="{d1}" fill="{main}"/><path d="{d2}" fill="{muted}"/>', w1 + w2


def logo_svg(main, muted, accent):
    size = 31.0
    gap = 12.0
    # centre the capital-height band of the wordmark on the mark's centre line (y = 24)
    cap = 0.71 * size
    baseline = 24.0 + cap / 2
    wm, width = wordmark(48.0 + gap, baseline, size, main, muted)
    total = 48.0 + gap + width
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {total:.1f} 48" width="{total * 4:.0f}" height="192" role="img" '
        f'aria-label="AvenstackTech">{mark_shapes(main, accent)}{wm}</svg>\n'
    )


def stacked_svg(main, muted, accent):
    """The mark centred above the wordmark: for avatars, covers and anywhere a tall space is available."""
    size = 31.0
    k = 1.9  # the mark is drawn larger here, so it keeps its presence above the wide wordmark
    _, width = wordmark(0.0, 0.0, size, main, muted)
    pad = 6.0
    total_w = width + pad * 2
    mark_h = 48.0 * k
    mark_x = (total_w - 48.0 * k) / 2
    baseline = mark_h + 10.0 + 0.71 * size
    wm, _ = wordmark(pad, baseline, size, main, muted)
    height = baseline + 7.0  # leaves room for the descenders
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {total_w:.1f} {height:.1f}" width="{total_w * 4:.0f}" '
        f'height="{height * 4:.0f}" role="img" aria-label="AvenstackTech"><g transform="translate({mark_x:.2f} 0) scale({k})">'
        f"{mark_shapes(main, accent)}</g>{wm}</svg>\n"
    )


def mark_svg(main, accent):
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="192" height="192" role="img" '
        f'aria-label="AvenstackTech">{mark_shapes(main, accent)}</svg>\n'
    )


def icon_svg():
    """The favicon: the reversed mark on an ink tile."""
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        f'<rect width="64" height="64" rx="14" fill="{INK}"/>'
        f'<g transform="translate(10 10) scale(0.9167)">{mark_shapes(ON_DARK, EMBER)}</g></svg>\n'
    )


def write(name, content, folder=OUT):
    os.makedirs(folder, exist_ok=True)
    with open(os.path.join(folder, name), "w") as f:
        f.write(content)
    print("wrote", os.path.relpath(os.path.join(folder, name), ROOT))


if __name__ == "__main__":
    # full colour on light backgrounds, and reversed on dark ones
    write("avenstack-logo.svg", logo_svg(PAPER_TEXT, MUTED_ON_LIGHT, EMBER))
    write("avenstack-logo-reversed.svg", logo_svg(ON_DARK, MUTED_ON_DARK, EMBER))
    # one-colour versions for print, embossing, stamps and watermarks
    write("avenstack-logo-black.svg", logo_svg("#000000", "#000000", "#000000"))
    write("avenstack-logo-white.svg", logo_svg("#ffffff", "#ffffff", "#ffffff"))
    write("avenstack-logo-stacked.svg", stacked_svg(PAPER_TEXT, MUTED_ON_LIGHT, EMBER))
    write("avenstack-logo-stacked-reversed.svg", stacked_svg(ON_DARK, MUTED_ON_DARK, EMBER))
    # the mark on its own
    write("avenstack-mark.svg", mark_svg(PAPER_TEXT, EMBER))
    write("avenstack-mark-reversed.svg", mark_svg(ON_DARK, EMBER))
    # the favicon (Next.js serves app/icon.svg)
    write("icon.svg", icon_svg(), os.path.join(ROOT, "app"))
    sys.exit(0)
