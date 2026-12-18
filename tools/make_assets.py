#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real launch-coast UI: dark green background, #4ade80 accent,
coastline hero with dashed trajectory, stat cards and timeline entries.
Deterministic: fixed fictional demo values, no randomness.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (5, 18, 10)
PANEL = (13, 36, 22)
LINE = (31, 77, 48)
GREEN = (74, 222, 128)
GREEN2 = (22, 163, 74)
TEXT = (220, 252, 231)
MUTED = (147, 184, 157)
YELLOW = (250, 204, 21)
RED = (248, 113, 113)
SEA = (11, 59, 77)

# (year, name, program, completeness, status color) — same as the demo.
ENTRIES = [
    (1974, "Sounding rocket campaign", "CLBI", 71, GREEN),
    (1993, "Earth-observation satellite", "INPE", 100, GREEN),
    (2003, "Launch vehicle test", "AEB", 71, RED),
    (2017, "Geostationary comm satellite", "INPE", 71, GREEN),
    (2021, "Amazon monitoring satellite", "INPE", 71, GREEN),
    (2028, "Small launcher from Alcantara", "AEB", 71, YELLOW),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def coast(d, box, rocket_t=1.0):
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    d.rounded_rectangle(box, radius=24, fill=(7, 39, 26), outline=LINE, width=2)
    # sea band + land silhouette
    pts = [(x0 + w * i / 40, y0 + h * 0.72 + 14 * math.sin(i / 6.5)) for i in range(41)]
    d.polygon(pts + [(x1, y1), (x0, y1)], fill=(22, 101, 52))
    d.line(pts, fill=GREEN, width=3)
    for sx, sy in [(0.08, 0.18), (0.22, 0.3), (0.4, 0.14), (0.58, 0.26), (0.76, 0.16), (0.92, 0.3)]:
        d.ellipse([x0 + w * sx - 2, y0 + h * sy - 2, x0 + w * sx + 2, y0 + h * sy + 2], fill=TEXT)
    # dashed trajectory (quadratic bezier) + rocket at rocket_t
    p0 = (x0 + w * 0.26, y0 + h * 0.68)
    p1 = (x0 + w * 0.55, y0 + h * 0.05)
    p2 = (x0 + w * 0.93, y0 + h * 0.22)
    prev = None
    for i in range(61):
        t = i / 60
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]
        if prev and (i // 3) % 2 == 0:
            d.line([prev, (x, y)], fill=GREEN, width=4)
        prev = (x, y)
    t = rocket_t
    rx = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0]
    ry = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]
    d.ellipse([p0[0] - 7, p0[1] - 7, p0[0] + 7, p0[1] + 7], fill=GREEN)
    d.polygon([(rx, ry - 20), (rx + 9, ry + 12), (rx - 9, ry + 12)], fill=TEXT)
    d.ellipse([rx - 4, ry - 9, rx + 4, ry - 1], fill=GREEN2)
    d.polygon([(rx - 8, ry + 10), (rx - 17, ry + 22), (rx - 2, ry + 16)], fill=GREEN)
    d.polygon([(rx + 8, ry + 10), (rx + 17, ry + 22), (rx + 2, ry + 16)], fill=GREEN)
    d.text((p0[0], y0 + h * 0.84), "Alcantara · 2.3°S", font=font(17, True), fill=TEXT, anchor="mm")


def make_print():
    img = Image.new("RGB", (1200, 780), BG)
    d = ImageDraw.Draw(img)
    d.text((44, 36), "ARA 1489", font=font(42, True), fill=GREEN)
    d.text((300, 42), "· Brazilian Space Notebook", font=font(34, True), fill=TEXT)
    d.text((46, 92), "INPE · Alcantara · Barreira do Inferno — missions, orbits, equatorial advantage",
           font=font(19), fill=MUTED)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 1000 + i * 56
        d.rounded_rectangle([x, 36, x + 48, 74], radius=19,
                            fill=GREEN if i == 0 else PANEL, outline=LINE)
        d.text((x + 24, 55), lang, font=font(17, True),
               fill=(5, 46, 22) if i == 0 else MUTED, anchor="mm")
    coast(d, (44, 128, 1156, 322))
    stats = [("8", "Entries recorded"), ("1974–2028", "Years covered"),
             ("85.7%", "Success rate (flown)"), ("464.7 m/s", "Alcantara rotation assist")]
    for i, (v, k) in enumerate(stats):
        x = 44 + i * 283
        d.rounded_rectangle([x, 342, x + 269, 440], radius=20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 358), v, font=font(34, True), fill=GREEN)
        d.text((x + 20, 406), k, font=font(16), fill=MUTED)
    d.text((44, 462), "Notebook timeline", font=font(24, True), fill=TEXT)
    d.line([(74, 512), (74, 742)], fill=LINE, width=4)
    for i, (year, name, prog, comp, color) in enumerate(ENTRIES[:3]):
        y = 506 + i * 82
        d.ellipse([63, y + 16, 85, y + 38], fill=BG, outline=color, width=5)
        d.rounded_rectangle([108, y, 1156, y + 70], radius=18, fill=PANEL, outline=LINE, width=2)
        d.text((130, y + 10), str(year), font=font(26, True), fill=GREEN)
        d.text((228, y + 12), name, font=font(20, True), fill=TEXT)
        d.text((228, y + 42), prog, font=font(16), fill=MUTED)
        d.rounded_rectangle([850, y + 28, 1050, y + 40], radius=6, fill=(10, 36, 20))
        d.rounded_rectangle([850, y + 28, 850 + int(200 * comp / 100), y + 40], radius=6, fill=GREEN)
        d.text((1128, y + 22), f"{comp}%", font=font(15, True), fill=MUTED, anchor="ra")
    img.save(ASSETS / "print.png")


def make_gif():
    frames = []
    for i in range(24):
        t = i / 23
        img = Image.new("RGB", (880, 420), BG)
        d = ImageDraw.Draw(img)
        d.text((36, 26), "ARA 1489 · Brazilian Space Notebook", font=font(27, True), fill=TEXT)
        d.text((36, 64), "Alcantara: 464.7 m/s of free Earth-rotation speed (+56 vs Cape Canaveral)",
               font=font(17), fill=MUTED)
        coast(d, (36, 104, 844, 330), rocket_t=0.04 + 0.96 * t)
        d.text((36, 356), f"rotation assist  {464.7 * min(1, t * 1.4):.1f} m/s",
               font=font(22, True), fill=GREEN)
        frames.append(img)
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=90, loop=0)


if __name__ == "__main__":
    ASSETS.mkdir(exist_ok=True)
    make_print()
    make_gif()
    print("wrote assets/print.png and assets/demo.gif")
