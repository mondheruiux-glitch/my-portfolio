"""Sets the titles on the 13 paintings in art/ and saves the book covers. Usage: npm run covers -- [id ...]"""
import io
import sys
from multiprocessing import Pool
from pathlib import Path

import numpy as np
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]
ART = Path(__file__).parent / "art"
W, H, S = 720, 955, 2  # Final size, drawn at twice that.
CREAM, INK, PINE, NAVY = "#fbf3df", "#1b1714", "#0d3b2a", "#122a52"
FONT = "young-serif"
LINING = ["lnum"]  # Full-height figures, for the 4 in 4Wardly.

# art: (zoom, centre x of the art, top of the art on the cover). Zoom 1 makes the art as wide as the cover.
COVERS = {
    "takaful-web": dict(art=(1.22, 0.5, 118), title=["Takaful", "Web"], color=CREAM),
    "takaful-dashboard": dict(art=(1.3, 0.5, 48), title=["Takaful"], sub="Dashboard", color=CREAM, accent="#4fd6a0"),
    "ic-streaming": dict(art=(1.16, 0.5, 146), title=["IC", "Streaming"], color=INK),
    "ic-mobile": dict(art=(1.34, 0.5, 20), title=["IC"], sub="Mobile app", color=CREAM, accent="#f5c65b"),
    "rightgive": dict(art=(1.3, 0.54, 60), title=["Right", "Give"], color=PINE),
    "nexumus": dict(art=(1.24, 0.53, 112), title=["Nexumus"], color=CREAM),
    "mergers-united": dict(art=(1.12, 0.5, 174), title=["Mergers", "United"], color=CREAM),
    "hezli-app": dict(art=(1.2, 0.53, 118), title=["Hezli"], sub="Mobile app", color=INK, accent="#a8281a"),
    "hezli-dashboard": dict(art=(1.12, 0.5, 174), title=["Hezli"], sub="Dashboard", color="#f7cf5e", accent=CREAM),
    "hezli-website": dict(art=(1.08, 0.5, 202), title=["Hezli"], sub="Website", color=INK, accent="#c0331f"),
    "sheelni": dict(art=(1.08, 0.505, 202), title=["Sheelni"], color=CREAM),
    "true-gaming": dict(art=(1.25, 0.49, 83), title=["True", "Gaming"], color=CREAM),
    "4wardly": dict(art=(1.08, 0.49, 202), title=["4Wardly"], color=NAVY),
    "with-claude": dict(art=(1.45, 0.5, -58)),
}


def font(name, size):
    """Pillow cannot read woff2, so unpack it first."""
    f = TTFont(ROOT / f"node_modules/@fontsource/{name}/files/{name}-latin-400-normal.woff2")
    f.flavor = None
    buf = io.BytesIO()
    f.save(buf)
    buf.seek(0)
    return ImageFont.truetype(buf, round(size * S))


def backdrop(name, zoom, cx, top):
    """Places the art and carries its plain painted background on upwards by mirroring it."""
    art = Image.open(ART / f"{name}.webp").convert("RGB")
    side = round(W * S * zoom)
    a = np.asarray(art.resize((side, side), Image.LANCZOS))
    left = min(max(round(side * cx - W * S / 2), 0), side - W * S)
    a = a[:, left : left + W * S]
    trim = round(side * 0.03)  # The painter's edge.
    rows = np.arange(H * S) - round(top * S)
    # Only the top tenth is mirrored, back and forth, so nothing from the picture shows up twice.
    span = round(side * 0.1)
    above = np.maximum(trim - rows, 0) % (2 * span)
    rows = np.where(rows < trim, trim + np.minimum(above, 2 * span - above), rows)
    return Image.fromarray(a[np.clip(rows, 0, side - trim)])


def paint(img, text, face, x, y, color, seed):
    """Lettering with slightly soft, dry-brushed ink, so it sits in the painting."""
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).text((x * S, y * S), text, font=face, fill=255, anchor="ls", features=LINING)
    rng = np.random.default_rng(seed)
    noise = Image.fromarray(rng.integers(0, 256, (img.height // 3, img.width // 26), dtype=np.uint8)).resize(img.size, Image.BICUBIC)
    n = np.asarray(noise.filter(ImageFilter.GaussianBlur(1.2)), dtype=float) / 255
    m = np.asarray(mask.filter(ImageFilter.GaussianBlur(1.1)), dtype=float) / 255
    m = np.clip((m - 0.5) * 3 + 0.5 + (n - 0.5) * 0.35, 0, 1) * (0.9 + 0.1 * n) * (m > 0.02)
    ink = Image.new("RGB", img.size, color)
    img.paste(ink, mask=Image.fromarray((m * 255).astype(np.uint8)))


def render(name):
    c = COVERS[name]
    img = backdrop(name, *c["art"])
    if "title" in c:
        room = W - 2 * 48
        size = 152
        while max(font(FONT, size).getlength(t, features=LINING) for t in c["title"]) > room * S:
            size -= 2
        y = 62 + size * 0.74
        for i, line in enumerate(c["title"]):
            paint(img, line, font(FONT, size), 46, y + i * size * 0.9, c["color"], i)
        if "sub" in c:
            paint(img, c["sub"], font(FONT, 62), 50, y + 84, c["accent"], 9)
    path = ROOT / "public" / (f"{name}.webp" if name == "with-claude" else f"covers/{name}.webp")
    img.resize((W, H), Image.LANCZOS).save(path, quality=86, method=6)
    return name


if __name__ == "__main__":
    with Pool(4) as pool:
        for n in pool.imap_unordered(render, sys.argv[1:] or COVERS):
            print(n)
