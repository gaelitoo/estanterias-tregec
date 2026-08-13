# AGC: Single-photo boceto — game-accurate Meccha blob, white on reveal, painted when hidden.
"""AGC: Build draft Instagram slide for photo 1 only.
Hidden = painted/camouflaged blob. Reveal = same pose in WHITE (pre-paint game default)."""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

# AGC: Paths
ASSETS = Path(r"C:\Users\Gentec\.cursor\projects\c-Users-Gentec-cursor-estanterias-tregec\assets")
PHOTO = ASSETS / (
    "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_"
    "WhatsApp_Image_2026-08-07_at_3.36.24_PM-029b80a9-4e63-45da-b78a-f8b06be01984.png"
)
BLOB_REF = ASSETS / "meccha-blob-white-crouch-ref.png"
OUT = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\boceto")
OUT.mkdir(parents=True, exist_ok=True)

EMBER = (224, 138, 43)
IG_W, IG_H = 1080, 1350

# AGC: Hide inside green bin, left shelving — original photo coords (768×1024).
PLACEMENT = {
    "xy": (52, 342),
    "width": 56,
    "brightness": 0.96,
    "sample": (48, 335, 118, 405),
}


def cutout_green(im: Image.Image) -> Image.Image:
    """AGC: Chroma-key the bright green studio background from the game blob ref."""
    arr = np.array(im.convert("RGBA"))
    rgb = arr[:, :, :3].astype(np.float32)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    # AGC: Pure green screen + lighter green spill.
    green_dom = (g > 120) & (g > r + 40) & (g > b + 40)
    green_bright = (g > 200) & (r < 120) & (b < 120)
    mask = green_dom | green_bright
    arr[:, :, 3] = np.where(mask, 0, arr[:, :, 3])
    # AGC: Soften alpha edge for cleaner composite.
    alpha = Image.fromarray(arr[:, :, 3], "L").filter(ImageFilter.GaussianBlur(0.6))
    arr[:, :, 3] = np.array(alpha)
    out = Image.fromarray(arr, "RGBA")
    bbox = out.getbbox()
    return out.crop(bbox) if bbox else out


def sample_color(im: Image.Image, box: tuple[int, int, int, int]) -> tuple[int, int, int]:
    # AGC: Median color from hide region (eyedropper like in-game).
    crop = np.array(im.convert("RGB").crop(box))
    med = np.median(crop.reshape(-1, 3), axis=0)
    return int(med[0]), int(med[1]), int(med[2])


def paint_blob(char: Image.Image, color: tuple[int, int, int]) -> Image.Image:
    """AGC: In-game paint: keep white blob shading, replace hue with sampled surface color."""
    arr = np.array(char).astype(np.float32)
    rgb, alpha = arr[:, :, :3], arr[:, :, 3]
    luma = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0
    target = np.array(color, dtype=np.float32)
    # AGC: Slightly lower contrast when painted so it blends into plastic bins.
    painted = np.clip(target * (0.42 + luma[..., None] * 1.08), 0, 255)
    arr[:, :, :3] = painted
    arr[:, :, 3] = alpha
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def prepare_white(char: Image.Image, brightness: float) -> Image.Image:
    """AGC: Reveal state — pure white game blob before painting."""
    out = ImageEnhance.Brightness(char).enhance(brightness)
    out = ImageEnhance.Contrast(out).enhance(1.02)
    return out


def paste_blob(
    base: Image.Image,
    blob: Image.Image,
    xy: tuple[int, int],
    width: int,
) -> tuple[Image.Image, tuple[int, int, int, int]]:
    """AGC: Paste blob with subtle contact shadow; returns canvas + bbox."""
    w = width
    h = int(blob.height * (w / blob.width))
    blob = blob.resize((w, h), Image.Resampling.LANCZOS)

    shadow = Image.new("RGBA", (w + 12, h + 12), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.ellipse((3, h // 2, w + 6, h + 8), fill=(0, 0, 0, 45))
    shadow = shadow.filter(ImageFilter.GaussianBlur(4))

    canvas = base.convert("RGBA")
    canvas.alpha_composite(shadow, (xy[0] - 3, xy[1] + h // 3))
    canvas.alpha_composite(blob, xy)
    bbox = (xy[0], xy[1], xy[0] + w, xy[1] + h)
    return canvas, bbox


def to_ig(im: Image.Image) -> Image.Image:
    """AGC: Center-crop original photo to 4:5 and upscale — background stays the real photo."""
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


def map_bbox(bbox: tuple[int, int, int, int], src_size: tuple[int, int]) -> tuple[int, int, int, int]:
    sw, sh = src_size
    new_h = int(sw / (IG_W / IG_H))
    top = (sh - new_h) // 2
    y1, y2 = bbox[1] - top, bbox[3] - top
    scale = IG_W / sw
    return (
        int(bbox[0] * scale),
        int(y1 * scale),
        int(bbox[2] * scale),
        int(y2 * scale),
    )


def add_reveal_circle(im: Image.Image, bbox: tuple[int, int, int, int]) -> Image.Image:
    """AGC: Clean orange ring like KRÜ reveal slides."""
    layer = im.convert("RGBA")
    overlay = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    x1, y1, x2, y2 = bbox
    cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
    rw = (x2 - x1) / 2 + 22
    rh = (y2 - y1) / 2 + 22
    for i, a in ((14, 35), (7, 80), (3, 140)):
        d.ellipse(
            (cx - rw - i, cy - rh - i, cx + rw + i, cy + rh + i),
            outline=(*EMBER, a),
            width=5,
        )
    d.ellipse((cx - rw, cy - rh, cx + rw, cy + rh), outline=(*EMBER, 255), width=6)
    return Image.alpha_composite(layer, overlay).convert("RGB")


def verify_unchanged(original: Image.Image, edited: Image.Image, margin: int = 2) -> dict[str, object]:
    """AGC: Prove only the blob region changed on the source-resolution image."""
    o = np.array(original.convert("RGB"))
    e = np.array(edited.convert("RGB"))
    diff = np.any(o != e, axis=2)
    if not diff.any():
        return {"changed_pixels": 0, "outside_pixels": 0}
    ys, xs = np.where(diff)
    bbox = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    pad = margin
    x1, y1, x2, y2 = bbox
    mask = np.zeros(diff.shape, dtype=bool)
    mask[
        max(0, y1 - pad) : min(diff.shape[0], y2 + pad),
        max(0, x1 - pad) : min(diff.shape[1], x2 + pad),
    ] = True
    outside = diff & ~mask
    return {
        "changed_region_bbox": bbox,
        "changed_pixels": int(diff.sum()),
        "outside_pixels": int(outside.sum()),
    }


def main() -> None:
    src = Image.open(PHOTO).convert("RGB")
    blob_base = cutout_green(Image.open(BLOB_REF))
    blob_base.save(OUT / "blob-cutout-white.png")

    local_color = sample_color(src, PLACEMENT["sample"])
    painted = paint_blob(blob_base, local_color)
    white = prepare_white(blob_base, PLACEMENT["brightness"])

    hidden_src, bbox_src = paste_blob(src, painted, PLACEMENT["xy"], PLACEMENT["width"])
    reveal_src, _ = paste_blob(src, white, PLACEMENT["xy"], PLACEMENT["width"])

    hidden_ig = to_ig(hidden_src)
    reveal_ig = to_ig(reveal_src)
    bbox_ig = map_bbox(bbox_src, src.size)
    reveal_ig = add_reveal_circle(reveal_ig, bbox_ig)

    hidden_ig.save(OUT / "boceto-hidden.jpg", quality=95, subsampling=0)
    reveal_ig.save(OUT / "boceto-reveal.jpg", quality=95, subsampling=0)

    # AGC: Zoom on WHITE reveal blob so user can judge game-accurate shape.
    x1, y1, x2, y2 = bbox_ig
    pad = 40
    crop = reveal_ig.crop(
        (
            max(0, x1 - pad),
            max(0, y1 - pad),
            min(IG_W, x2 + pad),
            min(IG_H, y2 + pad),
        )
    )
    zoom = crop.resize((min(900, crop.width * 3), min(900, crop.height * 3)), Image.Resampling.LANCZOS)
    zoom.save(OUT / "boceto-zoom.jpg", quality=95, subsampling=0)

    check = verify_unchanged(src, hidden_src.convert("RGB"))
    lines = [
        "BOCETO V2 — blob juego (blanco en reveal, pintado en hidden)",
        f"original_size={src.size}",
        f"character_bbox={bbox_src}",
        f"sample_color={local_color}",
        f"changed_region_bbox={check['changed_region_bbox']}",
        f"changed_pixels={check['changed_pixels']}",
        f"outside_pixels={check['outside_pixels']}",
        f"blob_ref={BLOB_REF.name}",
    ]
    (OUT / "verificacion.txt").write_text("\n".join(lines), encoding="utf-8")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
