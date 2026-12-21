#!/usr/bin/env python3
"""Check the licensed FK webfonts: files present, Portuguese glyph coverage,
OpenType features the CSS relies on, and fallback metric overrides.

Usage: npm run fonts:check   (needs: pip install fonttools brotli)
"""
import re
import sys
import unicodedata
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
CSS = ROOT / "src/app/fonts.css"
PUBLIC = ROOT / "public"

# Every character the PT and EN copy can contain, plus typographic punctuation.
PT = "ÁÀÂÃÇÉÊÍÓÔÕÚÜáàâãçéêíóôõúü"
PUNCT = "‘’“”«»–—…·•€ºª°×→↗"
BASIC = "".join(chr(c) for c in range(0x20, 0x7F))
REQUIRED = BASIC + PT + PUNCT

# Features the CSS turns on. Missing ones degrade silently, so report them.
FEATURES = {
    "FK Grotesk Neue": ["kern", "liga", "tnum", "lnum", "case"],
    "FK Roman Standard": ["kern", "liga"],
}

SAMPLE = "Identidade visual, grafismo e direção de arte para produtos digitais com ação e coração"
FALLBACK_REF = {"FK Grotesk Neue": ("Arial", 0.4460), "FK Roman Standard": ("Times New Roman", 0.3996)}
"""Mean advance of SAMPLE in the fallback face, per em (measured on the
metric-compatible Liberation Sans / Liberation Serif)."""


def sample_width(font):
    cmap, hmtx = font.getBestCmap(), font["hmtx"]
    upm = font["head"].unitsPerEm
    return sum(hmtx[cmap[ord(c)]][0] for c in SAMPLE) / len(SAMPLE) / upm


def stripped_accents(font, cmap):
    """Trial fonts often map accented letters to the bare letter's outline.
    A glyph whose bounds equal its base letter's has no visible accent."""
    glyphs = font.getGlyphSet()

    def bounds(ch):
        pen = BoundsPen(glyphs)
        glyphs[cmap[ord(ch)]].draw(pen)
        return pen.bounds

    bad = []
    for ch in PT:
        base = unicodedata.normalize("NFD", ch)[0]
        if ord(ch) in cmap and ord(base) in cmap and bounds(ch) == bounds(base):
            bad.append(ch)
    return bad


def features(font):
    feats = set()
    for tag in ("GSUB", "GPOS"):
        if tag in font:
            for rec in font[tag].table.FeatureList.FeatureRecord:
                feats.add(rec.FeatureTag)
    return feats


def main():
    css = CSS.read_text()
    faces = re.findall(r'font-family: "([^"]+)";\s*src: url\("([^"]+)"\)', css)
    missing, failed = [], False
    seen_family = {}
    for family, url in faces:
        path = PUBLIC / url.lstrip("/")
        if not path.exists():
            missing.append(url)
            continue
        font = TTFont(path)
        cmap = font.getBestCmap()
        gaps = [ch for ch in REQUIRED if ord(ch) not in cmap]
        blank = stripped_accents(font, cmap)
        feats = features(font)
        want = [f for f in FEATURES.get(family, []) if f not in feats]
        status = "OK " if not (gaps or blank) else "FAIL"
        failed |= bool(gaps or blank)
        print(f"{status} {path.name}: {len(cmap)} glyphs mapped")
        if gaps:
            print(f"     missing: {''.join(gaps)}")
        if blank:
            print(f"     accents drawn without the mark (trial?): {''.join(blank)}")
        if want:
            print(f"     no OpenType {', '.join(want)} (CSS falls back to defaults)")
        if family not in seen_family and path.name.endswith("Regular.woff2"):
            seen_family[family] = font
    for family, font in seen_family.items():
        upm = font["head"].unitsPerEm
        hhea = font["hhea"]
        avg = sample_width(font)
        ref_name, ref_avg = FALLBACK_REF[family]
        scale = avg / ref_avg
        print(
            f'\n"{family} Fallback" ({ref_name}): '
            f"size-adjust: {scale * 100:.1f}%; "
            f"ascent-override: {hhea.ascent / upm / scale * 100:.1f}%; "
            f"descent-override: {abs(hhea.descent) / upm / scale * 100:.1f}%; "
            f"line-gap-override: {hhea.lineGap / upm / scale * 100:.1f}%;"
        )
    if missing:
        print("\nNot installed yet (licensed woff2 required):")
        for url in missing:
            print(f"  public{url}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
