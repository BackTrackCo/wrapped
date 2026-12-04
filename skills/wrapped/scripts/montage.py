#!/usr/bin/env python3
"""Put images side by side on one board, for comparing samples or showing all cards.

  python montage.py OUT.jpg HEIGHT IMAGE [IMAGE ...] [--cols N]

Every image is scaled to HEIGHT pixels high. Needs: pillow.
"""
import argparse

from PIL import Image


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("out")
    ap.add_argument("height", type=int)
    ap.add_argument("images", nargs="+")
    ap.add_argument("--cols", type=int, default=0)
    args = ap.parse_args()

    ims = [Image.open(f).convert("RGB") for f in args.images]
    ims = [im.resize((round(im.width * args.height / im.height), args.height), Image.Resampling.LANCZOS) for im in ims]
    cols = args.cols or len(ims)
    rows = [ims[i:i + cols] for i in range(0, len(ims), cols)]
    gap = 8
    width = max(sum(im.width for im in row) + gap * (len(row) + 1) for row in rows)
    board = Image.new("RGB", (width, (args.height + gap) * len(rows) + gap), (40, 40, 40))
    for r, row in enumerate(rows):
        x = gap
        for im in row:
            board.paste(im, (x, gap + r * (args.height + gap)))
            x += im.width + gap
    board.save(args.out, quality=92)
    print(args.out, board.size)


if __name__ == "__main__":
    main()
