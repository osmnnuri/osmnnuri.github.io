"""ONY Panel simgeleri: koyu zeminde düz ony logosu ve bildirim için saydam zeminde beyaz logo.

Çalıştırma: python make-icons.py  (Pillow gerekir; çıktılar bu klasöre yazılır)
"""
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).parent


def render(size, scale, *, maskable=False, badge=False):
    side = size * 8
    image = Image.new("RGBA", (side, side))
    draw = ImageDraw.Draw(image)
    if not badge:
        draw.rounded_rectangle((0, 0, side - 1, side - 1),
                               radius=0 if maskable else side * 0.22, fill="#101315")

    unit = side * scale / 238
    ink = "white" if badge else "#f0f3f4"

    def point(x, y):
        return round(side / 2 + (x - 119) * unit), round(side / 2 + (y - 61) * unit)

    def arc(x, y, start, end):
        bounds = point(x - 40, y - 40) + point(x + 40, y + 40)
        draw.arc(bounds, start, end, fill=ink, width=round(20 * unit))

    arc(40, 40, 0, 360)
    draw.rectangle(point(98, 40) + point(118, 80), fill=ink)
    arc(138, 40, 180, 360)
    arc(198, 40, 0, 180)
    draw.rectangle(point(218, 0) + point(238, 82), fill=ink)
    arc(198, 82, 0, 90)
    draw.rectangle(point(188, 102) + point(198, 122), fill=ink)
    return image.resize((size, size), Image.Resampling.LANCZOS)


if __name__ == "__main__":
    for size in (192, 512):
        render(size, 0.78).save(HERE / f"icon-{size}.png")
    render(512, 0.70, maskable=True).save(HERE / "icon-maskable-512.png")
    render(64, 0.82).save(HERE / "favicon-64.png")
    render(96, 0.94, badge=True).save(HERE / "badge-96.png")
