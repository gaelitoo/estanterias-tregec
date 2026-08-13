# AGC: Build Instagram carousel: hide Meccha Chameleon in real warehouse photos.
"""AGC: Composite camouflaged Meccha Chameleon onto TreGec warehouse photos
and export a 1080x1350 Instagram feed carousel (cover + challenge + reveal)."""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

# AGC: Paths
ASSETS = Path(r"C:\Users\Gentec\.cursor\projects\c-Users-Gentec-cursor-estanterias-tregec\assets")
OUT = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha")
OUT.mkdir(parents=True, exist_ok=True)

PHOTOS = [
    ASSETS
    / "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_WhatsApp_Image_2026-08-07_at_3.36.24_PM-029b80a9-4e63-45da-b78a-f8b06be01984.png",
    ASSETS
    / "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_WhatsApp_Image_2026-08-07_at_3.36.32_PM__1_-282bdc16-1051-4493-9629-4886cc6f67d6.png",
    ASSETS
    / "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_WhatsApp_Image_2026-08-07_at_3.36.31_PM-f16f87ec-5729-4a6e-8312-e2f63bfc67c3.png",
    ASSETS
    / "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_WhatsApp_Image_2026-08-07_at_3.36.35_PM-fdd5a19a-85df-4496-8225-8709bc32f395.png",
    ASSETS
    / "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_WhatsApp_Image_2026-08-07_at_3.36.35_PM__1_-63ef0b2d-55da-4170-b3f1-8ea5f084c496.png",
]

# AGC: Brand colors (TreGec)
EMBER = (224, 138, 43, 255)
CREAM = (242, 240, 235, 255)
DARK = (20, 24, 31, 255)
WHITE = (255, 255, 255, 255)

# AGC: Instagram portrait 4:5
IG_W, IG_H = 1080, 1350

# AGC: Hide spots on original 768x1024 photos. Smaller + eyedropper tint = real camouflage.
PLACEMENTS = [
    {
        "char": ASSETS / "chameleon-green-crouch.png",
        "xy": (58, 348),
        "width": 54,
        "brightness": 0.78,
        "level": "NIVEL 1  ·  FÁCIL",
        "sample": (50, 340, 120, 400),
    },
    {
        "char": ASSETS / "chameleon-brown-curl.png",
        "xy": (214, 292),
        "width": 52,
        "brightness": 0.82,
        "level": "NIVEL 2  ·  MEDIO",
        "sample": (200, 290, 280, 350),
    },
    {
        "char": ASSETS / "chameleon-brown-curl.png",
        "xy": (132, 698),
        "width": 58,
        "brightness": 0.84,
        "level": "NIVEL 3  ·  MEDIO",
        "sample": (140, 700, 240, 800),
    },
    {
        "char": ASSETS / "chameleon-green-crouch.png",
        "xy": (718, 478),
        "width": 44,
        "brightness": 1.05,
        "level": "NIVEL 4  ·  DIFÍCIL",
        "sample": (720, 450, 755, 560),
    },
    {
        "char": ASSETS / "chameleon-green-crouch.png",
        "xy": (492, 338),
        "width": 46,
        "brightness": 0.72,
        "level": "NIVEL 5  ·  IMPOSIBLE",
        "sample": (470, 330, 560, 400),
    },
]


def font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    # AGC: Prefer Impact / Arial Black for viral Instagram headlines.
    candidates = [
        r"C:\Windows\Fonts\impact.ttf" if not bold else r"C:\Windows\Fonts\ariblk.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arial.ttf",
    ]
    if not bold:
        candidates = [
            r"C:\Windows\Fonts\segoeui.ttf",
            r"C:\Windows\Fonts\arial.ttf",
        ] + candidates
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def cutout(path: Path) -> Image.Image:
    """AGC: Remove studio background by keying border color + edge flood."""
    im = Image.open(path).convert("RGBA")
    arr = np.array(im)
    h, w = arr.shape[:2]
    rgb = arr[:, :, :3].astype(np.float32)
    border = np.concatenate(
        [
            rgb[0, :, :],
            rgb[-1, :, :],
            rgb[:, 0, :],
            rgb[:, -1, :],
        ]
    )
    bg = np.median(border, axis=0)
    diff = np.linalg.norm(rgb - bg, axis=2)
    # AGC: Also treat near-white / near-grey studio as background if bg is light.
    luma = rgb.mean(axis=2)
    studio = (diff < 38) | ((luma > 210) & (diff < 70) & (np.abs(rgb[:, :, 0] - rgb[:, :, 1]) < 18))
    # AGC: Keep saturated character paint (green/brown) even if close in luma.
    sat = rgb.max(axis=2) - rgb.min(axis=2)
    studio = studio & (sat < 55)

    alpha = np.where(studio, 0, 255).astype(np.uint8)
    # AGC: Flood-fill remaining background from image edges.
    vis = np.zeros((h, w), dtype=bool)
    stack: list[tuple[int, int]] = []
    for x in range(w):
        stack.append((0, x))
        stack.append((h - 1, x))
    for y in range(h):
        stack.append((y, 0))
        stack.append((y, w - 1))
    while stack:
        y, x = stack.pop()
        if y < 0 or y >= h or x < 0 or x >= w or vis[y, x]:
            continue
        if diff[y, x] > 42 and sat[y, x] > 40:
            continue
        vis[y, x] = True
        if diff[y, x] < 55:
            alpha[y, x] = 0
            stack.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))

    # AGC: Drop magenta/pink keying fringe left by studio cutouts.
    magenta = (rgb[:, :, 0] > 160) & (rgb[:, :, 2] > 140) & (rgb[:, :, 1] < 130)
    alpha[magenta] = 0
    arr[:, :, 3] = alpha
    out = Image.fromarray(arr, "RGBA")
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    out = out.filter(ImageFilter.SMOOTH)
    return out


def eyedropper_tint(char: Image.Image, color: tuple[int, int, int]) -> Image.Image:
    """AGC: Paint the blob with a color sampled from the hide spot (Meccha style)."""
    arr = np.array(char).astype(np.float32)
    rgb, a = arr[:, :, :3], arr[:, :, 3]
    luma = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0
    # AGC: Keep shading (highlights/shadows) while replacing the base paint color.
    target = np.array(color, dtype=np.float32)
    painted = np.clip(target * (0.45 + luma[..., None] * 1.15), 0, 255)
    arr[:, :, :3] = painted
    arr[:, :, 3] = a
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def sample_color(im: Image.Image, box: tuple[int, int, int, int]) -> tuple[int, int, int]:
    # AGC: Median color of the hide region so the character matches nearby bins/boxes.
    crop = np.array(im.convert("RGB").crop(box))
    med = np.median(crop.reshape(-1, 3), axis=0)
    return int(med[0]), int(med[1]), int(med[2])


def paste_char(
    base: Image.Image,
    char: Image.Image,
    xy: tuple[int, int],
    width: int,
    brightness: float,
) -> tuple[Image.Image, tuple[int, int, int, int]]:
    """AGC: Paste character with a soft contact shadow. Returns image + bbox."""
    w = width
    h = int(char.height * (w / char.width))
    char = char.resize((w, h), Image.Resampling.LANCZOS)
    char = ImageEnhance.Brightness(char).enhance(brightness)
    char = ImageEnhance.Contrast(char).enhance(0.88)

    # AGC: Soft contact shadow so the blob sits in the shelf instead of floating.
    shadow = Image.new("RGBA", (w + 16, h + 16), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.ellipse((4, h // 2, w + 8, h + 10), fill=(0, 0, 0, 55))
    shadow = shadow.filter(ImageFilter.GaussianBlur(5))

    canvas = base.convert("RGBA")
    sx, sy = xy[0] - 4, xy[1] + h // 3
    canvas.alpha_composite(shadow, (sx, sy))
    canvas.alpha_composite(char, xy)
    bbox = (xy[0], xy[1], xy[0] + w, xy[1] + h)
    return canvas, bbox


def to_ig(im: Image.Image) -> Image.Image:
    """AGC: Crop 3:4 photo to Instagram 4:5 and upscale to 1080x1350."""
    im = im.convert("RGB")
    w, h = im.size
    target_ratio = IG_W / IG_H
    new_h = int(w / target_ratio)
    if new_h > h:
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        im = im.crop((left, 0, left + new_w, h))
    else:
        top = (h - new_h) // 2
        im = im.crop((0, top, w, top + new_h))
    return im.resize((IG_W, IG_H), Image.Resampling.LANCZOS)


def map_bbox_to_ig(bbox: tuple[int, int, int, int], src_size: tuple[int, int]) -> tuple[int, int, int, int]:
    """AGC: Map original-photo bbox into 1080x1350 after 4:5 center crop."""
    sw, sh = src_size
    target_ratio = IG_W / IG_H
    new_h = int(sw / target_ratio)
    top = (sh - new_h) // 2
    x1, y1, x2, y2 = bbox
    y1 -= top
    y2 -= top
    scale = IG_W / sw
    return (
        int(x1 * scale),
        int(y1 * scale),
        int(x2 * scale),
        int(y2 * scale),
    )


def rounded_rect(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    radius: int,
    fill: tuple[int, int, int, int],
) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def draw_text_shadow(
    draw: ImageDraw.ImageDraw,
    xy: tuple[int, int],
    text: str,
    fnt: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int, int],
    anchor: str = "lt",
) -> None:
    x, y = xy
    draw.text((x + 2, y + 3), text, font=fnt, fill=(0, 0, 0, 180), anchor=anchor)
    draw.text(xy, text, font=fnt, fill=fill, anchor=anchor)


def add_challenge_ui(im: Image.Image, level: str, index: int) -> Image.Image:
    """AGC: Minimal HUD so the photo stays searchable."""
    layer = im.convert("RGBA")
    overlay = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    # AGC: Top gradient for badge readability
    for i in range(160):
        a = int(140 * (1 - i / 160))
        d.line([(0, i), (IG_W, i)], fill=(12, 14, 18, a))
    for i in range(120):
        y = IG_H - 1 - i
        a = int(150 * (1 - i / 120))
        d.line([(0, y), (IG_W, y)], fill=(12, 14, 18, a))

    pill = (36, 36, 520, 96)
    rounded_rect(d, pill, 28, (20, 24, 31, 210))
    d.rounded_rectangle(pill, radius=28, outline=EMBER, width=3)
    d.text((58, 66), level, font=font(28), fill=CREAM, anchor="lm")

    d.text(
        (IG_W - 40, 66),
        f"{index}/5",
        font=font(26),
        fill=EMBER,
        anchor="rm",
    )
    draw_text_shadow(
        d,
        (IG_W // 2, IG_H - 78),
        "¿DÓNDE ESTÁ?",
        font(42),
        WHITE,
        anchor="ms",
    )
    d.text(
        (IG_W // 2, IG_H - 36),
        "deslizá para ver la respuesta  →",
        font=font(22, bold=False),
        fill=(242, 240, 235, 220),
        anchor="ms",
    )
    return Image.alpha_composite(layer, overlay).convert("RGB")


def add_reveal_ui(
    im: Image.Image,
    bbox: tuple[int, int, int, int],
    level: str,
    last: bool,
) -> Image.Image:
    """AGC: Engaging reveal: glow ring + zoom bubble, not a plain circle."""
    layer = im.convert("RGBA")
    overlay = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    x1, y1, x2, y2 = bbox
    cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
    rw = (x2 - x1) / 2 + 28
    rh = (y2 - y1) / 2 + 28

    # AGC: Outer glow rings
    for i, a in ((18, 40), (10, 90), (4, 160)):
        d.ellipse(
            (cx - rw - i, cy - rh - i, cx + rw + i, cy + rh + i),
            outline=(224, 138, 43, a),
            width=6,
        )
    d.ellipse(
        (cx - rw, cy - rh, cx + rw, cy + rh),
        outline=EMBER,
        width=7,
    )

    # AGC: Zoom bubble opposite the character
    crop = layer.crop((max(0, x1 - 8), max(0, y1 - 8), min(IG_W, x2 + 8), min(IG_H, y2 + 8)))
    crop = crop.resize((260, 260), Image.Resampling.LANCZOS)
    bubble = Image.new("RGBA", (280, 280), (0, 0, 0, 0))
    mask = Image.new("L", (260, 260), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 259, 259), fill=255)
    bubble.paste(crop, (10, 10), mask)
    bd = ImageDraw.Draw(bubble)
    bd.ellipse((8, 8, 271, 271), outline=EMBER, width=8)
    bd.ellipse((4, 4, 275, 275), outline=(255, 255, 255, 200), width=3)

    bx = 40 if cx > IG_W / 2 else IG_W - 320
    by = 150 if cy > IG_H / 2 else IG_H - 430
    overlay.alpha_composite(bubble, (bx, by))

    # AGC: Pointer from bubble toward the hide
    bcx, bcy = bx + 140, by + 140
    d.line((bcx, bcy, cx, cy), fill=EMBER, width=4)

    # AGC: Caption bar
    for i in range(170):
        y = IG_H - 1 - i
        a = int(170 * (1 - i / 170))
        d.line([(0, y), (IG_W, y)], fill=(12, 14, 18, a))
    draw_text_shadow(d, (IG_W // 2, IG_H - 88), "ACÁ ESTABA  👀", font(44), EMBER, "ms")
    footer = "¿Cuántos llevás? Comentá 👇" if not last else "¿Los encontraste todos? Seguinos 🔥"
    d.text((IG_W // 2, IG_H - 38), footer, font=font(22, bold=False), fill=CREAM, anchor="ms")

    # AGC: Small level tag
    rounded_rect(d, (36, 36, 430, 90), 24, (20, 24, 31, 210))
    d.text((58, 63), level.replace("NIVEL", "RESPUESTA"), font=font(22), fill=CREAM, anchor="lm")
    return Image.alpha_composite(layer, overlay).convert("RGB")


def make_cover(photo: Image.Image) -> Image.Image:
    """AGC: KRÜ-style hook slide: darkened warehouse + bold Spanish headline."""
    ig = to_ig(photo)
    layer = ig.convert("RGBA")
    dark = Image.new("RGBA", layer.size, (12, 14, 18, 150))
    layer = Image.alpha_composite(layer, dark)
    d = ImageDraw.Draw(layer)

    # AGC: Top brand chip
    rounded_rect(d, (70, 70, 430, 128), 22, (224, 138, 43, 235))
    d.text((250, 99), "ESTANTERÍAS TREGEC", font=font(22), fill=DARK, anchor="mm")

    draw_text_shadow(d, (IG_W // 2, 420), "ENCONTRÁ AL", font(48), EMBER, "ms")
    draw_text_shadow(d, (IG_W // 2, 520), "MECCHA", font(86), WHITE, "ms")
    draw_text_shadow(d, (IG_W // 2, 618), "CHAMELEON", font(72), WHITE, "ms")
    d.text(
        (IG_W // 2, 720),
        "VERSIÓN  DEPÓSITO",
        font=font(34),
        fill=EMBER,
        anchor="ms",
    )
    d.text(
        (IG_W // 2, 790),
        "5 escondites  ·  cada vez más difícil",
        font=font(24, bold=False),
        fill=CREAM,
        anchor="ms",
    )

    rounded_rect(d, (220, 1180, 860, 1270), 36, (224, 138, 43, 240))
    d.text((IG_W // 2, 1225), "DESLIZÁ PARA JUGAR  →", font=font(28), fill=DARK, anchor="mm")
    return layer.convert("RGB")


def main() -> None:
    chars: dict[str, Image.Image] = {}
    for p in PLACEMENTS:
        key = str(p["char"])
        if key not in chars:
            cut = cutout(p["char"])
            cut.save(OUT / f"cutout-{p['char'].stem}.png")
            chars[key] = cut

    cover = make_cover(Image.open(PHOTOS[0]))
    cover.save(OUT / "00-cover.jpg", quality=95, subsampling=0)
    print("saved cover")

    for i, (photo_path, place) in enumerate(zip(PHOTOS, PLACEMENTS), start=1):
        src = Image.open(photo_path).convert("RGBA")
        char = chars[str(place["char"])]
        local = sample_color(src, place["sample"])
        tinted = eyedropper_tint(char, local)
        hidden_src, bbox_src = paste_char(
            src, tinted, place["xy"], place["width"], place["brightness"]
        )
        hidden_ig = to_ig(hidden_src)
        bbox_ig = map_bbox_to_ig(bbox_src, src.size)

        challenge = add_challenge_ui(hidden_ig, place["level"], i)
        reveal = add_reveal_ui(hidden_ig, bbox_ig, place["level"], last=(i == 5))

        challenge.save(OUT / f"{i:02d}a-nivel-hidden.jpg", quality=95, subsampling=0)
        reveal.save(OUT / f"{i:02d}b-nivel-reveal.jpg", quality=95, subsampling=0)
        print(f"saved nivel {i}", bbox_ig)


if __name__ == "__main__":
    main()
