"""Make a white-ground ("Sheet" theme) version of a dark-ground diagram frame.

Usage:
  python3 -I tools/make-light.py SOURCE OUTPUT.jpg [--crop LEFT,TOP,RIGHT,BOTTOM] [--dark-out DARK.jpg]

What it does: neutral pixels (the dark background, grey and white wireframe) have
their lightness flipped and levelled so the old background becomes clean white;
coloured pixels (routes, colour bars) keep hue and saturation and are placed at a
lightness that reads on white. Same method as the approved homepage sample.
With --crop the same crop is applied first (use it to remove letterbox bars), and
--dark-out also saves the cropped original so both theme sources share one ratio.

Needs Pillow and numpy. This is a one-off authoring tool; the site build does not run it.
"""
import argparse
import os

import numpy as np
from PIL import Image


def to_light(im: Image.Image) -> Image.Image:
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255
    mx, mn = a.max(2), a.min(2)
    L = (mx + mn) / 2
    d = mx - mn
    S = np.where(d == 0, 0, d / (1 - np.abs(2 * L - 1) + 1e-6)).clip(0, 1)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = d > 1e-6
    rc = np.where(m, (mx - r) / (d + 1e-9), 0)
    gc = np.where(m, (mx - g) / (d + 1e-9), 0)
    bc = np.where(m, (mx - b) / (d + 1e-9), 0)
    H = np.where(r == mx, bc - gc, np.where(g == mx, 2 + rc - bc, 4 + gc - rc))
    H = (H / 6) % 1
    colour = np.clip((d - 0.10) / 0.10, 0, 1)  # 0 = neutral, 1 = colour
    Nn = 1 - L
    Nn = np.clip((Nn - 0.10) / (0.86 - 0.10), 0, 1)
    Nn = np.where(Nn > 0.93, 1.0, Nn)
    Nn = 0.10 + Nn * 0.90
    Cn = np.clip(1 - L, 0.30, 0.48)
    Ln = Nn * (1 - colour) + Cn * colour
    S = S * colour

    def hue2rgb(p, q, t):
        t = t % 1
        return np.where(t < 1 / 6, p + (q - p) * 6 * t,
                        np.where(t < 1 / 2, q, np.where(t < 2 / 3, p + (q - p) * (2 / 3 - t) * 6, p)))

    q = np.where(Ln < 0.5, Ln * (1 + S), Ln + S - Ln * S)
    p = 2 * Ln - q
    out = np.stack([hue2rgb(p, q, H + 1 / 3), hue2rgb(p, q, H), hue2rgb(p, q, H - 1 / 3)], 2)
    out = np.where(S[..., None] < 1e-6, Ln[..., None], out)
    return Image.fromarray((out.clip(0, 1) * 255).round().astype(np.uint8))


def save(im: Image.Image, path: str) -> None:
    im.save(path, "JPEG", quality=90, optimize=True, progressive=True, subsampling="4:4:4")
    print(path, im.size, round(os.path.getsize(path) / 1024), "KB")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("source")
    ap.add_argument("output")
    ap.add_argument("--crop")
    ap.add_argument("--dark-out")
    a = ap.parse_args()
    im = Image.open(a.source).convert("RGB")
    if a.crop:
        im = im.crop(tuple(int(v) for v in a.crop.split(",")))
    if a.dark_out:
        save(im, a.dark_out)
    save(to_light(im), a.output)


if __name__ == "__main__":
    main()
