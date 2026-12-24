#!/usr/bin/env python3
"""Builds the track deck from deck.typ. Needs: pip install typst fonttools brotli"""
import tempfile
from pathlib import Path
import typst
from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
with tempfile.TemporaryDirectory() as tmp:
    # Typst cannot read the web fonts, so make normal font files from them.
    for f in (ROOT / "site" / "assets").glob("*.woff2"):
        font = TTFont(f)
        font.flavor = None
        # Typst ignores a font that has no PostScript name. 3270 has none.
        if not font["name"].getDebugName(6):
            for number, name in ((4, f.stem), (6, f.stem)):
                font["name"].setName(name, number, 3, 1, 0x409)
        font.save(Path(tmp) / f"{f.stem}.otf")
    def make(out, mode, **kw):
        typst.compile(str(HERE / "deck.typ"), output=str(out), root=str(ROOT), font_paths=[tmp], sys_inputs={"mode": mode}, **kw)
        print(out.relative_to(ROOT), "is ready.")
    make(HERE / "track-deck.pdf", "print")
    make(HERE / "section-cards.png", "overview", ppi=110)
    make(ROOT / "site" / "assets" / "cards.svg", "teaser")
    make(ROOT / "site" / "assets" / "cards-row.svg", "row")
