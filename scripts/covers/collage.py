"""A small cut-paper collage kit: painted paper, scissor cuts, crayon and hands.

Everything is drawn on a 720 x 955 sheet and rendered at twice that size.
"""
import math
from pathlib import Path

import numpy as np
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
from shapely import affinity
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union

W, H, S = 720, 955, 2
ROOT = Path(__file__).resolve().parents[2]
FONTS = {
    "cut": "archivo-black/files/archivo-black-latin-400-normal.woff2",
    "pen": "reenie-beanie/files/reenie-beanie-latin-400-normal.woff2",
    "crayon": "gaegu/files/gaegu-latin-700-normal.woff2",
}
_fonts = {}


def rgb(c):
    c = c.lstrip("#")
    return np.array([int(c[i : i + 2], 16) for i in (0, 2, 4)], float)


def polys(g):
    if g.is_empty:
        return []
    if g.geom_type == "Polygon":
        return [g]
    return [p for p in g.geoms if p.geom_type == "Polygon"]


def smooth(pts, n=14):
    """Catmull-Rom through the points."""
    p = np.array(pts, float)
    if len(p) < 3:
        return p
    q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for i in range(1, len(q) - 2):
        for t in np.linspace(0, 1, n, endpoint=False):
            a, b, c, d = q[i - 1 : i + 3]
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3))
    return np.array(out + [p[-1]])


class Sheet:
    def __init__(self, color, seed=1, streak=20):
        self.r = np.random.default_rng(seed)
        self.h, self.w = H * S, W * S
        # One sheet of noise, reused with random offsets so every scrap differs.
        n = self.r.normal(size=(self.h, self.w))
        fibre = gaussian_filter(n, 0.8)
        self.grain = fibre / fibre.std()
        tooth = gaussian_filter(self.r.normal(size=(self.h, self.w)), 1.35)
        self.tooth = tooth / tooth.std()
        blot = zoom(gaussian_filter(self.r.normal(size=(self.h // 8 + 2, self.w // 8 + 2)), 9), 8, order=1)[: self.h, : self.w]
        self.blot = blot / blot.std()
        br = gaussian_filter(self.r.normal(size=(self.h, self.h)), (3.2, 150))
        br += 0.6 * gaussian_filter(self.r.normal(size=(self.h, self.h)), (1.3, 90)) * 2
        self.brush = br / br.std()
        self.dy = 0  # moves everything drawn from here on
        self.img = self.paint(color, (0, 0, self.w, self.h), streak, 1.0)

    # ---------- paper ----------
    def _tile(self, a, x0, y0, w, h):
        oy, ox = self.r.integers(0, 400, 2)
        # Mirror at the ends, so no seam shows.
        fold = lambda i, n: n - 1 - np.abs(i % (2 * n) - n + 0.5).astype(int)
        return np.take(np.take(a, fold(np.arange(h) + y0 + oy, a.shape[0]), 0), fold(np.arange(w) + x0 + ox, a.shape[1]), 1)

    def paint(self, color, bb, angle, strength=1.0):
        x0, y0, x1, y1 = bb
        w, h = x1 - x0, y1 - y0
        a = math.radians(angle)
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        o = self.r.integers(0, 1500, 2)
        u = xx * math.cos(a) + yy * math.sin(a) + o[0]
        v = -xx * math.sin(a) + yy * math.cos(a) + o[1]
        streak = map_coordinates(self.brush, [v, u], order=1, mode="mirror")
        m = 1 + strength * (0.026 * streak + 0.026 * self._tile(self.blot, x0, y0, w, h) + 0.022 * self._tile(self.grain, x0, y0, w, h))
        base = rgb(color)
        out = base[None, None] * m[..., None]
        # Gouache is never one hue: warm and cool drift with the brush.
        drift = 3.2 * strength * self._tile(self.blot, x0, y0, w, h)
        out[..., 0] += drift
        out[..., 2] -= drift
        if base.mean() < 60:  # dark paper still has to show its brushwork
            out += (5 * strength * streak + 3.5 * self._tile(self.grain, x0, y0, w, h))[..., None]
        return np.clip(out, 0, 255)

    def mask(self, geom, pad=40):
        if self.dy:
            geom = affinity.translate(geom, 0, self.dy)
        x0, y0, x1, y1 = geom.bounds
        bb = [max(0, int(x0 * S) - pad), max(0, int(y0 * S) - pad), min(self.w, int(x1 * S) + pad), min(self.h, int(y1 * S) + pad)]
        if bb[2] <= bb[0] or bb[3] <= bb[1]:
            return None, None
        k = 2
        im = Image.new("L", ((bb[2] - bb[0]) * k, (bb[3] - bb[1]) * k), 0)
        d = ImageDraw.Draw(im)
        f = lambda ring: [((x * S - bb[0]) * k, (y * S - bb[1]) * k) for x, y in ring.coords]
        for p in polys(geom):
            layer = Image.new("L", im.size, 0)
            ld = ImageDraw.Draw(layer)
            ld.polygon(f(p.exterior), fill=255)
            for hole in p.interiors:
                ld.polygon(f(hole), fill=0)
            im.paste(255, (0, 0), layer)
        im = im.resize((im.width // k, im.height // k), Image.LANCZOS)
        return np.asarray(im, float) / 255, bb

    def cut(self, geom, tol=2.2, wob=0.9, step=46):
        """Turn a clean shape into one cut with scissors: short straight snips, slightly off."""
        out = []
        for p in polys(geom):
            def ring(c):
                q = np.array(LineString(c).simplify(tol).coords)[:-1]
                pts = []
                for i in range(len(q)):
                    a, b = q[i], q[(i + 1) % len(q)]
                    n = max(1, int(np.hypot(*(b - a)) / step))
                    for t in range(n):
                        pts.append(a + (b - a) * t / n + self.r.normal(0, wob, 2))
                return pts
            e = ring(p.exterior.coords)
            if len(e) < 3:
                continue
            holes = [h for h in (ring(i.coords) for i in p.interiors) if len(h) > 2]
            out.append(Polygon(e, holes).buffer(0))
        return unary_union(out)

    def piece(self, geom, color, tol=2.2, wob=0.9, lift=1.0, angle=None, strength=1.0, raw=False):
        """Glue a scrap of painted paper on the sheet."""
        g = geom if raw else self.cut(geom, tol, wob)
        m, bb = self.mask(g)
        if m is None:
            return g
        x0, y0, x1, y1 = bb
        reg = self.img[y0:y1, x0:x1]
        sh = np.zeros_like(m)
        for dx, dy, bl, al in ((3 * lift, 5 * lift, 2.2 * lift, 0.34), (7 * lift, 13 * lift, 11 * lift, 0.26)):
            s = gaussian_filter(_shift(m, int(dx), int(dy)), bl)
            sh = 1 - (1 - sh) * (1 - s * al)
        reg *= (1 - sh * (1 - m))[..., None] * np.array([1, 0.985, 0.97]) ** (sh * (1 - m))[..., None]
        tex = self.paint(color, bb, self.r.uniform(-60, 60) if angle is None else angle, strength)
        # The cut edge catches light on one side and falls dark on the other.
        up = np.clip(m - _shift(m, 2, 2), 0, 1)
        dn = np.clip(m - _shift(m, -2, -2), 0, 1)
        tex = tex + (255 - tex) * (up * 0.42)[..., None]
        tex = tex * (1 - dn * 0.20)[..., None]
        reg[:] = reg * (1 - m[..., None]) + tex * m[..., None]
        return g

    # ---------- crayon ----------
    def crayon(self, pts, color, width=5, press=0.75, clip=None, wob=1.3, curve=True, passes=2):
        p = smooth(pts) if curve else np.array(pts, float)
        for k in range(passes):
            n = len(p)
            jit = gaussian_filter(self.r.normal(size=(n, 2)), (max(1, n / 14), 0))
            jit = jit / (jit.std() + 1e-6) * wob
            g = LineString(p + jit).buffer(width / 2 * self.r.uniform(0.8, 1.1))
            self.rub(g, color, press * (1 if k == 0 else 0.7), clip)

    def rub(self, geom, color, press=0.75, clip=None):
        """Crayon only catches the raised tooth of the paper."""
        if clip is not None:
            geom = geom.intersection(clip)
            if geom.is_empty:
                return
        m, bb = self.mask(geom, 8)
        if m is None:
            return
        x0, y0, x1, y1 = bb
        t = self.tooth[y0:y1, x0:x1] * 0.7 + self.grain[y0:y1, x0:x1] * 0.45
        a = gaussian_filter(m, 1.1) * np.clip(0.30 * press + (t + press * 2.4 - 0.7) * 0.55, 0, 1) * 0.95
        self.img[y0:y1, x0:x1] = self.img[y0:y1, x0:x1] * (1 - a[..., None]) + rgb(color) * a[..., None]

    def hatch(self, geom, color, gap=9, angle=55, width=3.4, press=0.5):
        x0, y0, x1, y1 = geom.bounds
        c = ((x0 + x1) / 2, (y0 + y1) / 2)
        d = math.hypot(x1 - x0, y1 - y0) / 2 + 8
        zig = []
        y = -d
        while y < d:
            zig += [(-d, y + self.r.normal(0, 1.5)), (d, y + gap / 2 + self.r.normal(0, 1.5))]
            y += gap
        l = affinity.translate(affinity.rotate(LineString(zig), angle, origin=(0, 0)), *c)
        self.rub(l.buffer(width / 2), color, press, clip=geom)

    # ---------- lettering ----------
    def glyphs(self, text, font, size, x, y, jig=0.0, track=0.0, cut=False):
        f = _fonts.get(font)
        if f is None:
            f = _fonts[font] = TTFont(ROOT / "node_modules/@fontsource" / FONTS[font])
        gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm
        k, out = size / upm, []
        for ch in text:
            name = cmap.get(ord(ch), "space")
            pen = DecomposingRecordingPen(gs)
            gs[name].draw(pen)
            g = _outline(pen.value)
            if not g.is_empty:
                g = affinity.scale(g, k, -k, origin=(0, 0))
                g = affinity.translate(g, x, y + self.r.normal(0, jig * size * 0.55))
                g = affinity.rotate(g, self.r.normal(0, jig * 75), origin="centroid")
                s = 1 + self.r.normal(0, jig * 0.9)
                g = affinity.scale(g, s, s, origin="centroid")
                out.append(g)
            x += gs[name].width * k * (1 + track)
        return out, x

    def title(self, text, size, x, y, color, jig=0.022, track=-0.012, lift=0.7, colors=None):
        """Letters snipped from paper, one by one."""
        gl, end = self.glyphs(text, "cut", size, x, y, jig, track)
        for i, g in enumerate(gl):
            c = colors[i % len(colors)] if colors else color
            self.piece(g, c, tol=size * 0.017, wob=size * 0.0062, lift=lift, angle=self.r.uniform(-40, 40))
        return end

    def write(self, text, size, x, y, color, font="crayon", press=0.95, fat=0.6, rot=0):
        gl, end = self.glyphs(text, font, size, x, y, 0.012)
        g = unary_union(gl).buffer(fat)
        self.rub(affinity.rotate(g, rot, origin=(x, y)) if rot else g, color, press)
        return end

    def sign(self, x, y, color, size=42):
        self.write("Mondher Hentati", size, x, y, color, "pen", 1.05, 0.55, rot=-2)

    def save(self, path):
        im = Image.fromarray(np.clip(self.img, 0, 255).astype("uint8"))
        im.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.1, 60, 0)).save(path, "WEBP", quality=76, method=6)


def _shift(m, dx, dy):
    """Move a mask; what enters at the border repeats the edge."""
    p = max(abs(dx), abs(dy))
    q = np.pad(m, p, mode="edge")
    return q[p - dy : q.shape[0] - p - dy, p - dx : q.shape[1] - p - dx]


def _outline(ops):
    rings, cur = [], []
    for op, a in ops:
        if op == "moveTo":
            cur = [a[0]]
        elif op == "lineTo":
            cur.append(a[0])
        elif op == "qCurveTo":
            pts = [cur[-1], *a]
            on = pts[0]
            off = pts[1:-1]
            for i, c in enumerate(off):
                e = pts[-1] if i == len(off) - 1 else ((c[0] + off[i + 1][0]) / 2, (c[1] + off[i + 1][1]) / 2)
                for t in np.linspace(0, 1, 9)[1:]:
                    cur.append(tuple((1 - t) ** 2 * on[j] + 2 * t * (1 - t) * c[j] + t * t * e[j] for j in (0, 1)))
                on = e
        elif op == "curveTo":
            p0, (p1, p2, p3) = cur[-1], a
            for t in np.linspace(0, 1, 12)[1:]:
                cur.append(tuple((1 - t) ** 3 * p0[j] + 3 * t * (1 - t) ** 2 * p1[j] + 3 * t * t * (1 - t) * p2[j] + t**3 * p3[j] for j in (0, 1)))
        elif op in ("closePath", "endPath") and len(cur) > 2:
            rings.append(Polygon(cur).buffer(0))
    g = Polygon()
    for r in sorted(rings, key=lambda r: -r.area):
        g = g.symmetric_difference(r)
    return g


# ---------- shapes ----------
def limb(pts, w0, w1=None, curve=True):
    """A tapered, round-ended strip: a finger, an arm."""
    w1 = w0 if w1 is None else w1
    p = smooth(pts, 6) if curve else np.array(pts, float)
    ws = np.linspace(w0, w1, len(p))
    c = [Point(*q).buffer(w) for q, w in zip(p, ws)]
    return unary_union([unary_union([c[i], c[i + 1]]).convex_hull for i in range(len(c) - 1)])


def strip(pts, w0, w1=None):
    """A flat-ended strip."""
    w1 = w0 if w1 is None else w1
    p = smooth(pts, 8)
    t = np.gradient(p, axis=0)
    n = np.stack([-t[:, 1], t[:, 0]], 1) / np.hypot(*t.T)[:, None]
    w = np.linspace(w0, w1, len(p))[:, None]
    return Polygon(np.vstack([p + n * w, (p - n * w)[::-1]])).buffer(0)


def blob(pts):
    p = np.array(pts, float)
    c = smooth(np.vstack([p[-1:], p, p[:2]]), 10)
    return Polygon(c[10:-10]).buffer(0)


def place(g, x=0, y=0, rot=0, s=1.0, flip=False):
    g = affinity.scale(g, -s if flip else s, s, origin=(0, 0))
    return affinity.translate(affinity.rotate(g, rot, origin=(0, 0)), x, y)


def ellipse(x, y, a, b=None, rot=0):
    return affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 40), a, b or a), rot), x, y)
