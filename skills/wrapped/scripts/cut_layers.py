#!/usr/bin/env python3
"""Cut a generated sheet into transparent PNG layers.

The sheet is one image with several separate objects (or lines of lettering) on a
plain background. Each object becomes one PNG with soft alpha edges.

  python cut_layers.py SHEET OUT_DIR --names cup,teapot,plant --rows 2
  python cut_layers.py LETTERING OUT_DIR --names title,line2,line3 --lines 3

Objects are named in reading order: row by row, left to right. Give --rows for a
grid sheet. With --lines N the sheet is treated as N lines of lettering, top to
bottom, and every letter is assigned to its line.

Options:
  --mode flood|dist   flood (default): keep everything inside the outline, good for
                      solid objects that contain background-coloured parts.
                      dist: alpha from colour distance, good for soft, loose or
                      see-through shapes (clouds, foliage, brush lettering).
                      One value for all, or a comma list, one per name.
  --canvas R,G,B      shift colours so the sheet's background would equal this
                      colour. Use the film's background so layers from different
                      sheets match each other.
  --manifest FILE     JSON file of {name: [width, height]} to create or update
                      (a film project can import it to place layers).
  --contact FILE      write a contact sheet to check the edges. Look at it.

Needs: pillow, numpy, scipy.
"""
import argparse
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi


def load(path):
    a = np.asarray(Image.open(path).convert("RGB")).astype(float)
    border = np.concatenate([a[:16].reshape(-1, 3), a[-16:].reshape(-1, 3), a[:, :16].reshape(-1, 3), a[:, -16:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(-1))
    return a, bg, dist


def cut(a, bg, dist, box, mode, keep, canvas):
    x0, y0, x1, y1 = box
    c, d = a[y0:y1, x0:x1], dist[y0:y1, x0:x1]
    if mode == "dist":
        alpha = np.clip((d - 16) / 34, 0, 1)
        rgb = (c - (1 - alpha[..., None]) * bg) / np.maximum(alpha[..., None], 0.05)
    else:
        lab, _ = ndi.label(d < 26)
        edge = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1])
        edge.discard(0)
        outside = np.isin(lab, list(edge))
        alpha = np.clip((ndi.gaussian_filter((~outside).astype(float), 0.8) - 0.35) / 0.5, 0, 1)
        rgb = c
    alpha = alpha * keep[y0:y1, x0:x1]
    if canvas is not None:
        rgb = rgb * (canvas / np.maximum(bg, 1))
    im = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype(np.uint8)
    ys, xs = np.where(im[..., 3] > 8)
    if len(ys) == 0:
        return None
    return im[max(ys.min() - 4, 0): ys.max() + 5, max(xs.min() - 4, 0): xs.max() + 5]


def objects(dist, rows, threshold, min_area):
    lab, _ = ndi.label(ndi.binary_dilation(dist > threshold, iterations=16))
    found = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        mask = lab == i
        if mask[sl].sum() < min_area:
            continue
        found.append(((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop), ndi.binary_dilation(mask, iterations=2)))
    h = dist.shape[0]
    found.sort(key=lambda f: (int(((f[0][1] + f[0][3]) / 2) / (h / rows)), f[0][0]))
    return found


def lines(dist, n, threshold):
    ink = dist > threshold
    lab, count = ndi.label(ink)
    if count == 0:
        return []
    cy = np.array([c[0] for c in ndi.center_of_mass(ink, lab, range(1, count + 1))])
    order = np.sort(cy)
    gaps = np.diff(order)
    cuts = np.sort(order[np.argsort(gaps)[-(n - 1):]] + gaps[np.argsort(gaps)[-(n - 1):]] / 2) if n > 1 else np.array([])
    line_of = np.zeros(count + 1, int)
    line_of[1:] = np.searchsorted(cuts, cy) + 1
    line_map = line_of[lab]
    found = []
    for k in range(1, n + 1):
        mask = ndi.binary_dilation(line_map == k, iterations=4)
        ys, xs = np.where(mask)
        if len(ys):
            found.append(((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1), mask))
    return found


def contact(paths, out):
    cell, cols = 240, min(6, max(1, len(paths)))
    rows = (len(paths) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell, rows * cell), (235, 235, 235))
    for i, p in enumerate(paths):
        im = Image.open(p)
        im.thumbnail((cell - 20, cell - 20))
        back = Image.new("RGBA", im.size, (255, 120, 160, 255) if i % 2 else (120, 200, 255, 255))
        back.alpha_composite(im)
        sheet.paste(back.convert("RGB"), ((i % cols) * cell + 10, (i // cols) * cell + 10))
    sheet.save(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("sheet")
    ap.add_argument("out_dir")
    ap.add_argument("--names", required=True, help="comma list, in reading order")
    ap.add_argument("--rows", type=int, default=1)
    ap.add_argument("--lines", type=int, default=0)
    ap.add_argument("--mode", default=None)
    ap.add_argument("--canvas", default=None)
    ap.add_argument("--manifest", default=None)
    ap.add_argument("--contact", default=None)
    ap.add_argument("--threshold", type=float, default=38)
    ap.add_argument("--min-area", type=int, default=2500)
    args = ap.parse_args()

    names = [n.strip() for n in args.names.split(",") if n.strip()]
    default_mode = "dist" if args.lines else "flood"
    modes = (args.mode or default_mode).split(",")
    modes = modes * len(names) if len(modes) == 1 else modes
    if len(modes) != len(names):
        sys.exit("--mode needs one value, or one value per name")
    canvas = np.array([float(v) for v in args.canvas.split(",")]) if args.canvas else None

    a, bg, dist = load(args.sheet)
    found = lines(dist, args.lines, args.threshold) if args.lines else objects(dist, args.rows, args.threshold, args.min_area)
    if len(found) != len(names):
        print(f"WARNING: found {len(found)} pieces but got {len(names)} names. Check the contact sheet; "
              f"adjust --rows, --threshold or --min-area, or regenerate the sheet with more space between objects.", file=sys.stderr)

    os.makedirs(args.out_dir, exist_ok=True)
    manifest = {}
    if args.manifest and os.path.exists(args.manifest):
        manifest = json.load(open(args.manifest))
    written = []
    for i, (box, keep) in enumerate(found):
        name = names[i] if i < len(names) else f"extra_{i - len(names) + 1}"
        mode = modes[i] if i < len(modes) else default_mode
        im = cut(a, bg, dist, box, mode, keep.astype(float), canvas)
        if im is None:
            print(f"WARNING: {name} is empty", file=sys.stderr)
            continue
        path = os.path.join(args.out_dir, name + ".png")
        Image.fromarray(im, "RGBA").save(path)
        manifest[name] = [int(im.shape[1]), int(im.shape[0])]
        written.append(path)
        print(f"{name}.png {im.shape[1]}x{im.shape[0]} ({mode})")
    if args.manifest:
        json.dump(manifest, open(args.manifest, "w"), indent=1)
    if args.contact and written:
        contact(written, args.contact)
        print("contact sheet:", args.contact)


if __name__ == "__main__":
    main()
