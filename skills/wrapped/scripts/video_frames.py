#!/usr/bin/env python3
"""Review a rendered film: a contact sheet of frames, plus size, length and audio level.

  python video_frames.py FILM.mp4 OUT_DIR [--every 3] [--ffmpeg ffmpeg] [--ffprobe ffprobe]

Writes the first frame, one frame every N seconds and the last frame to OUT_DIR,
and OUT_DIR/contact.jpg with all of them in order. Open contact.jpg and look at it.

Needs: pillow, and ffmpeg with ffprobe. Without a system ffmpeg, run this from the
Remotion project folder with --ffmpeg "npx remotion ffmpeg" --ffprobe "npx remotion ffprobe".
"""
import argparse
import json
import os
import re
import shlex
import subprocess
import sys

from PIL import Image, ImageDraw


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("film")
    ap.add_argument("out_dir")
    ap.add_argument("--every", type=float, default=3)
    ap.add_argument("--ffmpeg", default="ffmpeg")
    ap.add_argument("--ffprobe", default="ffprobe")
    args = ap.parse_args()
    ffmpeg, ffprobe = shlex.split(args.ffmpeg), shlex.split(args.ffprobe)
    film = os.path.abspath(args.film)
    os.makedirs(args.out_dir, exist_ok=True)

    probe = run(ffprobe + ["-v", "error", "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate", "-of", "json", film])
    if probe.returncode != 0:
        sys.exit("ffprobe failed: " + probe.stderr.strip()[:300])
    info = json.loads(probe.stdout)
    duration = float(info["format"]["duration"])
    video = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
    audio = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
    print(f"length {duration:.2f} s, {int(info['format']['size']) / 1e6:.1f} MB")
    if video:
        print(f"video {video['codec_name']} {video['width']}x{video['height']} at {video['r_frame_rate']} fps")
    if audio:
        vol = run(ffmpeg + ["-hide_banner", "-i", film, "-vn", "-af", "volumedetect", "-f", "null", "-"])
        mean = re.search(r"mean_volume: ([-\d.]+) dB", vol.stderr)
        peak = re.search(r"max_volume: ([-\d.]+) dB", vol.stderr)
        print(f"audio {audio['codec_name']}, mean {mean.group(1) if mean else '?'} dB, peak {peak.group(1) if peak else '?'} dB")
        if mean and float(mean.group(1)) < -40:
            print("WARNING: the audio is almost silent")
        if peak and float(peak.group(1)) > -0.5:
            print("WARNING: the audio may clip")
    else:
        print("WARNING: no audio track")

    times = [0.0]
    t = args.every
    while t < duration - 0.2:
        times.append(t)
        t += args.every
    times.append(max(0.0, duration - 0.1))
    shots = []
    for t in times:
        path = os.path.join(args.out_dir, f"t{t:06.2f}.jpg")
        r = run(ffmpeg + ["-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.3f}", "-i", film, "-frames:v", "1", "-q:v", "3", path])
        if r.returncode == 0 and os.path.exists(path):
            shots.append((t, path))
    if not shots:
        sys.exit("no frames could be read")

    h = 520
    ims = []
    for t, path in shots:
        im = Image.open(path).convert("RGB")
        im = im.resize((round(im.width * h / im.height), h), Image.Resampling.LANCZOS)
        ImageDraw.Draw(im).rectangle([0, 0, 92, 26], fill=(0, 0, 0))
        ImageDraw.Draw(im).text((6, 6), f"{t:.1f} s", fill=(255, 255, 255))
        ims.append(im)
    cols = min(8, len(ims))
    rows = (len(ims) + cols - 1) // cols
    w = ims[0].width
    board = Image.new("RGB", (cols * (w + 8) + 8, rows * (h + 8) + 8), (40, 40, 40))
    for i, im in enumerate(ims):
        board.paste(im, (8 + (i % cols) * (w + 8), 8 + (i // cols) * (h + 8)))
    out = os.path.join(args.out_dir, "contact.jpg")
    board.save(out, quality=88)
    print(f"{len(shots)} frames, contact sheet: {out}")


if __name__ == "__main__":
    main()
