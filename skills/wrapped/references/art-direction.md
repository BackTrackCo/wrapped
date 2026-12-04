# Art direction

The direction is made for this person. It is not picked from a list and it is not the look of the bundled example. It covers everything the viewer senses: the pictures, the type, how things move, the sound and the atmosphere.

## Where a direction comes from

Start from the person and the story, not from what is easy to produce.

- **Their taste.** What they wear, watch, read and listen to. Artists, films or designers they named. The fonts and colours of their own site. The palette of their own photographs (`scripts/palette.py`).
- **The story's mood.** A restless year and a quiet year need different pictures.
- **Where it will be seen.** A feed post seen for two seconds and a film watched with sound on are different jobs.
- **What they said they want**, in their words.

## Research real work

Do this when it helps, and it usually does. If you have web search or a browser, look at actual work before you propose anything: illustration, graphic design, photography, film and title sequences, animation, typography, colour theory, art movements. Look for work that shares something with this person's taste or this story's mood.

- Collect a small set, with links, in `wrapped/refs/research.md`. For each one, write what you would take from it: a palette, a way of composing, a texture, a rhythm of cuts, a way of setting type.
- In guided mode, show the person the references with the links. People choose better from real examples than from adjectives.
- Take qualities, not content. Do not copy a living artist's work or a named character, and do not use an artist's name in a prompt as a shortcut. Describe what you see.

Without web access, work from what you know and say so.

## Kinds of direction

These are examples to widen the search. They are not templates, and the right answer is often something else:

- an immersive illustrated world
- a cinematic diary
- a photographic journal
- a fashion editorial
- a nostalgic scrapbook
- anime-inspired animation
- stop motion with clay, felt or paper
- experimental graphic design or pure typography
- surrealism
- a field guide, a map, a museum label, a zine, a board game, a record sleeve

When you offer options, make them differ in kind: in medium, in feeling and in how the story is told. Three renderings of one concept are not a choice. That mistake cost a full round in the first run. If the person rejects every sample, find out whether the look or the idea is wrong before you make more.

## The three ways in

**They chose "surprise me".** Do the research, make test images in two or three directions for yourself, compare them honestly at phone size, and choose. Say in two lines what you chose and why it fits them.

**Guided.** Make one true scene from their year in two or three directions and show them side by side (`scripts/montage.py`), with the references behind each. Let them choose, mix or ask for something else.

**Custom.** They describe it or give references: images, a moodboard, favourite artworks, films, music.

- If they name a publisher, a series, a tradition or an artist and give no images, treat it as a description. Look at real examples, then put the qualities in the prompt and never the name. A brand name in a prompt invites its logo.
- For a description, write it back as a direction sheet and make one or two samples. Use their words for colour and mood. Do not swap in a nearby style that is easier to produce.
- For images, put them in `wrapped/refs/` and read each one. Tell the person in a few lines what you take from them: palette (`scripts/palette.py wrapped/refs/*`), mark and texture, shape and space, composition, mood.
- For films and music, name what you take: the pace of the cutting, the framing, the colour grade, the instruments, the tempo.
- Some tools take a reference image as input. Send one only if the person agrees to it going to that service.

Approval of a sample is approval of the look. It is not approval of the content.

## The direction sheet

Write `wrapped/direction.md` once the direction is chosen. One page:

- **Look.** Medium, texture, light, palette by name.
- **Composition.** How frames are built: deep or flat, crowded or spare, where the subject sits, how much the framing changes from scene to scene.
- **Type.** One typeface or one hand for all words, and how large.
- **Motion.** How things move in this world: boiling paint, stepped paper, slow camera, hard cuts.
- **Transitions.** The one idea that connects scenes.
- **Sound.** The music's genre, instruments, tempo and energy, where that choice comes from in this person's taste, and the kind of sound effects, if any.
- **Atmosphere.** Time of day, weather, season, the feeling in the air.
- **What holds it together.** A recurring figure, object, shape or framing device, if the direction has one. Not every direction needs a character.
- **Not this.** What to keep out.

Then write the **style paragraph**: a few sentences that fix the look, used in every image prompt. It is the main reason separate images look like one work. It states the medium and texture, the shape language, the light, the palette, what to avoid for this look, and the recurring figure or motif if there is one.

Keep the setting and the background out of it, because they change by prompt. A complete scene names its own place. A sheet of parts to cut out asks for a plain flat ground with no texture. A scene made without a part that will move by itself says so ("no <figure>").

```text
<Medium and its texture>, <shape language>, <light>, no <things to avoid>.
Palette: <colour>, <colour>, <colour>, <colour>, with <rare accent>.
<Recurring figure or motif, in a simple description that can be repeated exactly>.
```

## Samples

- If the look depends on set type or a layout device (a band, a border, a grid), put it on the sample with Pillow or HTML. The person must judge the real thing.
- Compare samples at phone size. If the subject or the words are not readable there, the composition is wrong.
- Test more than one model on the same prompt when the look is unusual. Models differ a lot by medium (`references/tools.md`).
- Use cheap drafts to explore compositions. Use the best model you have for anything the person will judge the look by.
- Throw away a sample that looks generic. Signs of a default AI image: glossy surfaces, symmetrical centred subjects, the same pretty face, detail everywhere and no place for the eye to rest.

## What generators get wrong

- **Text.** Short text is usually right, but words get split or misspelled. Give explicit line breaks and check every take.
- **Counts and order.** A request for an exact sequence of eight things came back wrong on one take in two.
- **Empty or crowded areas.** Say where the subject sits and where the calm area for words is.
- **Sizes.** Many tools return their own size. Check before you plan a layout.
- **Consistency.** The same character on two calls will differ a little. One sheet with several poses keeps it closer.
