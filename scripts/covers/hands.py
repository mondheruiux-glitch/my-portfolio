"""Paper hands. Each pose is a list of parts, back to front, about 320 units long.

("cut", shape)   a scrap of paper        ("line", points)  a crayon crease
("nail", shape)  crayon rubbed on a tip  ("sleeve", shape) a scrap in the sleeve colour
"""
import numpy as np
from shapely.geometry import LineString, box
from shapely.ops import unary_union

from collage import blob, ellipse, limb, place, strip


def _nail(tip, back, r):
    tip, back = np.array(tip, float), np.array(back, float)
    d = (tip - back) / np.hypot(*(tip - back))
    c = tip + d * r * 0.25
    return ("nail", ellipse(*c, r * 0.62, r * 0.5, np.degrees(np.arctan2(d[1], d[0]))))


def _weld(*g):
    return unary_union(g).buffer(9).buffer(-15).buffer(6)


def together(sleeve=True):
    """Flat hand, fingers closed, pointing up. Thumb on the left."""
    palm = blob([(-52, 6), (-64, -60), (-66, -130), (-52, -180), (0, -190), (56, -176), (66, -110), (56, -40), (48, 6)])
    f = [[(-46, -160), (-46, -240), (-40, -300)], [(-14, -170), (-12, -262), (-8, -330)], [(18, -168), (20, -252), (22, -314)], [(48, -150), (52, -214), (52, -262)]]
    w = [(19, 15), (20, 16), (19, 15), (17, 13)]
    body = _weld(palm, *[limb(p, *q) for p, q in zip(f, w)])
    thumb = limb([(-30, -50), (-82, -105), (-104, -178)], 27, 17)
    out = [("cut", strip([(0, 150), (0, 60), (0, -20)], 44, 46)), ("cut", body), ("cut", thumb)]
    out += [("line", [(-30, -188), (-29, -240), (-26, -290)]), ("line", [(3, -192), (4, -250), (7, -300)]), ("line", [(35, -182), (37, -226), (38, -254)])]
    out += [_nail(p[-1], p[-2], a[1]) for p, a in zip(f, w)] + [_nail((-104, -178), (-82, -105), 17)]
    out += [("line", [(-36, -62), (-10, -84), (6, -122)])]
    if sleeve:
        out.append(("sleeve", strip([(0, 420), (0, 240), (0, 80)], 76, 64)))
    return out


def spread():
    """Open hand, four straight fingers apart, thumb out."""
    palm = blob([(-56, 6), (-72, -70), (-78, -135), (-60, -178), (0, -188), (62, -176), (76, -110), (62, -40), (52, 6)])
    f = [[(-56, -150), (-70, -230), (-78, -300)], [(-18, -165), (-20, -260), (-20, -336)], [(24, -162), (34, -250), (42, -318)], [(58, -140), (82, -208), (100, -258)]]
    w = [(20, 16), (21, 17), (20, 16), (18, 14)]
    th = [(-34, -50), (-104, -100), (-150, -165)]
    body = _weld(palm, limb(th, 30, 18), strip([(0, 150), (0, 60), (0, -30)], 44, 48), *[limb(p, *q) for p, q in zip(f, w)])
    out = [("cut", body)] + [_nail(p[-1], p[-2], a[1]) for p, a in zip(f, w)] + [_nail(th[-1], th[-2], 18)]
    out += [("line", [(-52, -130), (0, -112), (58, -140)]), ("line", [(-20, -20), (-14, -70), (-50, -118)])]
    return out + [("sleeve", strip([(0, 420), (0, 240), (0, 80)], 78, 66))]


def cupped():
    """Side view, palm up, fingers to the left. Something can rest in it."""
    far = [[(20, 40), (-80, 22), (-150, -12), (-186, -52)], [(20, 46), (-78, 38), (-156, 6), (-200, -30)]]
    near = [(20, 52), (-74, 56), (-150, 30), (-198, -4)]
    body = _weld(blob([(210, -26), (120, -30), (60, -6), (0, 20), (-30, 46), (0, 82), (80, 88), (150, 70), (210, 58)]), limb(near, 26, 16))
    thumb = limb([(120, 12), (66, -26), (6, -44), (-34, -50)], 27, 16)
    out = [("cut", limb(p, 22, 14)) for p in far] + [("cut", body), ("cut", thumb)]
    out += [_nail(p[-1], p[-2], 14) for p in far] + [_nail((-34, -50), (6, -44), 16)]
    out += [("line", [(40, 74), (90, 66), (128, 40)]), ("line", [(150, -20), (158, 14), (152, 48)])]
    return out + [("sleeve", strip([(470, 30), (320, 24), (190, 16)], 78, 62))]


def pinch():
    """Hand from above, thumb and first finger meeting at the origin."""
    out = []
    for p, w in [([(40, -170), (96, -118), (112, -50)], (18, 12)), ([(18, -176), (66, -100), (74, -20)], (20, 14)), ([(-4, -180), (34, -98), (36, -4)], (21, 15))]:
        out += [("cut", limb(p, *w)), _nail(p[-1], p[-2], w[1])]
    palm = blob([(-60, -290), (-72, -220), (-66, -150), (-30, -120), (24, -130), (54, -170), (56, -230), (44, -290)])
    ix = [(10, -160), (22, -88), (2, -18)]
    out += [("cut", _weld(palm, limb(ix, 23, 15))), _nail((2, -18), (22, -88), 15)]
    th = [(-46, -190), (-62, -96), (-18, -14)]
    out += [("cut", limb(th, 27, 16)), ("line", [(-30, -210), (-34, -170), (-28, -140)]), ("line", [(8, -92), (18, -88), (28, -92)])]
    return out + [("sleeve", strip([(0, -620), (-4, -430), (-8, -262)], 82, 66))]


def thumb_up():
    """Fist with the thumb raised, arm to the right."""
    arm = strip([(260, 34), (150, 22), (40, 8)], 50, 62)
    back = blob([(70, -70), (10, -82), (-50, -70), (-72, 0), (-60, 72), (0, 88), (76, 76)])
    th = [(18, -36), (4, -110), (-12, -196)]
    out = [("cut", _weld(arm, back, limb(th, 34, 21))), _nail(th[-1], th[-2], 21)]
    for y, x0, x1, w in [(-46, -88, 20, 22), (-6, -98, 24, 23), (35, -92, 20, 22), (71, -76, 12, 18)]:
        out.append(("cut", limb([(x1, y + 3), ((x0 + x1) / 2, y - 3), (x0, y)], w * 0.94, w)))
    out += [("line", [(-14, -108), (4, -104), (22, -108)]), ("line", [(48, -44), (60, 0), (50, 56)])]
    return out + [("sleeve", strip([(560, 60), (380, 46), (200, 26)], 84, 70))]


def point():
    """First finger out, the others folded. Points up."""
    ix = [(-34, -130), (-38, -230), (-36, -320)]
    palm = blob([(-54, 10), (-68, -70), (-62, -140), (-30, -168), (30, -160), (66, -130), (66, -60), (52, 10)])
    out = [("cut", _weld(palm, limb(ix, 22, 16), strip([(0, 150), (0, 60), (0, -30)], 44, 48))), _nail(ix[-1], ix[-2], 16)]
    for x, y0, y1, w in [(4, -178, -92, 20), (38, -168, -88, 19), (68, -148, -78, 16)]:
        out.append(("cut", limb([(x, y0), (x + 2, (y0 + y1) / 2), (x, y1)], w, w * 0.92)))
    out.append(("cut", limb([(-60, -40), (-34, -84), (20, -98)], 25, 17)))
    out += [("line", [(-52, -226), (-38, -221), (-24, -226)]), _nail((20, -98), (-34, -84), 17)]
    return out + [("sleeve", strip([(0, 420), (0, 240), (0, 80)], 78, 66))]


def draw(sheet, parts, color, sleeve, ink="#3a1d12", nail="#ffe3cf", x=0, y=0, rot=0, s=1.0, flip=False, cuff=None, stripes=None):
    for kind, g in parts:
        if kind == "line":
            l = place(LineString(g), x, y, rot, s, flip)
            sheet.crayon(list(l.coords), ink, 4.2 * max(s, 0.75), 0.62)
            continue
        g = place(g, x, y, rot, s, flip)
        if kind == "nail":
            sheet.rub(g, nail, 0.85)
        elif kind == "sleeve":
            cut = sheet.piece(g, sleeve, lift=1.15)
            if stripes:
                sheet.hatch(cut, stripes, gap=26 * s, angle=rot + (8 if not flip else -8), width=7 * s, press=0.62)
        else:
            sheet.piece(g, color, tol=2.0, wob=0.8, lift=0.75)
