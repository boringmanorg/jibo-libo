"""Writes XTSY's small illustrations (public/img/spot). Decoration only: never used in place of a photo (owner, 1 Jan 2027).
Run: python3 scripts/images/buildSpots.py"""
import os
OUT = os.path.join(os.path.dirname(__file__), '../../public/img/spot')
INK, RED, GOLD, LEAF, MINT, SKY, CREAM, WOOD = '#1F2230', '#A12444', '#FFC857', '#3E7C63', '#CFE3D3', '#BFD9E4', '#FFF8EC', '#C98A5A'
S = f'stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
def blob(c): return f'<path d="M60 8c26-2 48 16 50 44s-14 56-46 58S10 92 9 62 30 10 60 8z" fill="{c}"/>'
def pine(x, y, h, c=LEAF, s=S):
    w = h * .34
    return f'<path d="M{x} {y-h}l{w:.1f} {h*.42:.1f}h{-w*.42:.1f}l{w*.62:.1f} {h*.4:.1f}H{x-w*1.2:.1f}l{w*.62:.1f} {-h*.4:.1f}h{-w*.42:.1f}z" fill="{c}" {s}/><path d="M{x} {y-h*.18:.1f}V{y}" fill="none" {s}/>'
P = lambda d, f='none': f'<path d="{d}" fill="{f}" {S}/>'
C = lambda x, y, r, f='none': f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" {S}/>'
R = lambda x, y, w, h, r, f='none': f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" {S}/>'
SPOTS = {
 'bed': blob(MINT) + R(22, 24, 10, 72, 4, WOOD) + R(88, 24, 10, 72, 4, WOOD) + R(30, 40, 60, 14, 4, RED) + R(36, 31, 22, 11, 5, CREAM) + R(30, 74, 60, 14, 4, RED) + R(36, 65, 22, 11, 5, CREAM),
 'bonfire': blob(SKY) + P('M60 22c4 14 22 20 22 40a22 22 0 0 1-44 0c0-10 6-14 8-22 6 4 8 8 8 12 6-8 8-18 6-30z', RED) + P('M60 52c2 8 11 11 11 20a11 11 0 0 1-22 0c0-8 9-11 11-20z', GOLD) + P('M30 94l60-14M30 80l60 14') + P('M92 34l2-6M28 40l-3-5'),
 'dish': blob('#FBE1D2') + P('M24 62h72c0 20-14 34-36 34S24 82 24 62z', RED) + P('M30 62c2-10 14-16 30-16s28 6 30 16z', GOLD) + P('M46 36c-4-5 4-8 0-14M60 34c-4-5 4-8 0-14M74 36c-4-5 4-8 0-14') + C(50, 55, 2, LEAF) + C(68, 54, 2, LEAF),
 'paw': blob('#FBE1D2') + P('M36 54L32 26l20 12h16l20-12-4 28c6 8 6 20 0 28-10 14-38 14-48 0-6-8-6-20 0-28z', '#E8A55A') + C(49, 60, 3, INK) + C(71, 60, 3, INK) + P('M56 70h8l-4 5zM60 75c-2 5-8 5-10 2M60 75c2 5 8 5 10 2', RED) + P('M34 70l-14-3M34 76l-13 3M86 70l14-3M86 76l13 3'),
 'shield': blob(SKY) + P('M60 20l32 11v25c0 21-13 34-32 42-19-8-32-21-32-42V31z', LEAF) + P('M46 58l10 11 19-22').replace(INK, CREAM).replace('width="3"', 'width="6"'),
 'laptop': blob(MINT) + R(28, 30, 64, 44, 6, CREAM) + P('M18 82h84l-6 10H24z', WOOD) + P('M38 60l12-12 10 8 20-16').replace(INK, RED) + P('M94 50c8 0 8 12 0 12') + P('M84 50h10v14a6 6 0 0 1-10 0z', GOLD),
 'car': blob('#FBE1D2') + P('M16 76V62c0-5 4-8 9-9l9-2 9-15c2-3 4-4 8-4h22c4 0 7 1 9 4l9 15 7 2c5 1 7 4 7 8v15z', RED) + P('M42 51l6-10h11v10zM66 51V41h10l6 10z', SKY) + C(38, 78, 10, CREAM) + C(84, 78, 10, CREAM) + P('M12 90h98'),
 'hills': blob(SKY) + C(84, 34, 9, GOLD) + P('M12 90l26-42 16 22 18-32 36 52z', LEAF) + P('M38 48l-8 13 8-3 7 3zM72 38l-9 16 9-4 9 4z', CREAM) + P('M58 90c6-10-8-12 2-22').replace(INK, CREAM),
 'camera': blob(MINT) + P('M24 42h16l7-11h26l7 11h16a5 5 0 0 1 5 5v38a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5V47a5 5 0 0 1 5-5z', RED) + C(60, 65, 17, CREAM) + C(60, 65, 9, SKY) + C(88, 53, 2, GOLD),
 'calendar': blob('#FBE1D2') + R(26, 30, 68, 62, 8, CREAM) + P('M26 50V38a8 8 0 0 1 8-8h52a8 8 0 0 1 8 8v12z', RED) + P('M42 22v14M78 22v14') + P('M46 70l10 10 18-20').replace(INK, LEAF).replace('width="3"', 'width="5"'),
 'chat': blob(SKY) + P('M24 30h54a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H46L30 80V68h-6a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z', CREAM) + P('M94 50a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-4v12L76 86H58a8 8 0 0 1-8-8', RED) + P('M32 43h38M32 54h24'),
 'rupee': blob(MINT) + P('M58 20h32a8 8 0 0 1 8 8v32L62 96a8 8 0 0 1-11 0L22 67a8 8 0 0 1 0-11z', GOLD) + C(84, 34, 5, CREAM) + P('M46 50l20 0M46 58h20M50 50c14 0 14 14 0 14l12 14'),
 'people': blob('#FBE1D2') + C(38, 44, 10, WOOD) + C(82, 44, 10, GOLD) + P('M20 86c0-18 8-26 18-26s18 8 18 26zM64 86c0-18 8-26 18-26s18 8 18 26z', LEAF) + C(60, 38, 12, '#E8A55A') + P('M38 92c0-22 10-34 22-34s22 12 22 34z', RED),
 'flower': blob(MINT) + P('M30 98V56c0-18 13-30 30-30s30 12 30 30v42') + ''.join(C(x, y, 7, f) + C(x, y, 2, CREAM) for x, y, f in ((30, 62, RED), (36, 42, GOLD), (52, 29, RED), (70, 30, GOLD), (84, 42, RED), (90, 62, GOLD))) + P('M60 82c-10-8-14-14-9-20 4-4 8-1 9 3 1-4 5-7 9-3 5 6 1 12-9 20z', RED) + P('M18 98h84'),
 'tent': blob(SKY) + pine(96, 90, 44) + P('M14 90l42-60 42 60z', GOLD) + P('M56 30L42 90h28z', RED) + P('M56 30v-8M8 90h104'),
 'backpack': blob(MINT) + P('M44 32c0-16 32-16 32 0') + R(32, 32, 56, 62, 14, RED) + R(41, 60, 38, 26, 6, GOLD) + P('M41 70h38M60 66v8M32 52h56') + P('M32 60h-6a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h6M88 60h6a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-6'),
 'map': blob('#FBE1D2') + P('M18 38l28-9 28 9 28-9v54l-28 9-28-9-28 9z', CREAM) + P('M46 29v54M74 38v54') + P('M30 74c8-14 20 2 28-12').replace(INK, LEAF) + P('M78 40c0-16 24-16 24 0 0 9-12 22-12 22S78 49 78 40z', RED) + C(90, 40, 4, CREAM),
 'cup': blob(SKY) + P('M28 48h52v22a20 20 0 0 1-20 20H48a20 20 0 0 1-20-20z', RED) + P('M80 54h8a9 9 0 0 1 0 18h-9') + P('M44 38c-5-6 5-9 0-16M62 38c-5-6 5-9 0-16') + P('M20 96h68') + P('M36 58c6 4 12-4 18 0s12-4 18 0').replace(INK, GOLD),
  # Private rooms: one wide bed, never the dorm bunk.
 'double-bed': blob('#FBE1D2') + R(20, 34, 80, 34, 8, WOOD) + R(28, 48, 29, 16, 6, CREAM) + R(63, 48, 29, 16, 6, CREAM) + P('M16 88V72c0-6 4-10 10-10h68c6 0 10 4 10 10v16z', RED) + P('M16 76h88') + P('M22 88v8M98 88v8'),
 'bath': blob(SKY) + P('M34 92V34a12 12 0 0 1 24 0v4') + P('M44 50a14 12 0 0 1 28 0z', GOLD) + P('M48 58v6M58 58v8M68 58v6M50 72v6M58 74v8M66 72v6') + R(80, 62, 22, 30, 4, RED) + P('M80 72h22') + P('M24 92h80'),
 'aircon': blob(MINT) + R(20, 28, 80, 30, 7, CREAM) + P('M30 48h60') + C(88, 38, 2, LEAF) + P('M38 68c-5 6 5 9 0 16M60 68c-5 8 5 12 0 22M82 68c-5 6 5 9 0 16').replace(INK, '#2F6FA3'),
 'tv': blob('#FBE1D2') + R(18, 28, 84, 52, 6, INK) + R(25, 35, 70, 38, 3, SKY) + P('M53 45l16 9-16 9z', RED) + P('M44 92h32M60 80v12'),
 'window': blob(MINT) + R(20, 24, 80, 68, 6, SKY) + P('M22 84l22-30 14 18 14-22 26 34z', LEAF) + P('M47 24v68M73 24v68') + R(20, 24, 80, 68, 6) + P('M14 96h92'),
 'night': blob('#45506A') + P('M78 24a18 18 0 1 0 16 27 15 15 0 0 1-16-27z', GOLD) + P('M12 92l28-40 18 24 16-22 34 38z', LEAF) + P('M44 92V78h16v14z', GOLD),
 'key': blob(SKY) + C(44, 48, 18, GOLD) + C(44, 48, 6, CREAM) + P('M57 61l34 33M80 84l9-9M70 74l8-8') + P('M82 24l14 12v18H68V36z', RED) + P('M78 54V44h8v10', CREAM),
 'road': blob(MINT) + P('M14 96L46 30h28l32 66z', '#5B6478') + P('M60 38v9M60 56v11M60 77v14').replace(INK, CREAM) + P('M18 62h10M92 62h10M24 46h8M88 46h8', LEAF),
 'wrench': blob('#FBE1D2') + P('M84 24a18 18 0 0 0-23 23L28 80a8 8 0 0 0 12 12l33-33a18 18 0 0 0 23-23L84 47l-11-11z', '#9FB3C0') + C(34, 86, 2, INK) + P('M26 40l10-10M20 54h-6M44 24v-8'),
 'pines': blob(SKY) + pine(36, 94, 56) + pine(84, 94, 50) + pine(60, 96, 76, '#2F5D4B') + P('M14 96h92'),
 'terrace': blob(SKY) + P('M60 20c22 0 36 12 38 26H22c2-14 16-26 38-26z', RED) + P('M60 20v62M46 46c0-14 6-24 14-26M74 46c0-14-6-24-14-26') + P('M36 72h48') + P('M42 72v22M78 72v22') + P('M12 94h96'),
}
def write(name, w, h, body):
    with open(f'{OUT}/{name}.svg', 'w') as f: f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>\n')
for n, b in SPOTS.items(): write(n, 120, 120, b)

# The strip above the footer: layered hills, pines, a bamboo hut, prayer flags and a root bridge.
none = ''
far = '<path d="M0 150c120-60 210-80 330-40s190 30 300-20 250-60 390-4 210 40 320 0 180-30 260-6v160H0z" fill="#C3D5CC"/>'
mid = '<path d="M0 190c160-50 280-40 420-10s250 20 380-14 260-34 400 0 260 24 400-16v90H0z" fill="#7FA68F"/>'
near = '<path d="M0 214c200-26 420-10 640-4s420-22 620-10 240 14 340 2v38H0z" fill="#2F5D4B"/>'
pines = ''.join(pine(x, y, h, c, none) for x, y, h, c in [(40,206,74,'#3E7C63'),(78,210,98,'#2F5D4B'),(118,208,64,'#3E7C63'),(300,206,58,'#3E7C63'),(700,208,70,'#3E7C63'),(742,211,96,'#2F5D4B'),(1210,202,66,'#3E7C63'),(1250,206,104,'#2F5D4B'),(1292,206,78,'#3E7C63'),(1480,206,62,'#3E7C63'),(1520,206,92,'#2F5D4B'),(1562,206,70,'#3E7C63')]).replace('stroke', 'data-s').replace('<path d="M', '<path d="M')
hut = f'<path d="M180 212v-44h84v44z" fill="{WOOD}"/><path d="M166 172l56-38 56 38z" fill="#8A6239"/><path d="M212 212v-26h20v26z" fill="{GOLD}"/><path d="M190 180h12v12h-12zM242 180h12v12h-12z" fill="{GOLD}"/>'
flags = '<path d="M262 196C380 210 560 200 700 140" fill="none" stroke="#1F2230" stroke-width="2"/>' + ''.join(f'<path d="M{x} {y}h18l-3 20h-15z" fill="{c}"/>' for x, y, c in [(300,179,'#2F6FA3'),(340,187,CREAM),(380,192,RED),(420,194,'#3E7C63'),(460,193,GOLD),(500,189,'#2F6FA3'),(540,183,CREAM),(580,175,RED),(620,164,'#3E7C63')])
bridge = f'<path d="M880 196c60 26 180 26 240 0" fill="none" stroke="#5B4028" stroke-width="7"/><path d="M880 172c60 26 180 26 240 0" fill="none" stroke="#5B4028" stroke-width="4"/>' + ''.join(f'<path d="M{x} {y}v24" stroke="#5B4028" stroke-width="3"/>' for x, y in [(900,179),(930,185),(960,189),(1000,191),(1040,189),(1070,185),(1100,179)]) + '<path d="M850 216c20-30 20-60 30-90M1150 212c-20-30-20-60-30-86" fill="none" stroke="#5B4028" stroke-width="12" stroke-linecap="round"/><circle cx="880" cy="118" r="34" fill="#3E7C63"/><circle cx="852" cy="134" r="24" fill="#2F5D4B"/><circle cx="1122" cy="118" r="34" fill="#3E7C63"/><circle cx="1148" cy="136" r="24" fill="#2F5D4B"/>'
sun = f'<circle cx="1390" cy="66" r="30" fill="{GOLD}"/><path d="M560 60q10-10 20 0 10-10 20 0M610 84q8-8 16 0 8-8 16 0" fill="none" stroke="#45506A" stroke-width="3" stroke-linecap="round"/>'
write('skyline', 1600, 240, far + sun + mid + f'<g transform="translate(0 -22)">{bridge}</g>' + near + hut + f'<g transform="translate(0 -34)">{flags}</g>' + pines)

# Line drawing for the closing booking band: a night by the fire, light lines on crimson.
L = 'fill="none" stroke="#F7C9D2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
def lp(x, y, h): w = h*.3; return f'<path d="M{x} {y}V{y-h}M{x} {y-h}l{w:.0f} {h*.34:.0f}M{x} {y-h}l{-w:.0f} {h*.34:.0f}M{x} {y-h*.72:.0f}l{w*1.25:.0f} {h*.34:.0f}M{x} {y-h*.72:.0f}l{-w*1.25:.0f} {h*.34:.0f}M{x} {y-h*.44:.0f}l{w*1.45:.0f} {h*.3:.0f}M{x} {y-h*.44:.0f}l{-w*1.45:.0f} {h*.3:.0f}" {L}/>'
night = f'<path d="M0 250c90-70 160-50 230-20s150-80 250-30 100 30 160 10" {L} opacity=".55"/>' + lp(60,330,150) + lp(120,336,110) + lp(560,330,170) + lp(500,338,110)
night += f'<path d="M206 336v-70h120v70M188 272l78-54 78 54zM250 336v-40h32v40M218 284h18v18h-18zM298 284h18v18h-18z" {L}/><path d="M344 262C400 292 460 270 500 222" {L}/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#FFD166"/>' for x, y in [(366,272),(394,281),(422,280),(450,268),(476,250)])
night += f'<path d="M408 296c3 11 17 15 17 31a17 17 0 0 1-34 0c0-9 5-12 7-18 4 3 6 6 6 9 4-6 6-13 4-22z" fill="#FFD166"/><path d="M384 350l48-10M384 340l48 10" {L}/><path d="M0 352h640" {L}/><path d="M520 60a30 30 0 1 0 26 44 24 24 0 0 1-26-44z" fill="#FFD166"/>'
write('night-band', 640, 380, night)
