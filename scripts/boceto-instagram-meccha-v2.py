# AGC: Bocetos de camuflaje para n3, n4 y n5 imitando el fantasma de la foto n1.
"""AGC: Render ghost-blend variants (like n1) for the last three challenges, lossless PNG."""

from __future__ import annotations

import importlib.util
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

FIX = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\scripts\fix-instagram-meccha-v2-camuflaje.py")
spec = importlib.util.spec_from_file_location("meccha_fix", FIX)
fix = importlib.util.module_from_spec(spec)
assert spec.loader is not None
spec.loader.exec_module(fix)

POSES_DIR = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\poses")
BOCETOS = Path(r"C:\Users\Gentec\.cursor\estanterias-tregec\marketing\instagram-meccha-v2\bocetos")
BOCETOS.mkdir(parents=True, exist_ok=True)

# AGC: n1 se ve como un velo blanco translucido; estos son los tres niveles a elegir.
VARIANTS = [
    ("a-suave", 0.22, 0.10),
    ("b-medio", 0.32, 0.14),
    ("c-visible", 0.44, 0.18),
]


def save_zoom(im: Image.Image, bbox: tuple[int, int, int, int], path: Path) -> None:
    """AGC: 4x crop around the hide so the boceto can be judged on screen."""
    x0, y0, x1, y1 = bbox
    pad = 80
    crop = im.crop((max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad))
    crop = crop.resize((crop.width * 4, crop.height * 4), Image.Resampling.LANCZOS)
    crop.save(path)


def main() -> None:
    """AGC: Three camouflage strengths per photo, full size PNG plus zoom, no recompression."""
    report: list[str] = ["BOCETOS n3-n5 — velo tipo n1 (PNG sin perdida)"]
    for pair in fix.PAIRS:
        if not pair["fix"]:
            continue
        n = pair["n"]
        desafio = Image.open(pair["desafio"]).convert("RGB")
        revelacion = Image.open(pair["revelacion"]).convert("RGB")
        bbox = fix.locate_doll(desafio, revelacion)
        base_doll = Image.open(POSES_DIR / f"{pair['pose']}.png").convert("RGBA")
        if pair["mirror"]:
            base_doll = ImageOps.mirror(base_doll)
        x, y, width = fix.place_from_bbox(base_doll, bbox)

        save_zoom(revelacion, bbox, BOCETOS / f"n{n}-0-referencia-revelacion.png")
        for name, veil, rim in VARIANTS:
            ghost = fix.ghost_like_n1(base_doll, desafio, (x, y), width, veil, rim)
            canvas = desafio.convert("RGBA")
            canvas.alpha_composite(ghost, (x, y))
            out_im = canvas.convert("RGB")
            used = (x, y, x + ghost.width, y + ghost.height)
            out_im.save(BOCETOS / f"n{n}-{name}.png")
            save_zoom(out_im, used, BOCETOS / f"n{n}-{name}-zoom.png")
            report.append(f"n{n} {name} xy=({x},{y}) w={width} veil={veil} rim={rim}")

    text = "\n".join(report)
    (BOCETOS / "bocetos.txt").write_text(text, encoding="utf-8")
    print(text)


if __name__ == "__main__":
    main()
