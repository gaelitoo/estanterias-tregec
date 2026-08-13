# AGC: Carrusel Instagram completo — 5 fotos originales + muñeco camaleón (A desafío / B revelación).
"""AGC: Composite the reference doll onto the five warehouse photos without redrawing them.
Challenge uses background projection (chameleon). Reveal uses the white doll + orange ring."""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ASSETS = Path(r"C:\Users\Gentec\.cursor\projects\c-Users-Gentec-cursor-estanterias-tregec\assets")
OUT = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\para-subir")
POSES_DIR = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\poses")
OUT.mkdir(parents=True, exist_ok=True)
POSES_DIR.mkdir(parents=True, exist_ok=True)

EMBER = (224, 138, 43)
IG_W, IG_H = 1080, 1350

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

POSES = {
    "pie": ASSETS / "muneco-ref-pie-chroma.png",
    "arriba": ASSETS / "muneco-pose-brazos-arriba-chroma.png",
    "circulo": ASSETS / "muneco-pose-circulo-chroma.png",
    "circulo2": ASSETS / "muneco-pose-circulo2-chroma.png",
}

# AGC: Mismos escondites que las revelaciones. Dificultad = camuflaje de color, no borrar el muñeco.
# AGC: n1 en el cajón verde; n5 en la caja FRAGIL (más a la vista, igual de pintado).
LEVELS = [
    {
        "photo": PHOTOS[0],
        "pose": "pie",
        "xy": (78, 312),
        "width": 44,
        "contrast": 0.82,
        "bg_mix": 0.16,
        "edge_melt": 0.08,
        "shadow": 24,
        "mirror": False,
        "label": "1  ·  fácil",
        "phrase": "¿LO ENCONTRÁS?  👀",
    },
    {
        "photo": PHOTOS[1],
        "pose": "arriba",
        "xy": (214, 292),
        "width": 42,
        "contrast": 0.70,
        "bg_mix": 0.22,
        "edge_melt": 0.10,
        "shadow": 16,
        "mirror": False,
        "label": "2  ·  medio",
        "phrase": "Está ahí. Pero… ¿dónde?",
    },
    {
        "photo": PHOTOS[2],
        "pose": "circulo",
        "xy": (248, 398),
        "width": 42,
        "contrast": 0.58,
        "bg_mix": 0.28,
        "edge_melt": 0.11,
        "shadow": 10,
        "mirror": False,
        "label": "3  ·  difícil",
        "phrase": "Tenés 10 segundos. ¿Lo ves?",
    },
    {
        "photo": PHOTOS[3],
        "pose": "pie",
        "xy": (640, 452),
        "width": 40,
        "contrast": 0.50,
        "bg_mix": 0.32,
        "edge_melt": 0.12,
        "shadow": 6,
        "mirror": True,
        "label": "4  ·  muy difícil",
        "phrase": "Cada vez más difícil.",
    },
    {
        "photo": PHOTOS[4],
        "pose": "circulo2",
        "xy": (478, 508),
        "width": 42,
        "contrast": 0.44,
        "bg_mix": 0.34,
        "edge_melt": 0.10,
        "shadow": 5,
        "mirror": False,
        "label": "5  ·  extremo",
        "phrase": "El último. ¿Lo ves?",
    },
]


def font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    """AGC: Load a Windows UI font; fall back to PIL default if missing."""
    paths = [
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\segoeui.ttf",
    ]
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def chroma_cutout(path: Path) -> Image.Image:
    """AGC: Green-screen key with spill kill; both arms and legs stay intact (no erosion)."""
    im = Image.open(path).convert("RGBA")
    arr = np.array(im).astype(np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    green = (g > 90) & (g > r + 28) & (g > b + 28)
    keep = ~green
    alpha = np.where(keep, 255.0, 0.0)
    spill = keep & (g > r + 8) & (g > b + 8)
    g2 = np.minimum(g, (r + b) * 0.5)
    arr[:, :, 1] = np.where(spill, g2, g)
    arr[:, :, 3] = alpha
    out = Image.fromarray(arr.astype(np.uint8), "RGBA")
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    a = out.split()[3].filter(ImageFilter.GaussianBlur(0.45))
    out.putalpha(a)
    return out


def paint_chameleon(
    doll: Image.Image,
    photo: Image.Image,
    xy: tuple[int, int],
    width: int,
    contrast: float,
    bg_mix: float,
    edge_melt: float,
) -> Image.Image:
    """AGC: Paint the doll with the local color; keep 3D shading so the blob stays findable."""
    w = width
    h = int(doll.height * (w / max(doll.width, 1)))
    doll = doll.resize((w, h), Image.Resampling.LANCZOS)
    d = np.array(doll.convert("RGBA")).astype(np.float32)
    photo_arr = np.array(photo.convert("RGB")).astype(np.float32)
    x0, y0 = xy
    ph, pw = photo_arr.shape[:2]
    y1, x1 = min(y0 + h, ph), min(x0 + w, pw)
    region = np.zeros((h, w, 3), dtype=np.float32)
    rh, rw = max(0, y1 - y0), max(0, x1 - x0)
    if rh > 0 and rw > 0:
        region[:rh, :rw] = photo_arr[y0:y1, x0:x1]
    alpha = d[:, :, 3] / 255.0
    solid = alpha > 0.35
    rgb = d[:, :, :3]
    luma = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0
    if np.any(solid):
        target = np.median(region[solid], axis=0)
    else:
        target = np.median(region.reshape(-1, 3), axis=0)
    # AGC: Game-style paint: sampled hue + doll lighting. Never 100% photo projection.
    shade = 1.0 + (luma - 0.62) * contrast
    painted = np.clip(target[None, None, :] * shade[..., None], 0, 255)
    mix = float(np.clip(bg_mix, 0.0, 0.40))
    painted = painted * (1.0 - mix) + region * mix
    if edge_melt > 0:
        interior = Image.fromarray((alpha * 255).astype(np.uint8), "L").filter(ImageFilter.MinFilter(3))
        interior_a = np.array(interior).astype(np.float32) / 255.0
        edge = np.clip(edge_melt * (1.0 - interior_a), 0, 1)
        painted = painted * (1.0 - edge[..., None]) + region * edge[..., None]
    rng = np.random.default_rng(11 + width)
    painted += rng.normal(0, 0.35, painted.shape)
    d[:, :, :3] = np.clip(painted, 0, 255)
    out = Image.fromarray(d.astype(np.uint8), "RGBA")
    a = out.split()[3].filter(ImageFilter.GaussianBlur(0.35))
    out.putalpha(a)
    return out


def composite(
    base: Image.Image,
    doll: Image.Image,
    xy: tuple[int, int],
    width: int,
    shadow_alpha: int,
) -> tuple[Image.Image, tuple[int, int, int, int]]:
    """AGC: Soft edge + optional contact shadow so the doll sits on the shelf."""
    w = width
    h = int(doll.height * (w / max(doll.width, 1)))
    doll = doll.resize((w, h), Image.Resampling.LANCZOS)
    a = doll.split()[3].filter(ImageFilter.GaussianBlur(0.3))
    doll.putalpha(a)
    canvas = base.convert("RGBA")
    if shadow_alpha > 0:
        sh = Image.new("RGBA", (w + 8, 12), (0, 0, 0, 0))
        ImageDraw.Draw(sh).ellipse((1, 1, w + 5, 10), fill=(0, 0, 0, shadow_alpha))
        sh = sh.filter(ImageFilter.GaussianBlur(2.2))
        canvas.alpha_composite(sh, (xy[0] - 2, xy[1] + h - 8))
    canvas.alpha_composite(doll, xy)
    bbox = (xy[0], xy[1], xy[0] + w, xy[1] + h)
    return canvas, bbox


def to_ig(im: Image.Image) -> Image.Image:
    """AGC: Center-crop the original photo to Instagram 4:5 (1080×1350) without stretching racks."""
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
    """AGC: Map doll bbox from original pixels onto the cropped 1080×1350 canvas."""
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


def add_challenge_line(im: Image.Image, phrase: str, label: str) -> Image.Image:
    """AGC: Tiny difficulty label + one curiosity line — no TreGec logo on the photo."""
    layer = im.convert("RGBA")
    overlay = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    for i in range(78):
        a = int(95 * (1 - i / 78))
        d.line([(0, IG_H - 1 - i), (IG_W, IG_H - 1 - i)], fill=(10, 12, 16, a))
    d.text((IG_W // 2, IG_H - 34), phrase, font=font(24, True), fill=(255, 255, 255, 230), anchor="ms")
    d.text((36, 32), label, font=font(18, False), fill=(255, 255, 255, 185), anchor="lt")
    return Image.alpha_composite(layer, overlay).convert("RGB")


def add_reveal_mark(im: Image.Image, bbox: tuple[int, int, int, int]) -> Image.Image:
    """AGC: Same frame as the challenge; orange ring around the white doll."""
    layer = im.convert("RGBA")
    overlay = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    x1, y1, x2, y2 = bbox
    cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
    rw, rh = (x2 - x1) / 2 + 24, (y2 - y1) / 2 + 24
    d.ellipse((cx - rw - 5, cy - rh - 5, cx + rw + 5, cy + rh + 5), outline=(*EMBER, 60), width=3)
    d.ellipse((cx - rw, cy - rh, cx + rw, cy + rh), outline=(*EMBER, 255), width=4)
    return Image.alpha_composite(layer, overlay).convert("RGB")


def verify(original: Image.Image, edited: Image.Image) -> dict[str, object]:
    """AGC: Confirm pixels outside the doll bbox were not rewritten."""
    o = np.array(original.convert("RGB"))
    e = np.array(edited.convert("RGB"))
    diff = np.any(o != e, axis=2)
    ys, xs = np.where(diff)
    if len(xs) == 0:
        return {"bbox": (0, 0, 0, 0), "changed": 0, "outside": 0}
    bbox = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    pad = 8
    mask = np.zeros(diff.shape, dtype=bool)
    mask[max(0, bbox[1] - pad) : bbox[3] + pad, max(0, bbox[0] - pad) : bbox[2] + pad] = True
    return {"bbox": bbox, "changed": int(diff.sum()), "outside": int((diff & ~mask).sum())}


def main() -> None:
    """AGC: Build 10 Instagram slides (A/B × 5 levels) from the original warehouse photos."""
    cutouts: dict[str, Image.Image] = {}
    for name, src in POSES.items():
        doll = chroma_cutout(src)
        cutouts[name] = doll
        doll.save(POSES_DIR / f"{name}.png")

    report: list[str] = ["CARRUSEL v2 — 5 fotos originales + camaleón por zona"]
    slide = 1
    for i, lvl in enumerate(LEVELS, start=1):
        src = Image.open(lvl["photo"]).convert("RGB")
        doll = cutouts[lvl["pose"]]
        if lvl["mirror"]:
            doll = ImageOps.mirror(doll)
        painted = paint_chameleon(
            doll,
            src,
            lvl["xy"],
            lvl["width"],
            lvl["contrast"],
            lvl["bg_mix"],
            lvl["edge_melt"],
        )
        hidden_src, bbox = composite(src, painted, lvl["xy"], lvl["width"], lvl["shadow"])
        reveal_src, _ = composite(src, doll, lvl["xy"], lvl["width"], max(8, lvl["shadow"] // 2))
        hidden_ig = add_challenge_line(to_ig(hidden_src), lvl["phrase"], lvl["label"])
        bbox_ig = map_bbox(bbox, src.size)
        reveal_ig = add_reveal_mark(to_ig(reveal_src), bbox_ig)
        a_name = f"{slide:02d}-n{i}-desafio.jpg"
        b_name = f"{slide + 1:02d}-n{i}-revelacion.jpg"
        hidden_ig.save(OUT / a_name, quality=95, subsampling=0)
        reveal_ig.save(OUT / b_name, quality=95, subsampling=0)
        check = verify(src, hidden_src.convert("RGB"))
        report.append(
            f"n{i} pose={lvl['pose']} xy={lvl['xy']} w={lvl['width']} "
            f"contrast={lvl['contrast']} mix={lvl['bg_mix']} "
            f"changed={check['changed']} outside={check['outside']} files={a_name},{b_name}"
        )
        slide += 2

    text = "\n".join(report)
    (OUT / "verificacion.txt").write_text(text, encoding="utf-8")
    print(text)


if __name__ == "__main__":
    main()
