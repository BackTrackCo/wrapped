#!/usr/bin/env python3
"""Take a palette from reference images or the person's photographs.

  python palette.py IMAGE [IMAGE ...] [--n 6] [--swatch OUT.png]

Prints the main colours as hex with their share of the area, most used first.
Needs: pillow.
"""
import argparse
import colorsys

from PIL import Image


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("images", nargs="+")
    ap.add_argument("--n", type=int, default=6)
    ap.add_argument("--swatch", default=None)
    args = ap.parse_args()

    tiles = [Image.open(f).convert("RGB").resize((96, 96), Image.Resampling.LANCZOS) for f in args.images]
    strip = Image.new("RGB", (96 * len(tiles), 96))
    for i, t in enumerate(tiles):
        strip.paste(t, (i * 96, 0))
    q = strip.quantize(colors=args.n, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[: args.n * 3]
    counts = sorted(q.getcolors(), reverse=True)
    total = sum(c for c, _ in counts)
    colours = []
    for count, idx in counts:
        r, g, b = pal[idx * 3: idx * 3 + 3]
        _, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        colours.append((r, g, b))
        print(f"#{r:02x}{g:02x}{b:02x}  {100 * count / total:4.1f}%  saturation {s:.2f}  brightness {v:.2f}")
    if args.swatch:
        sw = Image.new("RGB", (120 * len(colours), 120))
        for i, c in enumerate(colours):
            sw.paste(Image.new("RGB", (120, 120), c), (i * 120, 0))
        sw.save(args.swatch)
        print(args.swatch)


if __name__ == "__main__":
    main()
