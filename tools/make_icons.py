"""Generate the small PNG icons shipped with the Zotero plugin."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "content" / "icons"
FONT_CANDIDATES = [
    Path(r"C:\Windows\Fonts\msyhbd.ttc"),
    Path(r"C:\Windows\Fonts\msyh.ttc"),
    Path(r"C:\Windows\Fonts\simhei.ttf"),
]


def load_font(size: int):
    for candidate in FONT_CANDIDATES:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size=size)
    raise RuntimeError("No CJK font found for the plugin icon.")


def make_icon(size: int):
    scale = 4
    canvas = size * scale

    # Diagonal deep-blue gradient.
    gradient = Image.new("RGB", (canvas, canvas), "#3558e8")
    gradient_pixels = gradient.load()
    start = (0x6C, 0x87, 0xFF)
    end = (0x2B, 0x4D, 0xE0)
    for y in range(canvas):
        for x in range(canvas):
            t = (x + y) / (2 * (canvas - 1))
            gradient_pixels[x, y] = tuple(
                round(start[channel] + (end[channel] - start[channel]) * t)
                for channel in range(3)
            )

    mask = Image.new("L", (canvas, canvas), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, canvas - 1, canvas - 1),
        radius=round(canvas * 0.23),
        fill=255,
    )

    icon = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0))
    icon.paste(gradient, (0, 0), mask)

    draw = ImageDraw.Draw(icon)
    font = load_font(round(canvas * 0.61))
    glyph = "译"
    bbox = draw.textbbox((0, 0), glyph, font=font)
    x = (canvas - (bbox[2] - bbox[0])) / 2 - bbox[0]
    y = (canvas - (bbox[3] - bbox[1])) / 2 - bbox[1] - canvas * 0.01
    draw.text((x, y), glyph, font=font, fill=(255, 255, 255, 255))

    return icon.resize((size, size), Image.Resampling.LANCZOS)


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for size in (24, 48, 96):
        make_icon(size).save(OUT_DIR / f"icon{size}.png", "PNG")
    print(f"Wrote icons to {OUT_DIR}")


if __name__ == "__main__":
    main()
