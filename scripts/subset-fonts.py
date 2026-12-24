"""Make smaller copies of the site fonts that draw the same glyphs for the text the site uses.

Needs: pip install fonttools brotli. The full fonts are in git history before this script was added:
    python scripts/subset-fonts.py <folder with full fonts> lib/font-assets
"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options
from fontTools.varLib.instancer import instantiateVariableFont
SRC, OUT = sys.argv[1], sys.argv[2]  # full fonts in, smaller fonts out
os.makedirs(OUT, exist_ok=True)
rng = lambda *r: {c for a, b in r for c in range(a, b + 1)}
LATIN = rng((0x20, 0x7E), (0xA0, 0x17F), (0x2C6, 0x2DD), (0x2010, 0x2027), (0x2030, 0x203A), (0x20AC, 0x20AC), (0x20B9, 0x20B9), (0x2122, 0x2122), (0x2190, 0x2193), (0x2212, 0x2212))
PUNCT = rng((0x20, 0x7E), (0xA0, 0xA0), (0xAB, 0xAB), (0xBB, 0xBB), (0x200C, 0x200F), (0x2010, 0x2026))
# Urdu alphabet, marks, digits and punctuation.
URDU = {ord(c) for c in "ءآأؤئابپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنںوہۂۃھیےۓۀةكهيى،؛؟۔٪٫٬"} | rng((0x64B, 0x655), (0x660, 0x669), (0x6F0, 0x6F9), (0x670, 0x670), (0x600, 0x603), (0x610, 0x614))
JOBS = {"noto-sans-arabic": (URDU | PUNCT, None), "noto-sans-devanagari": (rng((0x900, 0x97F), (0x25CC, 0x25CC)) | PUNCT, None),
        "noto-sans-bengali": (rng((0x980, 0x9FF), (0x964, 0x965), (0x25CC, 0x25CC)) | PUNCT, None),
        "fraunces": (LATIN, {"SOFT": 0, "WONK": 1})}
WGHT = {"noto-sans-arabic": (400, 700), "noto-sans-devanagari": (400, 700), "noto-sans-bengali": (400, 700)}
for name, (chars, pin) in JOBS.items():
    f = TTFont(f"{SRC}/{name}.woff2")
    o = Options(); o.layout_features = ["*"]; o.name_IDs = ["*"]; o.notdef_outline = True; o.glyph_names = False; o.hinting = True; o.flavor = "woff2"
    s = Subsetter(o); s.populate(unicodes=chars); s.subset(f)
    if pin: f = instantiateVariableFont(f, pin)          # fixed at the values browsers already use
    if name in WGHT: f = instantiateVariableFont(f, {"wght": WGHT[name]})  # the site uses 500 and 600
    f.flavor = "woff2"; f.save(f"{OUT}/{name}.woff2")
    print(name, os.path.getsize(f"{SRC}/{name}.woff2") // 1024, "KB ->", os.path.getsize(f"{OUT}/{name}.woff2") // 1024, "KB", [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in f["fvar"].axes])
