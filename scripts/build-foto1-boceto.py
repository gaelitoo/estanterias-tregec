# AGC: Foto 1 — recorte profesional del muñeco + camuflaje real (solo esta foto).
"""AGC: Professional composite of the user reference doll onto warehouse photo 1.
Challenge = hard to see at a glance. Reveal = same pose in white + ring."""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ASSETS = Path(r"C:\Users\Gentec\.cursor\projects\c-Users-Gentec-cursor-estanterias-tregec\assets")
PHOTO = ASSETS / (
    "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_"
    "WhatsApp_Image_2026-08-07_at_3.36.24_PM-029b80a9-4e63-45da-b78a-f8b06be01984.png"
)
DOLL_SRC = ASSETS / "muneco-ref-pie-chroma.png"
OUT = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\boceto")
OUT.mkdir(parents=True, exist_ok=True)

EMBER = (224, 138, 43)
IG_W, IG_H = 1080, 1350

# AGC: Nivel 1 fácil — tamaño de post, delante del cajón verde.
# AGC: Camaleón: cada zona del cuerpo copia el fondo que tiene detrás.
PLACE = {
    "xy": (78, 312),
    "width": 40,
}


def font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    paths = [
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\segoeui.ttf",
    ]
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def chroma_cutout(path: Path) -> Image.Image:
    """AGC: Clean green-screen key with spill kill — both arms stay intact."""
    im = Image.open(path).convert("RGBA")
    arr = np.array(im).astype(np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    # AGC: Key pure chroma green; keep white clay even in shadow.
    green = (g > 90) & (g > r + 28) & (g > b + 28)
    alpha = np.where(green, 0.0, 255.0)
    # AGC: Despill leftover green on edges so the silhouette is not neon.
    spill = (~green) & (g > r + 8) & (g > b + 8)
    g2 = np.minimum(g, (r + b) * 0.5)
    arr[:, :, 1] = np.where(spill, g2, g)
    arr[:, :, 3] = alpha
    out = Image.fromarray(arr.astype(np.uint8), "RGBA")
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    # AGC: Feather only — never erode, erosion ate an arm last time.
    a = out.split()[3].filter(ImageFilter.GaussianBlur(0.45))
    out.putalpha(a)
    return out


def paint_chameleon(doll: Image.Image, photo: Image.Image, xy: tuple[int, int], width: int) -> Image.Image:
    """AGC: Chameleon paint — each body pixel copies the photo behind it (head/torso/legs differ)."""
    w = width
    h = int(doll.height * (w / max(doll.width, 1)))
    doll = doll.resize((w, h), Image.Resampling.LANCZOS)
    d = np.array(doll.convert("RGBA")).astype(np.float32)
    photo_arr = np.array(photo.convert("RGB")).astype(np.float32)
    x0, y0 = xy
    region = photo_arr[y0 : y0 + h, x0 : x0 + w]
    rgb = d[:, :, :3]
    luma = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0
    # AGC: True chameleon: project the photo onto the body (bin vs shelf vs shadow).
    # AGC: Doll luma only adds a light 3D edge so nivel 1 stays findable.
    mod = 1.0 + (luma - 0.55) * 0.20
    painted = region * mod[..., None]
    rng = np.random.default_rng(11)
    painted += rng.normal(0, 0.8, painted.shape)
    d[:, :, :3] = np.clip(painted, 0, 255)
    out = Image.fromarray(d.astype(np.uint8), "RGBA")
    a = out.split()[3].filter(ImageFilter.GaussianBlur(0.3))
    out.putalpha(a)
    return out


def composite(base: Image.Image, doll: Image.Image, xy: tuple[int, int], width: int) -> tuple[Image.Image, tuple[int, int, int, int]]:
    """AGC: Soft edge, contact shadow, slight multiply so it sits in the shelf light."""
    w = width
    h = int(doll.height * (w / max(doll.width, 1)))
    doll = doll.resize((w, h), Image.Resampling.LANCZOS)
    a = doll.split()[3].filter(ImageFilter.GaussianBlur(0.3))
    doll.putalpha(a)

    canvas = base.convert("RGBA")
    # AGC: Contact shadow under the feet, matching overhead warehouse light.
    sh = Image.new("RGBA", (w + 8, 12), (0, 0, 0, 0))
    ImageDraw.Draw(sh).ellipse((1, 1, w + 5, 10), fill=(0, 0, 0, 38))
    sh = sh.filter(ImageFilter.GaussianBlur(2.2))
    canvas.alpha_composite(sh, (xy[0] - 2, xy[1] + h - 8))
    canvas.alpha_composite(doll, xy)
    bbox = (xy[0], xy[1], xy[0] + w, xy[1] + h)
    return canvas, bbox


def to_ig(im: Image.Image) -> Image.Image:
    im = im.convert("RGB")
    w, h = im.size
    target = IG_W / IG_H
    new_h = int(w / target)
    if new_h <= h:
        top = (h - new_h) // 2
        im = im.crop((0, top, w, top + new_h))
    else:
        new_w = int(h * target)
        left = (w - new_w) // 2
        im = im.crop((left, 0, left + new_w, h))
    return im.resize((IG_W, IG_H), Image.Resampling.LANCZOS)


def map_bbox(bbox: tuple[int, int, int, int], src: tuple[int, int]) -> tuple[int, int, int, int]:
    sw, sh = src
    new_h = int(sw / (IG_W / IG_H))
    top = (sh - new_h) // 2
    s = IG_W / sw
    return (
        int(bbox[0] * s),
        int((bbox[1] - top) * s),
        int(bbox[2] * s),
        int((bbox[3] - top) * s),
    )


def add_challenge_line(im: Image.Image) -> Image.Image:
    layer = im.convert("RGBA")
    overlay = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    for i in range(78):
        a = int(95 * (1 - i / 78))
        d.line([(0, IG_H - 1 - i), (IG_W, IG_H - 1 - i)], fill=(10, 12, 16, a))
    d.text((IG_W // 2, IG_H - 34), "¿LO ENCONTRÁS?  👀", font=font(26, True), fill=(255, 255, 255, 230), anchor="ms")
    d.text((36, 32), "1  ·  fácil", font=font(18, False), fill=(255, 255, 255, 185), anchor="lt")
    return Image.alpha_composite(layer, overlay).convert("RGB")


def add_reveal_mark(im: Image.Image, bbox: tuple[int, int, int, int]) -> Image.Image:
    layer = im.convert("RGBA")
    overlay = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    x1, y1, x2, y2 = bbox
    cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
    rw, rh = (x2 - x1) / 2 + 22, (y2 - y1) / 2 + 22
    d.ellipse((cx - rw - 5, cy - rh - 5, cx + rw + 5, cy + rh + 5), outline=(*EMBER, 60), width=3)
    d.ellipse((cx - rw, cy - rh, cx + rw, cy + rh), outline=(*EMBER, 255), width=4)
    return Image.alpha_composite(layer, overlay).convert("RGB")


def verify(original: Image.Image, edited: Image.Image) -> dict[str, object]:
    o = np.array(original.convert("RGB"))
    e = np.array(edited.convert("RGB"))
    diff = np.any(o != e, axis=2)
    ys, xs = np.where(diff)
    bbox = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    pad = 6
    mask = np.zeros(diff.shape, dtype=bool)
    mask[max(0, bbox[1] - pad) : bbox[3] + pad, max(0, bbox[0] - pad) : bbox[2] + pad] = True
    return {"bbox": bbox, "changed": int(diff.sum()), "outside": int((diff & ~mask).sum())}


def main() -> None:
    src = Image.open(PHOTO).convert("RGB")
    doll = chroma_cutout(DOLL_SRC)
    doll.save(OUT / "muneco-blanco-pie.png")

    painted = paint_chameleon(doll, src, PLACE["xy"], PLACE["width"])
    hidden_src, bbox = composite(src, painted, PLACE["xy"], PLACE["width"])
    reveal_src, _ = composite(src, doll, PLACE["xy"], PLACE["width"])

    hidden_ig = add_challenge_line(to_ig(hidden_src))
    bbox_ig = map_bbox(bbox, src.size)
    reveal_ig = add_reveal_mark(to_ig(reveal_src), bbox_ig)

    hidden_ig.save(OUT / "foto1-A-desafio.jpg", quality=95, subsampling=0)
    reveal_ig.save(OUT / "foto1-B-revelacion.jpg", quality=95, subsampling=0)

    x1, y1, x2, y2 = bbox_ig
    pad = 60
    zoom = reveal_ig.crop((max(0, x1 - pad), max(0, y1 - pad), min(IG_W, x2 + pad), min(IG_H, y2 + pad)))
    zoom = zoom.resize((zoom.width * 3, zoom.height * 3), Image.Resampling.LANCZOS)
    zoom.save(OUT / "foto1-zoom-blanco.jpg", quality=95, subsampling=0)

    zoom_c = hidden_ig.crop((max(0, x1 - pad), max(0, y1 - pad), min(IG_W, x2 + pad), min(IG_H, y2 + pad)))
    zoom_c = zoom_c.resize((zoom_c.width * 3, zoom_c.height * 3), Image.Resampling.LANCZOS)
    zoom_c.save(OUT / "foto1-zoom-camaleon.jpg", quality=95, subsampling=0)

    check = verify(src, hidden_src.convert("RGB"))
    report = "\n".join(
        [
            "FOTO 1 v3 — recorte completo + camuflaje profesional",
            f"original={src.size}",
            f"doll_bbox={bbox}",
            f"changed_region={check['bbox']}",
            f"changed_pixels={check['changed']}",
            f"outside_pixels={check['outside']}",
        ]
    )
    (OUT / "verificacion.txt").write_text(report, encoding="utf-8")
    print(report)


if __name__ == "__main__":
    main()
