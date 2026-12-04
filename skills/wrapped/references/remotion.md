# Remotion

Use Remotion when the film needs animation in code: exact timing, parts that move on their own, set type, masks, paths, procedural patterns, or clips and stills assembled with a cue-exact soundtrack. It is one method. A film cut from generated clips may need only ffmpeg, and cards may need only HTML or direct image generation (`references/making.md`).

No project or helper library is bundled, on purpose. A starter carries a way of moving, and every film made from it would move the same way. Write the motion this piece needs, from its direction sheet.

## Setup

Make a small project in `wrapped/film/`: a `package.json` with `remotion`, `@remotion/cli`, `react` and `react-dom`, an entry file that calls `registerRoot`, and one `<Composition>` with the film's size, frame rate and length. Read the current documentation (https://www.remotion.dev/docs) instead of trusting memory for the API.

- Every `remotion` and `@remotion/*` package must be at exactly the same version.
- It needs Node.js 18 or newer. The first render downloads a headless browser, about 100 MB.
- Remotion is free for individuals and for companies of up to three people. Larger companies need a licence (https://www.remotion.dev/license). Tell the person if that may apply to them.

## Working

- Keep the start frame of every scene in one table. Change timing there only, and move the sound cues when you do.
- Let scenes overlap by a few frames so a transition can use both.
- Check layout with stills. They are fast: `npx remotion still src/index.ts <id> out/f90.png --frame=90 --scale=0.5`.
- Put images and audio under `public/` and load them with `staticFile`. `scripts/cut_layers.py --manifest <file>.json` records the size of each cut-out, which you can import to place layers.
- Place a generated video clip with `<OffthreadVideo>` inside a `<Sequence>`, and set words and exact elements over it in code.
- For another aspect ratio, add a second `<Composition>` with its own size and lay the scenes out again.
- For a font file, load it from `public/` with a `FontFace` and `delayRender`, or with `@remotion/fonts`. Then check a still: a missing font falls back without an error.
- Render, then review the file (`references/review.md`): `npx remotion render src/index.ts <id> ../final/film.mp4 --crf=18`.
- Do not start the Remotion studio and leave it running. Stills and renders are enough.

## Traps found in use

- An SVG filter on drawn lines needs `filterUnits="userSpaceOnUse"` with a region in frame pixels. With the default units, straight horizontal and vertical lines do not render.
- A full-frame image that only drifts or scales is a slideshow. Something must happen in the scene.
- Springs, fades and wipes are easy to write, so they end up everywhere. Use the motion the direction sheet names.
