"""Draws the 13 book covers. Usage: npm run covers -- [id ...]"""
import sys
from multiprocessing import Pool

from shapely import affinity
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union

import hands as H
from collage import ROOT, Sheet, blob, ellipse, limb, place, smooth, strip

CREAM, INK = "#f6ecd6", "#17151a"
CLAY, TAN, BROWN, ROSE, DEEP = "#d98a5f", "#eab98d", "#8a4f33", "#f0a58f", "#5c3324"


def takaful_web():
    s = Sheet("#0f9f68", 3, 12)
    s.piece(blob([(-60, 800), (120, 742), (330, 764), (540, 734), (790, 780), (790, 1040), (-60, 1040)]), "#0b3d2c", lift=1.2)
    house = Polygon([(268, 800), (264, 640), (360, 560), (458, 644), (454, 802)])
    s.piece(house, "#f4c542")
    s.piece(Polygon([(246, 652), (358, 548), (476, 654), (458, 672), (359, 584), (262, 672)]), "#d5432c", lift=0.6)
    s.piece(box(338, 712, 386, 803), "#7a2a1c", lift=0.4)
    s.piece(box(286, 672, 326, 712), CREAM, lift=0.4)
    s.crayon([(306, 672), (306, 712)], INK, 4); s.crayon([(286, 692), (326, 692)], INK, 4)
    s.piece(box(400, 672, 438, 710), CREAM, lift=0.4)
    s.crayon([(419, 672), (419, 710)], INK, 4); s.crayon([(400, 691), (438, 691)], INK, 4)
    H.draw(s, H.together(), BROWN, "#f08fa6", x=66, y=690, rot=38, s=1.12, stripes="#c8456a")
    H.draw(s, H.together(), TAN, "#2f57c9", x=654, y=690, rot=-38, s=1.12, flip=True, stripes="#9fc0ff")
    s.title("Takaful", 148, 46, 166, CREAM)
    s.title("Web", 148, 46, 292, CREAM)
    s.sign(250, 905, CREAM)
    return s


def takaful_dashboard():
    s = Sheet("#10392c", 5, 70)
    cards = [(-17, 330, 560, "#e9d8b4"), (9, 380, 520, "#f3a53c"), (-6, 330, 590, "#cfe3d6"), (13, 390, 610, CREAM)]
    for r, x, y, c in cards:
        g = affinity.rotate(box(x - 190, y - 130, x + 190, y + 130), r)
        s.piece(g, c, lift=1.1)
        for i, w in enumerate((210, 290, 250)):
            a = affinity.rotate(LineString([(x - 160, y - 70 + i * 50), (x - 160 + w, y - 72 + i * 50)]), r, origin=(x, y))
            s.crayon(list(a.coords), "#6d6a5c", 6, 0.55, curve=False)
    x, y, r = 330, 640, -5
    top = affinity.rotate(box(x - 205, y - 135, x + 205, y + 135), r)
    s.piece(top, "#19c98a", lift=1.6)
    s.piece(affinity.rotate(ellipse(x - 140, y - 62, 34), r, origin=(x, y)), "#f0bb2f", lift=0.4)
    for i, w in enumerate((200, 300, 240)):
        a = affinity.rotate(LineString([(x - 90 if i == 0 else x - 170, y - 66 + i * 56), (x - 90 + w * 0.8 if i == 0 else x - 170 + w, y - 68 + i * 56)]), r, origin=(x, y))
        s.crayon(list(a.coords), "#0a2c20", 9, 0.8, curve=False)
    H.draw(s, H.point(), CLAY, "#f3a53c", x=640, y=930, rot=-42, s=1.02, stripes="#b4521f")
    s.title("Takaful", 148, 46, 166, CREAM)
    s.write("Dashboard", 98, 50, 262, "#35dba0", fat=1.6)
    s.sign(48, 905, CREAM)
    return s


def ic_streaming():
    s = Sheet("#f7b80f", 7, -14)
    s.dy = -168
    tv = affinity.rotate(box(64, 300, 656, 690), -2.5)
    s.piece(limb([(250, 660), (205, 800)], 13, 10, False), "#5b2f1c", lift=1.2)
    s.piece(limb([(470, 650), (520, 790)], 13, 10, False), "#5b2f1c", lift=1.2)
    s.piece(limb([(330, 300), (250, 236)], 6, 5, False), INK); s.piece(limb([(370, 300), (470, 220)], 6, 5, False), INK)
    s.piece(ellipse(250, 234, 14), "#d5432c", lift=0.6); s.piece(ellipse(470, 218, 14), "#d5432c", lift=0.6)
    s.piece(tv, INK, lift=1.7)
    s.piece(affinity.rotate(box(96, 330, 544, 660), -2.5), "#e2512f", lift=0.4)
    s.piece(blob([(96, 590), (200, 520), (300, 560), (400, 500), (538, 548), (542, 648), (106, 670)]).intersection(affinity.rotate(box(96, 330, 544, 660), -2.5)), "#8c2338", lift=0.4)
    s.piece(ellipse(420, 430, 46), "#ffd76a", lift=0.4)
    s.piece(Polygon([(258, 404), (264, 596), (420, 494)]), CREAM, lift=1.1)
    s.piece(ellipse(600, 380, 22), "#f7b80f", lift=0.5); s.piece(ellipse(602, 446, 22), "#f7b80f", lift=0.5)
    for i in range(4):
        s.crayon([(582, 520 + i * 26), (624, 518 + i * 26)], "#cfc6b2", 5, 0.7)
    s.title("IC", 128, 46, 146, INK)
    H.draw(s, H.point(), CLAY, "#2f57c9", x=748, y=792, rot=-24, s=1.02, stripes="#a9c4ff")
    s.dy = 0
    s.title("IC", 150, 44, 772, INK)
    s.title("Streaming", 104, 44, 868, INK)
    s.write("Mondher Hentati", 42, 226, 752, INK, "pen", 1.05, 0.55, rot=-2)
    return s


def nexumus():
    s = Sheet("#1f2c63", 11, 84)
    s.piece(blob([(-60, 850), (200, 826), (480, 842), (800, 820), (800, 1040), (-60, 1040)]), "#0f1738", lift=1.0)
    H.draw(s, H.spread(), ROSE, "#3f63ff", x=362, y=800, rot=0, s=1.16, stripes="#b9c6ff")
    s.piece(affinity.rotate(box(150, 398, 590, 446), 1.2), CREAM, lift=1.3)
    s.piece(Polygon([(118, 404), (366, 262), (622, 408)]), CREAM, lift=1.5)
    s.piece(Polygon([(210, 384), (366, 296), (524, 388)]), "#e9dcc0", lift=0.4)
    s.piece(ellipse(367, 350, 26), "#e2512f", lift=0.5)
    s.title("Nexumus", 121, 44, 168, CREAM)
    s.sign(46, 905, CREAM)
    return s


def mergers_united():
    s = Sheet("#2b43d6", 13, 24)
    s.dy = -262
    L, R = "#f6ecd6", "#ef7a4c"
    lf = [352, 470, 588, 706]
    rf = [411, 529, 647, 760]
    # Arms and palms first, then the fingers woven one over the other.
    s.piece(strip([(-60, 640), (60, 590), (150, 550)], 118, 108), L, lift=1.2)
    s.piece(blob([(60, 380), (190, 330), (250, 360), (262, 540), (236, 720), (150, 752), (50, 700)]), L, lift=1.0)
    s.piece(strip([(790, 520), (660, 556), (570, 584)], 118, 108), R, lift=1.2)
    s.piece(blob([(660, 400), (540, 382), (474, 410), (460, 600), (490, 780), (580, 796), (680, 740)]), R, lift=1.0)
    for i in range(4):
        s.piece(limb([(200, lf[i] + 6), (330, lf[i] - 4), (486 - 24 * (i == 3), lf[i] + 4)], 33, 28), L, lift=1.1)
        s.rub(ellipse(488 - 24 * (i == 3), lf[i] + 3, 17, 14), "#ef7a4c", 0.55)
        s.crayon([(330, lf[i] - 18), (337, lf[i] - 4), (331, lf[i] + 12)], "#8a4f33", 4, 0.6)
        s.piece(limb([(520, rf[i] - 6), (390, rf[i] + 4), (232 + 24 * (i == 3), rf[i])], 33 - 4 * (i == 3), 28 - 3 * (i == 3)), R, lift=1.1)
        s.rub(ellipse(232 + 24 * (i == 3), rf[i], 17, 14), CREAM, 0.6)
        s.crayon([(396, rf[i] - 14), (390, rf[i]), (397, rf[i] + 15)], "#7a2a1c", 4, 0.6)
    s.piece(strip([(-60, 660), (0, 630), (66, 602)], 136, 126), INK, lift=1.3)
    s.piece(strip([(790, 506), (720, 528), (650, 550)], 136, 126), "#f4c542", lift=1.3)
    s.dy = 0
    s.title("Mergers", 132, 44, 716, CREAM)
    s.title("United", 132, 44, 832, CREAM)
    s.sign(46, 910, CREAM)
    return s


def boxes(s, x, y, w, h, r, c="#c98f52", tape="#efd9a8"):
    b = affinity.rotate(box(x, y, x + w, y + h), r)
    s.piece(b, c, lift=1.2)
    s.piece(affinity.rotate(box(x + w * 0.42, y, x + w * 0.58, y + h * 0.42), r, origin=(x + w / 2, y + h / 2)), tape, lift=0.3)
    return b


def hezli_app():
    s = Sheet("#ffc61a", 17, 8)
    s.piece(ellipse(520, 400, 104), "#ea5a2a", lift=0.8)
    s.piece(blob([(-80, 470), (120, 420), (300, 446), (520, 410), (800, 450), (800, 1040), (-80, 1040)]), "#f0a51c", lift=0.9)
    s.piece(blob([(-80, 640), (60, 560), (200, 566), (330, 640), (300, 1060), (-80, 1060)]), "#5c9a4e", lift=0.8)
    s.piece(Polygon([(470, 424), (506, 422), (552, 540), (640, 700), (800, 900), (800, 1010), (150, 1010), (330, 760), (430, 580)]), "#2a2630", lift=1.0)
    for a, b, w in [((489, 440), (490, 462), 5), ((492, 490), (493, 524), 7), ((494, 868), (494, 940), 17)]:
        s.crayon([a, b], CREAM, w, 1, curve=False)
    H.draw(s, H.thumb_up(), CLAY, "#2f57c9", x=330, y=640, rot=-6, s=1.22, stripes="#a9c4ff")
    s.title("Hezli", 176, 44, 184, INK)
    s.write("Mobile app", 78, 52, 262, INK, fat=1.4)
    s.sign(30, 912, CREAM, 36)
    return s


def hezli_dashboard():
    s = Sheet("#25222e", 19, 100)
    s.piece(blob([(-60, 330), (200, 300), (520, 310), (790, 286), (790, 470), (-60, 480)]), "#39618f", lift=0.8)
    s.piece(ellipse(560, 344, 40), "#ffd76a", lift=0.5)
    s.piece(blob([(-60, 420), (220, 396), (460, 420), (790, 390), (790, 1040), (-60, 1040)]), "#4a2c22", lift=1.2)
    ring = ellipse(360, 690, 246, 238).difference(ellipse(360, 690, 192, 184))
    s.piece(limb([(360, 690), (360, 900)], 28, 24, False), INK, lift=1.2)
    s.piece(limb([(150, 668), (360, 690), (570, 668)], 24, 24), INK, lift=1.0)
    s.piece(ring, "#ffc61a", lift=1.8)
    s.piece(ellipse(360, 690, 66), "#ffc61a", lift=1.0)
    s.write("H", 90, 336, 718, INK, fat=2)
    for flip in (False, True):
        m = (lambda x: 720 - x) if flip else (lambda x: x)
        col = TAN
        s.piece(strip([(m(-40), 960), (m(40), 800), (m(104), 660)], 62, 52), col, lift=1.0)
        s.piece(blob([(m(60), 610), (m(110), 566), (m(170), 580), (m(176), 660), (m(130), 720), (m(66), 700)]), col, lift=0.8)
        for i, (x, y) in enumerate([(126, 556), (102, 592), (88, 632), (88, 672)]):
            s.piece(limb([(m(x - 6), y + 6), (m(x + 40), y + 4), (m(x + 66), y + 18)], 21, 17), col, lift=0.8)
        s.piece(limb([(m(96), 700), (m(160), 716), (m(196), 690)], 22, 17), col, lift=0.8)
        s.piece(strip([(m(-80), 1040), (m(-10), 900), (m(40), 800)], 88, 76), "#d5432c", lift=1.2)
    s.title("Hezli", 176, 44, 184, "#ffc61a")
    s.write("Dashboard", 78, 52, 262, CREAM, fat=1.4)
    s.sign(450, 262, "#ffc61a", 40)
    return s


def hezli_website():
    s = Sheet("#f1e4c8", 23, 4)
    s.piece(blob([(-60, 800), (300, 780), (790, 806), (790, 1040), (-60, 1040)]), "#ffc61a", lift=0.9)
    # Things sticking out of the top box.
    s.piece(limb([(452, 330), (470, 430)], 8, 8, False), INK)
    s.piece(Polygon([(398, 340), (424, 262), (488, 256), (530, 330)]), "#e2512f", lift=0.8)
    for a in ([(300, 430), (270, 350), (214, 318)], [(306, 430), (300, 340), (322, 280)], [(312, 430), (340, 370), (386, 356)]):
        s.piece(strip(a, 5, 5), "#2c6b43", lift=0.4)
        e = a[-1]
        s.piece(affinity.rotate(ellipse(e[0], e[1], 44, 19), {214: 30, 322: -65, 386: -14}[e[0]]), "#3d8a55", lift=0.7)
    boxes(s, 236, 408, 262, 168, 3)
    boxes(s, 180, 566, 372, 226, -2, "#b97b3f")
    s.crayon([(236, 716), (236, 690), (258, 664), (280, 690), (280, 716), (236, 716)], "#5b2f1c", 5, curve=False)
    s.crayon([(320, 740), (440, 734)], "#5b2f1c", 5); s.crayon([(322, 716), (404, 712)], "#5b2f1c", 5)
    for flip, c, sl in ((False, BROWN, "#2f57c9"), (True, ROSE, "#17151a")):
        m = (lambda x: 720 - x) if flip else (lambda x: x)
        s.piece(strip([(m(-60), 940), (m(40), 860), (m(150), 800)], 50, 46), c, lift=1.2)
        s.piece(blob([(m(110), 770), (m(170), 742), (m(230), 760), (m(240), 810), (m(180), 846), (m(120), 838)]), c, lift=0.8)
        for i in range(4):
            s.piece(limb([(m(190 + i * 4), 768 + i * 20), (m(250), 764 + i * 21), (m(304 - i * 8), 770 + i * 20)], 14, 12), c, lift=0.7)
        s.piece(limb([(m(150), 780), (m(168), 716), (m(204), 668)], 24, 15), c, lift=0.8)
        s.piece(strip([(m(-90), 1000), (m(0), 906), (m(78), 850)], 72, 64), sl, lift=1.2)
    s.title("Hezli", 176, 44, 184, INK)
    s.write("Website", 78, 52, 258, "#d5432c", fat=1.4)
    s.sign(236, 925, INK)
    return s


def rightgive():
    s = Sheet("#cfd84a", 29, -30)
    s.piece(ellipse(372, 590, 216, 212), "#eef0b0", lift=0.5)
    H.draw(s, H.pinch(), DEEP, "#e2512f", x=462, y=476, rot=24, s=1.05, stripes="#ffc3a6")
    s.piece(ellipse(446, 512, 58), "#f0a91f", lift=1.3)
    s.piece(ellipse(446, 512, 42), "#ffcf4d", lift=0.3)
    s.crayon([(464, 494), (450, 484), (437, 496), (441, 514), (436, 534)], "#5b2f1c", 7, 1); s.crayon([(430, 536), (446, 532), (466, 535)], "#5b2f1c", 7, 1); s.crayon([(430, 512), (456, 511)], "#5b2f1c", 6, 1)
    H.draw(s, H.cupped(), TAN, "#0c7a47", x=330, y=726, rot=-4, s=1.12, stripes="#8fd9a8")
    for a, b in [((388, 590), (382, 636)), ((432, 598), (430, 650)), ((478, 592), (482, 634))]:
        s.crayon([a, b], "#0c5a36", 7, 0.9, curve=False)
    s.title("Right", 146, 44, 166, "#0b3f2b")
    s.title("Give", 146, 44, 290, "#0b3f2b")
    s.sign(46, 905, "#0b3f2b")
    return s


def ic_mobile():
    s = Sheet("#33214a", 31, 60)
    s.piece(strip([(470, 1040), (440, 900), (400, 760)], 104, 92), CLAY, lift=1.2)
    s.piece(blob([(210, 560), (260, 470), (500, 470), (560, 600), (530, 780), (400, 850), (260, 790)]), CLAY)
    ph = affinity.rotate(box(208, 296, 498, 786).buffer(-26).buffer(26), 5)
    s.piece(ph, INK, lift=1.8)
    sc = affinity.rotate(box(226, 316, 480, 766).buffer(-14).buffer(14), 5, origin=(353, 541))
    s.piece(sc, "#25406f", lift=0.3)
    s.piece(blob([(180, 560), (300, 520), (420, 560), (540, 520), (540, 820), (180, 820)]).intersection(sc), "#e2703a", lift=0.5)
    s.piece(blob([(180, 640), (300, 610), (420, 650), (540, 610), (540, 820), (180, 820)]).intersection(sc), "#f7b80f", lift=0.5)
    s.piece(ellipse(374, 436, 56).difference(ellipse(398, 424, 50)), CREAM, lift=0.6)
    for x, y in [(280, 390), (444, 372), (292, 470), (452, 494)]:
        s.crayon([(x - 7, y), (x + 7, y)], CREAM, 4, 1); s.crayon([(x, y - 7), (x, y + 7)], CREAM, 4, 1)
    dome = unary_union([box(292, 676, 412, 800), ellipse(352, 676, 58, 62), limb([(352, 620), (352, 594)], 4, 3, False), box(430, 610, 448, 800), Polygon([(424, 612), (439, 582), (454, 612)])]).intersection(sc)
    s.piece(dome, "#33214a", lift=0.5)
    for i, (y, l) in enumerate([(500, 60), (560, 74), (622, 70), (680, 54)]):
        s.piece(limb([(566, y + 26), (520, y + 8), (506 - l * 0.6, y)], 25, 20), CLAY, lift=1.1)
        s.rub(ellipse(500 - l * 0.6, y, 13, 11), "#ffe3cf", 0.85)
    s.piece(limb([(250, 800), (186, 700), (214, 596), (262, 548)], 36, 21), CLAY, lift=1.2)
    s.rub(ellipse(268, 542, 15, 12, -45), "#ffe3cf", 0.85)
    s.crayon([(180, 668), (196, 676), (214, 676)], "#7a3a22", 4, 0.6)
    s.piece(strip([(500, 1090), (470, 960), (446, 880)], 136, 122), "#f7b80f", lift=1.3)
    s.title("IC", 128, 44, 146, "#f7b80f")
    s.write("Mobile app", 94, 230, 138, CREAM, fat=1.8)
    s.sign(46, 905, CREAM)
    return s


def sheelni():
    s = Sheet("#ee7a22", 37, 16)
    for p in ([(60, 420), (150, 400), (230, 420)], [(520, 340), (600, 322), (680, 344)], [(480, 380), (540, 370), (600, 384)]):
        s.crayon(p, "#ffd9a8", 9, 0.8)
    H.draw(s, H.cupped(), DEEP, "#15356a", x=350, y=728, rot=-3, s=1.5, stripes="#8fb4ee")
    # Lorry standing on the palm.
    s.piece(box(150, 470, 420, 652), CREAM, lift=1.3)
    s.piece(Polygon([(424, 652), (424, 530), (500, 526), (544, 590), (546, 652)]), "#15356a", lift=1.2)
    s.piece(Polygon([(446, 588), (446, 548), (490, 546), (518, 588)]), "#bfe0ee", lift=0.4)
    s.piece(box(140, 648, 552, 670), INK, lift=0.8)
    for x in (218, 470):
        s.piece(ellipse(x, 676, 38), INK, lift=0.9); s.piece(ellipse(x, 676, 16), "#e9dcc0", lift=0.4)
    s.crayon([(180, 610), (240, 540), (300, 590), (386, 510)], "#e2512f", 12, 0.9)
    s.crayon([(352, 506), (388, 508), (384, 546)], "#e2512f", 12, 0.9, curve=False)
    s.title("Sheelni", 146, 44, 176, "#15356a")
    s.sign(46, 905, CREAM)
    return s


def true_gaming():
    s = Sheet("#d8362f", 41, -18)
    for flip, c, sl in ((False, TAN, "#2f57c9"), (True, TAN, "#2f57c9")):
        m = (lambda x: 720 - x) if flip else (lambda x: x)
        s.piece(strip([(m(20), 1010), (m(96), 860), (m(150), 730)], 74, 66), c, lift=1.2)
        for i in range(3):
            s.piece(limb([(m(150), 560 + i * 44), (m(92), 566 + i * 46), (m(74 + i * 6), 600 + i * 46)], 26, 22), c, lift=0.8)
    pad = blob([(150, 482), (250, 470), (360, 486), (470, 470), (572, 482), (640, 580), (662, 720), (610, 776), (540, 742), (470, 668), (360, 654), (250, 668), (180, 742), (110, 776), (58, 720), (82, 580)])
    s.piece(pad, INK, lift=1.8)
    s.piece(unary_union([box(172, 536, 204, 640), box(136, 572, 240, 604)]), CREAM, lift=0.7)
    for x, y, c in [(536, 536, "#f7b80f"), (582, 580, "#19c98a"), (536, 624, "#5b8cff"), (490, 580, "#ef7a4c")]:
        s.piece(ellipse(x, y, 23), c, lift=0.7)
    s.crayon([(326, 560), (352, 556)], "#cfc6b2", 9, 0.9); s.crayon([(372, 556), (398, 560)], "#cfc6b2", 9, 0.9)
    for flip in (False, True):
        m = (lambda x: 720 - x) if flip else (lambda x: x)
        s.piece(limb([(m(96), 850), (m(110), 740), (m(168), 660), (m(206), 622)], 46, 24), TAN, lift=1.2)
        s.rub(ellipse(m(211), 616, 17, 14), "#ffe9d6", 0.85)
        s.crayon([(m(138), 676), (m(156), 690), (m(176), 694)], "#7a3a22", 4, 0.6)
        s.piece(strip([(m(-10), 1080), (m(46), 950), (m(80), 872)], 100, 88), "#f7b80f", lift=1.3)
        s.crayon([(m(-30), 890), (m(60), 930), (m(160), 916)], "#d8362f", 10, 0.7)
    s.crayon([(330, 470), (300, 400), (380, 372), (352, 316)], INK, 9, 1.0)
    s.title("True", 150, 44, 170, CREAM)
    s.title("Gaming", 150, 44, 298, CREAM)
    s.sign(246, 915, CREAM)
    return s


def forwardly():
    s = Sheet("#3f86e8", 43, 20)
    s.piece(blob([(-40, 470), (60, 400), (150, 420), (220, 380), (320, 440), (300, 500), (40, 520)]), "#d9e8fa", lift=0.8)
    H.draw(s, H.pinch(), BROWN, "#f7b80f", x=292, y=690, rot=-128, s=1.05, stripes="#d8362f")
    # The plane, folded from two sheets.
    s.piece(Polygon([(230, 700), (668, 372), (420, 742)]), "#e4dcc8", lift=1.3)
    s.piece(Polygon([(226, 560), (668, 372), (330, 640)]), CREAM, lift=1.2)
    s.piece(Polygon([(330, 640), (668, 372), (300, 742)]), "#bfb49b", lift=0.5)
    for i in range(3):
        s.crayon([(300 + i * 30, 575 + i * 10), (420 + i * 36, 505 + i * 12)], "#3f63c9", 4, 0.6)
    s.title("4Wardly", 136, 44, 170, CREAM)
    s.sign(420, 905, CREAM)
    return s


def with_claude():
    """Section picture: my hand and an orange paper hand build one page together."""
    s = Sheet("#20483d", 53, 28)
    s.piece(affinity.rotate(box(96, 214, 624, 700), -2), CREAM, lift=1.7)
    s.piece(affinity.rotate(box(96, 214, 624, 268), -2, origin=(360, 457)), INK, lift=0.5)
    for i, c in enumerate(("#e2512f", "#f7b80f", "#19c98a")):
        s.piece(ellipse(124 + i * 34, 250 - i * 1.2, 11), c, lift=0.3)
    s.piece(affinity.rotate(box(134, 306, 372, 344), -2), "#e2512f", lift=0.5)
    for i, w in enumerate((226, 196, 214)):
        s.crayon([(138, 380 + i * 28), (138 + w, 372 + i * 28)], "#6d6a5c", 8, 0.8)
    s.piece(affinity.rotate(box(150, 512, 330, 652), -3), "#f7b80f", lift=0.6)
    s.piece(blob([(150, 610), (200, 560), (250, 596), (290, 566), (330, 604), (330, 650), (156, 654)]), "#3d8a55", lift=0.5)
    # The block being set in place, and the pencil that drew its outline.
    s.crayon([(404, 318), (582, 310), (592, 474), (412, 482), (404, 318)], "#2f57c9", 6, 0.9, curve=False)
    s.piece(affinity.rotate(box(416, 332, 578, 466), 6), "#2f57c9", lift=1.6)
    s.piece(ellipse(500, 398, 34), "#f0a58f", lift=0.5)
    H.draw(s, H.pinch(), "#ee7a3f", INK, ink="#7a2a1c", nail="#ffd9bd", x=566, y=350, rot=28, s=1.02)
    s.piece(limb([(330, 640), (420, 800)], 13, 13, False), "#f4c542", lift=1.2)
    s.piece(Polygon([(318, 647), (342, 633), (316, 610)]), "#eab98d", lift=0.4)
    s.rub(ellipse(320, 617, 6), INK, 1.2)
    H.draw(s, H.pinch(), TAN, "#2f57c9", x=372, y=726, rot=-150, s=1.02, stripes="#a9c4ff")
    return s


COVERS = {
    "takaful-web": takaful_web, "takaful-dashboard": takaful_dashboard, "ic-streaming": ic_streaming, "ic-mobile": ic_mobile,
    "rightgive": rightgive, "nexumus": nexumus, "mergers-united": mergers_united, "hezli-app": hezli_app,
    "hezli-dashboard": hezli_dashboard, "hezli-website": hezli_website, "sheelni": sheelni, "true-gaming": true_gaming, "4wardly": forwardly,
}


def render(name):
    if name == "with-claude":
        with_claude().save(ROOT / "public/with-claude.webp")
        return name
    COVERS[name]().save(ROOT / f"public/covers/{name}.webp")
    return name


if __name__ == "__main__":
    names = sys.argv[1:] or [*COVERS, "with-claude"]
    with Pool(4) as pool:
        for n in pool.imap_unordered(render, names):
            print(n)
