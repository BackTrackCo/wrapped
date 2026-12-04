# Example: "My 2026"

One finished Wrapped, made with this workflow in December 2026: a 42-second illustrated film (9:16, with music and sound) and six cards.

- `film-preview.mp4`: the film at half size.
- `cards.jpg`: the six cards side by side.

**This is an example, not a template.** The interests, the storyboard, the colours, the character, the lettering, the cut-out technique and the soundtrack belong to one person and one run. A new Wrapped starts from its own brief and may share nothing with this one. Read it for the level of finish, the reasoning and, most of all, the mistakes.

## The brief it ended with

- **Scope:** the whole year, not one platform.
- **Sources:** public posts on four platforms, one set of the person's photographs, and a list of interests the person wrote down. A second assistant with memory of the person's work gave its own reading.
- **Tone:** natural, short, understated.
- **Output:** one vertical film with original music and sound, plus cards.
- **Look:** hand-painted gouache on cream paper, cobalt blue, yellow and green, with one small recurring figure.

## What was tried, in order

| Round | What was made | Result | Lesson |
|---|---|---|---|
| 1 | Ten text cards of statistics and jokes: totals, posting hours, a named "poster type", a made-up metric | Rejected | Labels and forced jokes read as a brand trying to be funny. The real details were better than the labels |
| 2 | The same cards rewritten by a second model to remove the cringe | Rejected | It became dry lines of numbers. The idea was wrong, not the wording |
| 3 | "An exhibition of objects from the year" in three rendering styles (museum photograph, miniature set, old catalogue page) | Rejected | Three costumes for one idea. Photoreal AI images did not feel personal |
| 4 | One opening scene in three really different media: photo collage, painted illustration, pure typography | The illustration was chosen. Its content was rejected | The scene showed a word count. "We are visualizing statistics simply because we have them" |
| 5 | Five illustrated cards about the subjects the person kept returning to, from one platform | Art approved. Scope too narrow | It showed the work and missed the person. The person then described the rest of the year in a few lines, and that became the best material |
| 6 | A storyboard for the whole year: scenes, exact words, a source for every fact, open questions | Approved with five changes | The person removed an employer name, place names and an explaining line, turned a hobby they had only explored into a book on a table, and kept two ideas as pencil sketches |
| 7 | The film and the cards | Accepted as finished | See "What we would do differently" |

Rounds 1 to 3 were text and concept work. Nothing from them was kept. The work moved once the person had pictures to react to.

## The storyboard that was produced

Line of the year: a year of rabbit holes, a change of direction, and still curious at the end.

| # | Time | On-screen words | What you see | How it becomes the next scene |
|---|---|---|---|---|
| 1 | 0–6 s | "My 2026" / "in rabbit holes" | The figure dives into a blue hole in the ground. Small objects from the year fly out | The camera follows the figure down. Blue fills the frame |
| 2 | 6–15 s | "Things I wanted to understand" | The figure falls slowly past four small lessons, each one a tiny action | The colours of the last lesson lift off as a long ribbon |
| 3 | 15–23 s | "The finer details" | The ribbon becomes a coat on a tailor's mannequin, beside a table with tea, a book and a folded shirt | Steam from the cup rises and becomes clouds |
| 4 | 23–33 s | "I left my job to build something of my own." | The figure walks out of a large building along a painted road, past two of the person's own photographs, to a small workshop | The workshop becomes one picture on a page |
| 5 | 33–42 s | "Still curious." / "2026" | Evening. The figure sits with tea under a shelf of objects from the earlier scenes. A handwritten "hi :)" in the margin. A new small hole opens at the edge | End |

Twenty-two words on screen in 42 seconds.

Details worth noticing:

- **One transition idea.** One thing always becomes the next thing. There is no dissolve and no slide.
- **Did, explored, wants.** The job change is stated because a public post confirms it. Two product ideas appear as pencil sketches on a pinboard. A hobby the person only read about appears as a book.
- **A quiet reference.** A favourite show appears as two objects on a shelf, with no title.
- **Exact things in code.** A sequence of eight discs that had to be in a precise order is drawn in Remotion. A generated take had painted it in the wrong order.
- **One lettering sheet.** Every line of words was painted in one generated image and cut into lines, so the lettering matches across scenes.
- **Real photographs.** Two of the person's photographs from the year hang beside the road as taped prints.

## How it was made

This is what one run did. It is not the recommended method (see "What we would do differently").

- **Art:** nine generated images in one style. Three earlier cards were reused, and six new sheets (lettering, a character in four poses, and props) were cut into about forty transparent layers on the machine.
- **Motion:** code in Remotion: springs, brush-edge wipes, lines that draw themselves, a walker on a path, mask reveals, and a slight jitter every four frames so the paint "boils".
- **Sound:** one generated piece of music and four generated sound effects, placed on about fifty cues. The music came back longer than asked and resolved at 42 seconds, so the film is 42 seconds long.
- **Review:** frames from every scene were checked before delivery. Fixes included a blank first frame, straight lines that did not render, a figure that overlapped a prop, and a note that was too small to read.

## What it cost

Tenjin, in USD:

| Part | Calls | Cost | In the final film? |
|---|---|---|---|
| Public posts and photographs from four platforms | 16 | 0.03 | Yes |
| Round 1 text cards, written by a paid worker | 3 | 0.44 | No |
| Round 3 photoreal concepts | 8 | 0.36 | No |
| Rounds 4 and 5 illustrated posters and cards | 10 | 0.50 | Three images |
| Film art sheets | 6 | 0.30 | Yes |
| Music and four sound effects | 5 | 0.09 | Yes |
| **Total** | **48** | **1.72** | **About 0.57** |

Two thirds of the money went to rounds that were rejected. After the storyboard was approved, the art, the film and the sound took about 20 minutes of agent work.

## Tools used, and what we saw

One data point from December 2026. Tools and prices change, so look them up again.

| Job | Tool (through Tenjin) | Notes |
|---|---|---|
| Public posts | A search tool per platform, by handle | Paged, 50 posts a page. The Instagram tool returned only the 12 newest posts. Photo links expired, so the photographs were downloaded at once |
| Illustration | Recraft V4.1 | Takes an aspect ratio. Held one style across 16 images with a shared style paragraph. Spelled short text correctly, but split a word once and painted an exact sequence in the wrong order once |
| Photoreal concepts | Nano Banana 2.1, GPT Image 2.5 | Took no size input and returned their own sizes. One garbled small text, one wrote a wrong price on a tag. The direction was rejected for other reasons |
| Music | Lyria 3 Pro | Asked for about 45 seconds, got 62. It resolved at 42 seconds |
| Sound effects | ElevenLabs Sound Effects v2 | One to two seconds each |
| Cut-outs | The bundled layer-cutting script | No paid background removal was needed |
| Film | Remotion 4 | All motion in code |
| Second reading of the year | Another assistant with memory of the person's work | Confirmed the main themes and added one detail that was used. It also raised private matters, which were left out |

Tools on a provider account that the person had connected failed because that account had no credit. Nothing was charged, and another provider's tool did the job.

## What we would do differently

These are the reasons the skill's instructions differ from what this example did.

0. **Ask how the person wants to work.** This run was guided at every step because nobody asked. Some people want to be surprised, and some arrive with a vision.

1. **Compose complete scenes.** This film arranges cut-out objects on plain paper. The motion is good, but the scenes are not places. Each scene should be a full illustration with a setting, depth and light, with only the moving parts as separate layers.
2. **Ask the person earlier.** The best material came from a few lines the person wrote about their year, in round 5. Ask those questions in the brief.
3. **Get to pictures in the first hour.** Three rounds went to text and concepts.
4. **Do not let the tool choose the look.** Cut-outs on a plain ground are what code animation makes easy. Decide the pictures first.
5. **Say the card size before making the cards.** The storyboard promised 4:5 cards. The delivered cards are 9:16 film frames.
6. **Check photographs for readable detail.** One photograph shows a market sign with a place name, although the brief said to name no places. It was reported at delivery and should have been raised at the storyboard. In the copy in this repository that sign is blurred.
7. **Sound was never heard by the agent.** Levels were measured and cues were placed by frame. The person has to listen.
8. **Research real references before proposing a look.** The directions in rounds 3 and 4 came from the agent's own ideas. Looking at real illustration, design and film first would have given better options sooner.
9. **Get an independent review of the real output.** Only the maker reviewed the film, and only for technical faults. A reviewer who had not built it would have named the "objects on a background" problem before delivery.
10. **Explore different concepts, not different renderings.** Round 3 showed one idea in three styles, and nothing in this run compared two real ways to tell the year. Develop concepts independently, have someone outside the making review them, and show them as boards (`references/concepts.md`).
11. **Log every paid call from the first one.** The cost log began at the visual stage and missed the data and text calls until a later check.
