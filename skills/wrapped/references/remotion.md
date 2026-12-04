# The Remotion starter

Use this when the film needs animation in code: exact timing, layered parts that move on their own, set type, masks, paths, procedural patterns, or clips and stills assembled with a cue-exact soundtrack. It is one method. A film cut from generated clips may need only ffmpeg, and cards may need only HTML or direct image generation (`references/making.md`).

The starter is a set of helpers and a short demo. It has no look of its own. Do not treat the demo as a template.

## Setup

Copy `assets/remotion-starter/` to `wrapped/film/`, then install once:

```bash
cd wrapped/film && npm install
```

It needs Node.js 18 or newer. The first render downloads a headless browser, about 100 MB.

Remotion is free for individuals and for companies of up to three people. Larger companies need a licence (https://www.remotion.dev/license). Tell the person if that may apply to them.

## What is in it

- `src/theme.ts`: size, frame rate, colours, font, and how rough and jittery hand-made lines are. Set these from the direction sheet first. Set `rough` and `boil` to 0 for a clean look.
- `src/Film.tsx`: the start frame of every scene in one table (`T`), and the scenes. The demo there is two scenes drawn in code so the project renders before any art exists. Replace it.
- `src/Sound.tsx`: the music file and a list of sound cues by frame.
- `src/lib.tsx`: the helpers below.
- `tools/stills.mjs`: renders chosen frames as images.

| Helper | Does |
|---|---|
| `ip(frame, startFrame, endFrame, from, to)` | A value that moves from `from` to `to` between two frames, eased, and holds |
| `sp(frame, start)` | A spring from 0 to 1 that starts at a frame, for things that arrive |
| `boil(frame, seed)` | Small stepped jitter, for hand-made art |
| `wipe(progress, dir)` | A ragged brush-edge reveal, as a clip-path. Use a plain clip or a fade when the look is clean |
| `circle(x, y, r)` | A circular reveal, as a clip-path |
| `Plate` | A complete scene image that fills the frame |
| `Layer` | One cut-out image placed by its centre, with scale, rotation, opacity and clip |
| `Words` | A line of text in the theme font, revealed with a wipe |
| `Stroke`, `Svg`, `Defs` | Lines that draw themselves, roughened to look hand-made |
| `makeCurve` | A path sampled by distance, to move something along a route |

These helpers make some things easy: springs, wipes, cut-outs. Easy is not the same as right. If the direction is a slow cinematic diary, most of them are not needed. Write what the direction needs.

## Working

Put images in `public/art/` and audio in `public/audio/`. `scripts/cut_layers.py` can write cut-out layers there and record their sizes in `src/layers.json`, which `Layer` reads:

```bash
python <skill>/scripts/cut_layers.py sheet.jpg wrapped/film/public/art --names a,b,c --rows 2 \
  --manifest wrapped/film/src/layers.json --contact wrapped/samples/layers.png
```

Check layout with stills. They are fast:

```bash
node tools/stills.mjs out/test 0.5 0 45 90 150
```

To use a generated video clip, put it in `public/` and place it with Remotion's `<OffthreadVideo>` inside a `<Sequence>`. Set words and exact elements over it in code.

For another aspect ratio, add a second `<Composition>` in `src/Root.tsx` with its own size and lay the scenes out again.

Render, then review the file (`references/review.md`):

```bash
npx remotion render src/index.ts Film ../final/film.mp4 --crf=18
```

Do not start the Remotion studio and leave it running. Stills and renders are enough.

## Notes from use

- Scenes should overlap by a few frames so a transition can use both.
- Change timing in the `T` table only, and move the sound cues when you do.
- The rough-line filter uses frame-pixel units on purpose. With the default units, straight horizontal and vertical lines do not render.
- A plate that only drifts or scales is a slideshow. Use `Plate` under an action, not as the action.
- `Plate` fills the frame. When the picture area is smaller (a band, a border), place the image with `Layer`.
- `theme.font` is a CSS font list. For a font file, put it in `public/fonts/` and load it with a `FontFace` and `delayRender`, or with the `@remotion/fonts` package at the same version as Remotion. Then check a still for a fallback font.
