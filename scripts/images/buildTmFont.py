"""A one-character font: a small, raised TM for the big headings (owner, 1 Jan 2027: "keep TM small").
Prints the data URI used in src/styles/fonts.css. Run: pip install fonttools brotli; python3 scripts/images/buildTmFont.py"""
import base64, io
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
TOP, H, X = 700, 190, 26            # top at Staatliches' cap height, height of the letters, left gap
S = 34                               # stroke
def poly(pen, pts):
    pen.moveTo(pts[0]); [pen.lineTo(p) for p in pts[1:]]; pen.closePath()
b = TOP - H; pen = TTGlyphPen(None)
poly(pen, [(X, TOP), (X+130, TOP), (X+130, TOP-S), (X+65+S/2, TOP-S), (X+65+S/2, b), (X+65-S/2, b), (X+65-S/2, TOP-S), (X, TOP-S)])
m = X + 152; w = 166
poly(pen, [(m, b), (m, TOP), (m+S+4, TOP), (m+w/2, TOP-92), (m+w-S-4, TOP), (m+w, TOP), (m+w, b), (m+w-S, b), (m+w-S, TOP-62), (m+w/2+9, b+50), (m+w/2-9, b+50), (m+S, TOP-62), (m+S, b)])
fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(['.notdef', 'tm']); fb.setupCharacterMap({0x2122: 'tm'})
fb.setupGlyf({'.notdef': TTGlyphPen(None).glyph(), 'tm': pen.glyph()}); fb.setupHorizontalMetrics({'.notdef': (400, 0), 'tm': (m + w + 20, X)})
fb.setupHorizontalHeader(ascent=700, descent=0); fb.setupNameTable({'familyName': 'XTSY TM', 'styleName': 'Regular'}); fb.setupOS2(sTypoAscender=700, sTypoDescender=0, usWinAscent=700, usWinDescent=0); fb.setupPost()
fb.font.flavor = 'woff2'; out = io.BytesIO(); fb.save(out)
print('data:font/woff2;base64,' + base64.b64encode(out.getvalue()).decode())
