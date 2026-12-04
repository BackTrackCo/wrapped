# Art direction

Art direction gives the chosen concept its exact form: the pictures, the type, how things move, the sound and the atmosphere. It serves a concept and does not replace one. This file is used twice: its research section during the concept step, for each concept before its board, and the rest after one concept is chosen.

## Where a direction comes from

Start from the person and the concept, not from what is easy to produce.

- **Their taste.** What they wear, watch, read and listen to. Artists, films or designers they named. Their own site, their drawings, the way they frame a photograph.
- **Their photographs are one clue.** A palette taken from them (`scripts/palette.py`) shows what they are drawn to. It is not a complete direction. Do not build a whole identity from the dominant colours of a camera roll.
- **The concept's feeling.** A restless year and a quiet year need different pictures.
- **Where it will be seen.** A feed post seen for two seconds and a film watched with sound on are different jobs.
- **What they said they want**, in their words. Their stated taste wins over yours.

## Research: study real work

Look at actual creative work before you fix a look. `references/visual-reference-library.md` is the place to start: graphic and editorial design, photography, illustration, title sequences and motion.

1. **Select.** For each concept, pick two to four references that solve different problems for it: for example the hierarchy of a cover, how a photograph is composed, how one scene becomes the next, a texture. Then search for references specific to this person: the work of the artists and films they named, the field they work in, the visual culture of the place and tradition they come from.
2. **Inspect.** Open the work and look at the images, the pages or the video frames. A title or a written description is not a look. If you cannot open images or video in this session, say so in `refs/research.md`. Do not claim that you studied something you only read about.
3. **Record** in `wrapped/refs/research.md`, for each reference: the link, the specific frame or page, the design choice you can see, why it works, and how the principle behind it could become a new composition here. Look at composition, hierarchy, type, colour relationships, light, texture, how the story is told in pictures, pacing and motion.
4. **Apply the principle in an original way.** Do not copy a layout, a character, a signature style or a brand. Do not use an artist's or a brand's name in a prompt: describe what you see. A brand name in a prompt invites its logo.

In guided mode, show the person the references with their links. People choose better from real examples than from adjectives.

## When the person brings the direction

- **A name with no images** (a publisher, a series, a tradition, an artist): treat it as a description. Look at real examples, then put the qualities in the prompt and never the name.
- **A description:** fill in the concept worksheet for it and make one board (`references/concepts.md`, "Who chooses"). Use their words for colour and mood. Do not swap in a nearby style that is easier to produce.
- **Images or a moodboard:** put them in `wrapped/refs/` and look at each one. Tell the person in a few lines what you take from them: palette, mark and texture, shape and space, composition, mood.
- **Films and music:** name what you take: the pace of the cutting, the framing, the colour grade, the instruments, the tempo.
- Some tools take a reference image as input. Send one only if the person agrees to it going to that service.

Approval of a board is approval of the concept and the look. It is not approval of the content: that is the storyboard or the short list.

## The direction sheet

Write `wrapped/direction.md` for the chosen concept. One page:

- **Concept.** The idea in one sentence, and the feeling at the start and at the end.
- **Look.** Medium, texture, light, palette by name.
- **Composition.** How frames are built: deep or flat, crowded or spare, where the subject sits, how the framing changes from scene to scene.
- **Type.** The typeface or hand, how large, and its role. One family or several, as the concept needs.
- **Photographs and real material.** Which real images carry the piece, and how generated pictures sit beside them.
- **Motion.** How things move in this world: boiling paint, stepped paper, a slow camera, hard cuts.
- **Transitions.** The idea that connects scenes.
- **Sound.** The music's genre, instruments, tempo and energy, where that choice comes from in this person's taste, and the kind of sound effects, if any.
- **Atmosphere.** Time of day, weather, season, the feeling in the air.
- **Continuity.** What makes it one work: a visual rule, a motif, a rhythm, a palette family, a framing device, a figure. Continuity is not repetition. The same layout in every scene is repetition. Not every direction needs a recurring character, one typeface or one palette.
- **Not this.** What to keep out.

Then write the **style paragraph**: a few sentences that fix the look, used in every image prompt. It is the main reason separate images look like one work. It states the medium and texture, the shape language, the light, the palette, what to avoid for this look, and the recurring figure or motif if there is one.

Keep the setting and the background out of it, because they change by prompt. A complete scene names its own place. A sheet of parts to cut out asks for a plain flat ground with no texture. A scene made without a part that will move by itself says so ("no <figure>").

```text
<Medium or photographic treatment, and its texture>, <shape language>, <light>, no <things to avoid>.
Palette: <colours by name, as many or as few as the look needs>.
<A recurring figure or motif, if the direction has one, described so that it can be repeated exactly>.
```

## Samples and boards

- If the look depends on set type or a layout device (a band, a border, a grid), put it on the frame with Pillow or HTML. The person must judge the real thing.
- Compare at phone size. If the subject or the words are not readable there, the composition is wrong.
- Put the frame beside the reference it learned from. If it is clearly weaker, find out why before you make more.
- Test more than one model on the same prompt when the look is unusual. Models differ a lot by medium (`references/tools.md`).
- Use cheap drafts to explore compositions. Use the best model you have for anything the person will judge the look by.
- Throw away a frame that looks generic. Signs of a default AI image: glossy surfaces, symmetrical centred subjects, the same pretty face, detail everywhere and no place for the eye to rest.

## What generators get wrong

- **Text.** Short text is usually right, but words get split or misspelled. Give explicit line breaks and check every take.
- **Counts and order.** A request for an exact sequence of eight things came back wrong on one take in two.
- **Empty or crowded areas.** Say where the subject sits and where the calm area for words is.
- **Sizes.** Many tools return their own size. Check before you plan a layout.
- **Consistency.** The same character on two calls will differ a little. One sheet with several poses keeps it closer.
- **Drift in motion.** An image-to-video model can smooth a textured picture into a cleaner one. Tell it what must not change, and compare the last frame with the first.
