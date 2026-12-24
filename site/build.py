#!/usr/bin/env python3
"""Builds site/rules.html from g0_hex-race.md. Needs: pip install markdown"""
import hashlib, html, re, shutil, sys
from pathlib import Path
import markdown

SITE = Path(__file__).resolve().parent
src = (SITE.parent / "g0_hex-race.md").read_text(encoding="utf-8")

# The page has its own header, and the note about the origin of the game is only for the PDF.
src = src[src.index("**An anti-gravity racing board game"):]
src = re.sub(r">\n> g0 started as a hack of [^\n]*\n", "", src)
src = src.replace("![Section Cards](tracks/section-cards.png)", "![Five cards of the track deck: Start, Needle, Left Hairpin, Arena and Finish in Sight](assets/cards-row.svg)")
src = src.replace("tracks/track-deck.pdf", "assets/track-deck.pdf").replace("print/set-19_preview.png", "assets/set-19.webp")
shutil.copy(SITE.parent / "tracks" / "track-deck.pdf", SITE / "assets")

# The download links of the start page use copies of the STL files.
(SITE / "stl").mkdir(exist_ok=True)
for part in ("frame", "straight", "curve", "start", "cluster-19", "wall", "boost", "drag", "charge-pad", "power-up"):
    shutil.copy(SITE.parent / "print" / f"g0-hex_{part}.stl", SITE / "stl")

def flow(m):
    """Mermaid charts are drawn in advance as assets/flow-<hash>.svg."""
    key = hashlib.sha1(m[1].strip().encode()).hexdigest()[:8]
    f = SITE / "assets" / f"flow-{key}.svg"
    if f.exists():
        alt = {"1 ORDER": "Flow chart of one round", "next hex": "Flow chart of one step"}
        label = next((v for k, v in alt.items() if k in m[1]), "Flow chart")
        return f'<p class="flow"><img src="assets/{f.name}" alt="{label}. The text rules give the same information."></p>'
    print(f"No picture for a changed flow chart. Expected: assets/{f.name}", file=sys.stderr)
    return "<pre>" + html.escape(m[1]) + "</pre>"

src = re.sub(r"```mermaid\n(.*?)```", flow, src, flags=re.S)
# two boxes in a row must stay two boxes
src = re.sub(r"(\n>[^\n]*)\n\n(?=> #####)", r"\1\n\n<!-- -->\n\n", src)
md = markdown.Markdown(extensions=["tables", "toc", "sane_lists"])
body = md.convert(src)
body = body.replace("<table>", '<div class="t"><table>').replace("</table>", "</table></div>")

def box(m):
    kind = re.sub(r"<.*?>", "", m[1]).strip()
    return f'<blockquote class="{kind.split()[0].lower()}">\n<p class="kind">{kind.capitalize()}</p>'
body = re.sub(r"<blockquote>\s*<h5[^>]*>(.*?)</h5>", box, body)

heads = re.findall(r'<h1 id="([^"]+)">(.*?)</h1>', body)
nav = "\n".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in heads)
page = (SITE / "rules.template.html").read_text(encoding="utf-8")
(SITE / "rules.html").write_text(page.replace("{{nav}}", nav).replace("{{body}}", body), encoding="utf-8", newline="\n")
print("site/rules.html is ready.")
