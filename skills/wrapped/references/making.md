# Making

Start after the plan is settled for the way the person chose to work.

## Contents

1. Choose the method from the objective
2. Design scenes, not arrangements of assets
3. Motion and transitions
4. Words and exact things
5. Music and sound
6. Order of work
7. Cards, carousels and posters
8. Formats

## 1. Choose the method from the objective

For each scene, write one line: what must the viewer see and feel here? Then pick the method that gives that. No method is the default, and one piece can use several.

| Method | Serves | Watch for |
|---|---|---|
| A complete generated image | A place with atmosphere, depth and light. Stills, cards, posters, and plates for motion | Text, counts, generic look. Retake until it is right |
| Layered illustration | A scene where chosen parts move by themselves, exactly as planned | Parts must sit in the scene: matching light, contact shadows, overlap |
| Image animated into video by a model | Life inside a picture: water, light, cloth, breath, a slow camera move | Morphing faces, hands and text. Short clips. Check every clip |
| Video generated from text | A shot with real camera movement or action that a still cannot give | Cost, drift from the look. Give the style paragraph and check against the stills |
| Their own photographs, artwork and footage | Truth. Nothing generated can replace a real moment or a thing they made | Readable private detail. Photographs from outside the period |
| Video editing | Cutting clips, photographs and music into a diary or journal | Rhythm. Cut on the music |
| Animation in code | Exact timing, text, paths, patterns, masks, anything procedural | It makes cut-outs on flat grounds easy, and that look can take over. See section 2 |
| Typography | Pieces where the words are the picture | Needs real type choices, scale contrast and rhythm |
| Original music and sound design | Mood and pace. Half of how a film feels | You cannot hear it. See section 5 |

To assemble a film, use what fits the methods you chose:

- **Remotion** when you need code animation, exact timing, layered parts or set type. Notes are in `references/remotion.md`. It is one option, not a requirement, and no project is bundled: write the motion this piece needs.
- **ffmpeg** when the film is generated clips or photographs cut together with music. It is often all a cinematic diary needs.
- **HTML and CSS rendered to images** for cards, carousels and typographic work.
- Any other editor or renderer the session has, if it serves the direction better.

Find out what this session can do before you plan around a method (`references/tools.md`). If the direction needs a capability you do not have, say so and offer the nearest honest alternative.

**Real before generated.** When the person has a photograph, a drawing or a clip of the real moment, use it. Generated pictures go around real material: they set a mood, connect two moments or show what no camera saw. They do not recreate a memory that exists, and they are never shown as a record of something.

## 2. Design scenes, not arrangements of assets

The main weakness of the bundled example: several of its scenes are separate illustrated objects placed on a plain background. They move well, but they are not places. That happened because the method was chosen first, and code animation makes cut-outs on a flat ground easy.

For an illustrated or cinematic direction, design each scene as a complete world:

- **An environment.** Where are we? A room, a street, a shore, the inside of an idea.
- **Foreground, middle and background.** Something near the lens, the subject, and something far away.
- **Light and atmosphere.** A time of day, a weather, haze, dust, steam, the colour of the air.
- **A composed frame.** One clear subject, a path for the eye, a calm area if words are needed.
- **Characters that inhabit it.** They stand on something, are lit by the scene's light, are overlapped by things in front of them, and are doing something.
- **Variety inside one work.** Change the framing from scene to scene: wide, close, from above, through a doorway. What stays constant is what the direction sheet names under "Continuity". That can be a palette and a mark, and it can also be only a motif or a rhythm.

Ways to tell more with the picture itself:

- **Visual metaphor.** A year of learning can be a climb. A change of direction can be a road, a door, a tide.
- **The environment changes.** Light moves from morning to evening across the film. A room fills up. A season turns.
- **Transformation.** One thing becomes another: a thread becomes a road, a page becomes a window, a decorative fabric becomes waves, reflections become party lights, a drawing becomes the real photograph it was drawn from.
- **A change of perspective or atmosphere.** The same place from above, at night, in another season.
- **A recurring motif.** One object or shape from their year that returns, changed each time.

These are ways to tell a story in pictures. None is required, and one that has no reason in the story is decoration.

A workable way to build such a scene when parts must move:

- **Plate.** Generate the complete scene without the parts that move by themselves. Ask for the calm area by position. Use the aspect ratio of the picture area, which is smaller than the frame when the look has a band or a border.
- **Moving parts.** Generate them in the same style on a plain ground and cut them out (`scripts/cut_layers.py`, or a background-removal tool). Place them with a contact shadow or an overlap.
- **Front layer.** A foreground piece that passes in front of the action gives depth for little work.
- Or animate the whole plate with an image-to-video model and set words and exact elements over it.

**This does not apply to every Wrapped.** A typographic piece, a photographic diary, a graphic poster, a scrapbook or a collage has its own grammar: scale, rhythm, cropping, the cut. Flat can be right when flat is the direction. The failure is flatness by accident.

## 3. Motion and transitions

Decide what happens in a scene before you decide how to animate it.

- A zoom or pan over a still image is not a scene. Something must happen.
- **Match the motion to the medium.** Painted art can "boil" slightly every few frames. Paper and clay move in steps. Printed art holds still while single pieces move in steps or swap poses. Photographs cut hard on the beat. Clean vector art moves smoothly. Anime holds a still and then moves fast.
- Spring animations, fades and zooms are tools, not a style. If every scene uses the same entrance, the film feels like a slide deck.
- Give actions weight: ease in and out, a small overshoot, a settle.
- One action at a time reads best on a phone.
- Time actions to the music once it exists.

Transitions that come from the content hold a film together:

- **Match.** A shape at the end of one scene is the same shape at the start of the next.
- **Carry.** A character or object leaves one scene and arrives in the next.
- **Painted or made.** The next scene is brushed, torn, folded or developed into view, in the medium of the piece.
- **Reveal.** A door, window or page opens onto the next scene.
- **Step back.** The scene becomes a picture inside the next scene.
- **The environment turns.** The light or the weather changes and we are somewhere else.

Use effects only where they serve the direction. Remove any effect that is there because it was available.

## 4. Words and exact things

- Set the words as the direction sheet says. If the direction is hand-made lettering, one way to keep it matching across scenes is a generated lettering sheet cut into lines (`scripts/cut_layers.py <sheet> <out> --names a,b,c --lines 3`).
- Never trust a generator with a count, a sequence, a date or a name. Set it in code or check every take against the source.
- Keep words inside the safe area of the platform. For a 9:16 film, stay clear of the top 12%, the bottom 18% and 6% at the sides.
- Hold each line long enough to read twice.
- A font file must travel with the project. Load it from the project, then look at the first still: a missing font falls back to another one without an error.

## 5. Music and sound

The sound is chosen for this person like the pictures are. Soft piano over warm pads is the sound of a default: it fits nobody in particular. Use it only when it is truly theirs.

- **Where it comes from.** What they listen to, the genres, artists or songs they named, the sounds in their own videos, the mood of the year and the look of the piece. If you know nothing about their taste in music, ask one question in the brief. In "surprise me", infer it from everything else and say what you chose and why.
- **Their description wins.** If they describe the music or name references, follow that. From a named artist or song take the qualities (genre, era, tempo, instruments, energy, production). Never ask a tool for the artist or the song by name.
- **Their own track.** They can give you a file they have the right to use. Cut the film to it.
- **Let them hear it.** When they are choosing, make two short takes in clearly different directions and send them with the storyboard, so the plan and the music are approved in one stop. That costs little next to a film cut to the wrong mood.
- **Music.** Usually one original piece, more if the direction calls for it. Describe genre, instruments, tempo, energy and the structure by second. Do not use copyrighted music.
- **Length.** Music tools return their own length. Find where the piece ends or resolves and set the film length to that point, with a short fade. You can find it without hearing: `ffmpeg -i music.mp3 -af silencedetect=noise=-35dB:d=0.4 -f null -` lists the quiet moments.
- **Sound design.** A few sounds that belong to the world of the piece, placed on the actions, low under the music. Silence is also a choice.
- You cannot hear the result. Measure levels (`scripts/video_frames.py` prints them), say so, and ask the person to listen.

## 6. Order of work

The direction sheet, the style paragraph and the approved plan exist before this starts. For a film:

1. Make the pictures, or choose the photographs. Look at each one before you build on it.
2. Make the music. Its length and its phrases set the film's length and where the cuts fall.
3. Make the parts that move, or the clips.
4. Set the words.
5. Assemble to the music, then place sounds.
6. Render, review the real output (`references/review.md`), fix, render again.
7. Make the stills: cards, carousel, poster.

A retake costs cents. A wrong image found after assembly costs an hour. Retake early.

Do not start a preview server or studio and leave it running. Render stills and files.

## 7. Cards, carousels and posters

- **Cards from a film** are single frames at each scene's fullest moment. They have the film's aspect ratio.
- **Another ratio** needs a new layout for that size. Cropping cuts words and subjects. Say which size you are making before you make it: the first run promised 4:5 cards and delivered 9:16 frames.
- **Cards as the main output** deserve their own compositions. They are not a storyboard of a film that does not exist.
- **Carousel.** A cover that works alone, one idea per slide, a last slide that closes. Let an element continue across the edge of two slides so people swipe.
- **Poster.** One composition that holds the whole period.
- Make a board of the full set (`scripts/montage.py`) so the person sees it at once.

## 8. Formats

Check the platform's current sizes if it matters. Usual values:

| Use | Size |
|---|---|
| Reels, TikTok, Shorts, Stories | 1080 x 1920 (9:16) |
| Instagram feed and carousel | 1080 x 1350 (4:5) |
| X, LinkedIn | 1080 x 1350 or 1080 x 1080 |

For film, 30 frames per second with H.264 video and AAC audio is accepted everywhere. Let the content set the length. Most pieces for a feed work between 20 and 60 seconds.
