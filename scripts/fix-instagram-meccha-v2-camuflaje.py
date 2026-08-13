# AGC: Correccion puntual: n3-n5 desafio conservan el muneco camuflado (sin borrar).
"""AGC: Keep n1/n2 as-is. Paint the doll onto n3-n5 challenges at the orange-ring spots."""

from __future__ import annotations

import importlib.util
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

ASSETS = Path(
    r"C:\Users\Gentec\.cursor\projects\c-Users-Gentec-cursor-estanterias-tregec-marketing-instagram-meccha-v2\assets"
)
OUT = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\para-subir")
POSES_DIR = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\poses")
DIAG = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\boceto\diag")
OUT.mkdir(parents=True, exist_ok=True)
DIAG.mkdir(parents=True, exist_ok=True)

BUILD = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\scripts\build-instagram-meccha-v2.py")
spec = importlib.util.spec_from_file_location("meccha_build", BUILD)
mod = importlib.util.module_from_spec(spec)
assert spec.loader is not None
spec.loader.exec_module(mod)

PREFIX = "c__Users_Gentec_AppData_Roaming_Cursor_User_workspaceStorage_ae936a0b33e5cbc04c6de4ae1b0be47d_images_"
EMBER = np.array([224.0, 138.0, 43.0], dtype=np.float32)

PAIRS = [
    {
        "n": 1,
        "fix": False,
        "desafio": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM-8cad14e9-ea5f-4f72-ac6c-d551beccd3a8.png",
        "revelacion": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__1_-ccf76b51-1d1e-4a0b-bfc8-83e4fef07fcc.png",
        "pose": "pie",
        "mirror": False,
    },
    {
        "n": 2,
        "fix": False,
        "desafio": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__2_-0554ebec-517c-470b-a67f-11e4093391f4.png",
        "revelacion": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__3_-4dc0babf-af63-4b6c-b8f0-b55033ae2453.png",
        "pose": "arriba",
        "mirror": False,
    },
    {
        "n": 3,
        "fix": True,
        "desafio": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__4_-32976819-ae87-409d-a5d4-82436ce87f00.png",
        "revelacion": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__5_-85499dfd-124f-46e7-a335-5e43129d9c07.png",
        "pose": "circulo",
        "mirror": False,
        "veil": 0.17,
        "rim": 0.08,
        "scale": 0.74,
        "nudge": (4, -6),
    },
    {
        "n": 4,
        "fix": True,
        "desafio": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__6_-8d2ef0fc-8cb2-411d-a62d-baa87d6b163d.png",
        "revelacion": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__7_-0eb69c26-f358-4646-95e2-9f78512af0e8.png",
        "pose": "pie",
        "mirror": True,
        "veil": 0.20,
        "rim": 0.09,
        "scale": 0.74,
        "nudge": (3, -4),
    },
    {
        "n": 5,
        "fix": True,
        "desafio": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__8_-8e14844c-7f34-4431-9b3f-cb2cee3833cf.png",
        "revelacion": ASSETS / f"{PREFIX}WhatsApp_Image_2026-08-12_at_11.21.35_PM__9_-fea84482-dde1-4eb9-a383-dc2fc8496876.png",
        "pose": "circulo2",
        "mirror": False,
        "veil": 0.11,
        "rim": 0.05,
        "scale": 0.64,
        "nudge": (0, -18),
    },
]


def connected_components(mask: np.ndarray) -> list[tuple[int, int, int, int, int]]:
    """AGC: 8-connected components as (area, x0, y0, x1, y1)."""
    h, w = mask.shape
    seen = np.zeros(mask.shape, dtype=bool)
    ys, xs = np.where(mask)
    comps: list[tuple[int, int, int, int, int]] = []
    for y, x in zip(ys, xs):
        if seen[y, x]:
            continue
        stack = [(int(y), int(x))]
        seen[y, x] = True
        pts_y: list[int] = []
        pts_x: list[int] = []
        while stack:
            cy, cx = stack.pop()
            pts_y.append(cy)
            pts_x.append(cx)
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if dy == 0 and dx == 0:
                        continue
                    ny, nx = cy + dy, cx + dx
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        stack.append((ny, nx))
        comps.append((len(pts_x), min(pts_x), min(pts_y), max(pts_x), max(pts_y)))
    return comps


def ring_bbox(rev: np.ndarray) -> tuple[int, int, int, int]:
    """AGC: Bbox of the hand-drawn orange oval on the reveal frame."""
    dist = np.linalg.norm(rev.astype(np.float32) - EMBER, axis=2)
    raw = dist < 42
    closed = Image.fromarray((raw.astype(np.uint8) * 255), "L")
    closed = closed.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    comps = [c for c in connected_components(np.array(closed) > 128) if c[0] >= 200]
    if not comps:
        raise RuntimeError("No se encontro el ovalo naranja")
    comps.sort(reverse=True)
    _, x0, y0, x1, y1 = comps[0]
    for area, xx0, yy0, xx1, yy1 in comps[1:]:
        cx, cy = (xx0 + xx1) / 2, (yy0 + yy1) / 2
        if x0 - 24 <= cx <= x1 + 24 and y0 - 24 <= cy <= y1 + 24:
            x0, y0 = min(x0, xx0), min(y0, yy0)
            x1, y1 = max(x1, xx1), max(y1, yy1)
    return x0, y0, x1, y1


def locate_doll(desafio: Image.Image, revelacion: Image.Image) -> tuple[int, int, int, int]:
    """AGC: White doll bbox inside the orange ring, using the challenge frame as background."""
    des = np.array(desafio.convert("RGB"))
    rev = np.array(revelacion.convert("RGB"))
    rx0, ry0, rx1, ry1 = ring_bbox(rev)
    crop_rev = rev[ry0 : ry1 + 1, rx0 : rx1 + 1]
    crop_des = des[ry0 : ry1 + 1, rx0 : rx1 + 1]
    orange = np.linalg.norm(crop_rev.astype(np.float32) - EMBER, axis=2) < 50
    luma = crop_rev.mean(axis=2)
    diff = np.abs(crop_rev.astype(np.float32) - crop_des.astype(np.float32)).sum(axis=2)
    doll = (luma > 155) & (~orange) & (diff > 25)
    ys, xs = np.where(doll)
    if len(xs) < 80:
        raise RuntimeError("No se encontro el muneco blanco dentro del ovalo")
    return rx0 + int(xs.min()), ry0 + int(ys.min()), rx0 + int(xs.max()) + 1, ry0 + int(ys.max()) + 1


def place_from_bbox(
    doll: Image.Image,
    bbox: tuple[int, int, int, int],
    scale: float = 1.0,
    nudge: tuple[int, int] = (0, 0),
) -> tuple[int, int, int]:
    """AGC: Fit pose height to the revealed doll; sit on the same feet line, shrunk by `scale`."""
    x0, y0, x1, y1 = bbox
    det_h = max(1, y1 - y0)
    pose_w, pose_h = doll.size
    width = max(14, int(round(pose_w * (det_h / pose_h) * scale)))
    height = int(round(doll.height * (width / max(doll.width, 1))))
    cx = (x0 + x1) // 2
    return cx - width // 2 + nudge[0], y1 - height + nudge[1], width


def ghost_like_n1(
    doll: Image.Image,
    photo: Image.Image,
    xy: tuple[int, int],
    width: int,
    veil: float,
    rim: float,
) -> Image.Image:
    """AGC: Translucent white doll over the photo, exactly the look of n1 inside the green bin."""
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
    rgb = d[:, :, :3]
    luma = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0

    # AGC: El velo sigue la iluminacion propia del muneco: menos en las sombras, mas en el brillo.
    veil_map = np.clip(veil * (0.45 + 0.85 * luma), 0.0, 0.85)
    lit = np.clip(region * (0.55 + 0.75 * luma[..., None]) + 255.0 * 0.45 * luma[..., None], 0, 255)
    painted = region * (1.0 - veil_map[..., None]) + lit * veil_map[..., None]

    # AGC: Borde interior apenas mas oscuro para que la silueta se lea (como las piernas en n1).
    if rim > 0:
        core = Image.fromarray((alpha * 255).astype(np.uint8), "L").filter(ImageFilter.MinFilter(3))
        core_a = np.array(core.filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255.0
        edge = np.clip(alpha - core_a, 0, 1)
        painted = painted * (1.0 - rim * edge[..., None])

    d[:, :, :3] = np.clip(painted, 0, 255)
    out = Image.fromarray(d.astype(np.uint8), "RGBA")
    a = out.split()[3].filter(ImageFilter.GaussianBlur(0.6))
    out.putalpha(a)
    return out


def save_png(im: Image.Image, path: Path) -> None:
    """AGC: Lossless export; same pixel size, no JPEG artifacts on the racks."""
    im.convert("RGB").save(path, format="PNG", optimize=True)


def save_zoom(im: Image.Image, bbox: tuple[int, int, int, int], path: Path) -> None:
    """AGC: Crop around the hide for visual QA."""
    x0, y0, x1, y1 = bbox
    pad = 70
    crop = im.crop((max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad))
    crop = crop.resize((crop.width * 3, crop.height * 3), Image.Resampling.NEAREST)
    crop.save(path)


def main() -> None:
    """AGC: Write the 10 carousel slides; only n3-n5 challenges get the missing chameleon."""
    report: list[str] = ["CORRECCION puntual n3-n5: muneco camuflado, no borrado"]
    slide = 1
    for pair in PAIRS:
        desafio = Image.open(pair["desafio"]).convert("RGB")
        revelacion = Image.open(pair["revelacion"]).convert("RGB")
        bbox = locate_doll(desafio, revelacion)
        report.append(f"n{pair['n']} size={desafio.size} doll_bbox={bbox} fix={pair['fix']}")

        if pair["fix"]:
            doll = Image.open(POSES_DIR / f"{pair['pose']}.png").convert("RGBA")
            if pair["mirror"]:
                doll = ImageOps.mirror(doll)
            x, y, width = place_from_bbox(doll, bbox, pair["scale"], pair["nudge"])
            ghost = ghost_like_n1(doll, desafio, (x, y), width, pair["veil"], pair["rim"])
            canvas = desafio.convert("RGBA")
            canvas.alpha_composite(ghost, (x, y))
            hidden_rgb = canvas.convert("RGB")
            used = (x, y, x + ghost.width, y + ghost.height)
            check = mod.verify(desafio, hidden_rgb)
            report.append(
                f"  xy=({x},{y}) w={width} veil={pair['veil']} rim={pair['rim']} "
                f"changed={check['changed']} outside={check['outside']}"
            )
            save_zoom(hidden_rgb, used, DIAG / f"n{pair['n']}-desafio-zoom.png")
            save_zoom(revelacion, bbox, DIAG / f"n{pair['n']}-revelacion-zoom.png")
        else:
            hidden_rgb = desafio
            save_zoom(hidden_rgb, bbox, DIAG / f"n{pair['n']}-desafio-zoom.png")
            save_zoom(revelacion, bbox, DIAG / f"n{pair['n']}-revelacion-zoom.png")

        save_png(hidden_rgb, OUT / f"{slide:02d}-n{pair['n']}-desafio.png")
        save_png(revelacion, OUT / f"{slide + 1:02d}-n{pair['n']}-revelacion.png")
        slide += 2

    text = "\n".join(report)
    (OUT / "verificacion.txt").write_text(text, encoding="utf-8")
    print(text)


if __name__ == "__main__":
    main()
