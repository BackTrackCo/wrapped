# Concepts

Do this after the story step and before any art direction.

- **A visual style** is how the output looks.
- **A creative concept** is an organising idea that connects the person's story, their taste, the pictures, the order of telling and the format.

## The mistake this step prevents

It was made twice, with two different people:

- "An exhibition of objects from the year" as a museum photograph, a miniature set and an old catalogue page.
- One decorated doorway as a miniature, a sketch and a photograph.

Each time the person got three pictures of one idea. None showed what made the year interesting or what the finished Wrapped would feel like, so the person could not choose. The idea was the problem, and the style could not fix it.

## What a concept is

A concept answers all of these. If it answers only the last two, it is a style.

- **The idea.** One sentence that organises the whole piece.
- **This person.** What it shows about them that is distinctive. It would not work unchanged for someone else.
- **The feeling, and how it changes** from the first frame to the last.
- **Why they would share it.** What it lets them say about themselves without saying it.
- **The moments.** Two or three different parts of the year, and why each is in.
- **How it looks:** composition, the use of photographs, illustration, type and colour.
- **How it moves and sounds,** if it is a film.

**The strongest concepts have a reason to exist in their form,** and the reason comes from the person: an interest, an object they love, the way they think, a phrase they use, the art they like. One person takes palettes from paintings and from a book of colour combinations. "An Impressionist look" for that person is a style. "The year as that book: each moment a painting with its own palette, and empty swatches at the end for next year" is a concept, and the style follows from it.

Do not force a metaphor. A plain concept, such as a photographic diary in the person's own captions, is right when it tells the year better.

**The viewer must understand the premise.** They have read none of the material that you collected. Plan for that in the concept:

- The opening says what the piece is within the first few seconds. For a year in review, the year and the fact that it is one person's own recap must be apparent.
- This needs no fixed "Wrapped" title. A title made for the concept, such as "My 2026 in colour" or the year with a phrase of their own, often does it better.
- The first frame is a cover: good to look at and clear when it stands alone.
- Differences that matter must be readable in the pictures, for example something the person made and an event they only went to.

Different concepts tell the story in different ways. For a year of event decoration, travel, fashion, drawing and music, three real concepts could be:

- a fashion and lifestyle editorial that celebrates colour and making;
- a dreamy journey that takes its title from a phrase in one of the person's own captions;
- a photographic diary of memories, artwork and things the person made.

These illustrate the difference. They are not templates. The same year as a watercolour, a collage and a 3D render is one concept three times.

## Develop them independently

Make two or three concepts, each from a separate start, so that they do not converge.

**With other agents or models** (subagents, a second model, another assistant the person uses):

- Give each one the same things and nothing more: the brief in the person's own words, the short list and the one line from the story step, `data/facts.md`, the approved photographs, "What a concept is" from this file, and "Failures to avoid" from `references/story.md`.
- Do not show them each other's work or your own first idea. Do not name a style or a medium.
- Ask each for one or two concepts on the worksheet below. Ask at least one for a concept the person would not expect.
- Any model works, including the same model in separate contexts. None is required.
- Privacy holds as it does for reviewers (`references/review.md`, section 4).

**Alone,** make separate passes. Write one concept and close it. Start the next from a different entry point, without rereading the first:

- a phrase the person wrote or said;
- one object, place or photograph from the year;
- the feeling of the year;
- a form that fits them: a magazine, a title sequence, a letter, a field guide, a mixtape, a diary;
- the reverse of your first idea: if it was quiet, make one that is loud.

Keep this to one round of short written concepts. Do not polish the text. The boards are where a concept is judged. If concepts are rejected later, the new ones go straight to boards.

## The worksheet

One per concept. Keep it to half a page, in `wrapped/concepts.md`.

```markdown
### <working title>
- The idea, in one sentence:
- What it shows about this person:
- Why they might share it:
- What changes from the start to the end:
- Why it has this form (what of the person's it comes from):
- Cover or opening image, and how a stranger gets the premise from it:
- Two or three moments, and the reason for each:
- References (link, the frame or page, what you take from it):
- Composition, type and colour:
- Motion and sound, if it is a film:
- Real photographs or artwork that anchor it:
- Left out on purpose:
- Facts or likenesses that need approval:
- Reviewer verdict (keep, rethink, reject) and the reason:
```

The agents that write concepts leave the references line empty. You fill it in the research step below.

## Review, then research, then boards

A reviewer who did not write the concepts reads the worksheets, and looks again when the boards exist. Use another agent or model if you have one. If not, do a cold read after you have put the worksheets away.

The reviewer cuts the weak concepts, names the weakest moment in each one that stays, and may reject every concept. Reject a concept if:

- it could be used unchanged for almost anyone, or it only illustrates the facts that were available;
- a stranger would not get the premise from the cover and the first moment, or the story needs a paragraph of explanation;
- it is a montage: good pictures in a row that do not add up to what this person's year was;
- it differs from another concept only in rendering style;
- it would look like stock photography, a dashboard, a motivational montage or an AI mock-up;
- its cover would be weak on a phone, or its effects have no reason in the story;
- it replaces a real memory with invented imagery shown as if it were a record;
- it overrides the person's own stated taste with yours. Minimal, maximal, funny and plain are all right when they fit the person.

If every concept is rejected, change the idea. Go back to the facts, or ask the person one question. Do not send three mediocre options and make the person choose. Do not turn this review into a score: decide with reasons.

**Research each concept that stays, before its board.** Do "Research: study real work" in `references/art-direction.md`: select references from `references/visual-reference-library.md` and from your own search, open them, look at the real images, and record them in `wrapped/refs/research.md` and on the worksheet. A board is made after its references were opened, not before.

## Concept boards

A board shows what the finished Wrapped would feel like. Make one for each concept that passed review, usually two and at most three.

A board usually has:

- **a cover** or opening frame that works alone;
- **two or three moments** from different parts of the story, composed as they would be in the piece;
- **type and colour** on the frames, as they would be set;
- the person's **real photographs** where the concept uses them;
- **one or two references,** as links, with what was taken from each;
- for a film, **two lines** on how it moves and what the music is.

Adapt it to the format: a carousel board is its cover and two slides, and a poster board is one rough composition. Without image generation, a board is the person's own photographs with set type and layout (HTML or Pillow), beside the references. It is still pictures, not a description. Put the frames side by side (`scripts/montage.py`) and look at the board at phone size.

Do not spend calls on several renderings of one isolated object. Do that only to settle one visual question inside a concept that is already chosen.

A board costs a few images. This is where exploring is worth the money: a film made on a weak concept costs much more.

## Who chooses

- **Surprise me.** You make the boards for yourself, take the reviewer's reading, choose, and go on. Keep a rejected board only if it helps to explain the choice at delivery.
- **Guided.** Show the strongest two boards, or three if all three are strong. Give each a title and two lines: what it says about them and what it leaves out. The person must understand the choice without reading how anything is made. They can pick one, mix two or ask for another.
- **Custom.** The person's vision is the concept. Fill in the worksheet for it, make one board to confirm that you understood, and say plainly if the material does not support a part of it. Offer another concept only if they ask. If what they brought is only a look ("make it in gouache"), keep the look and develop concepts inside it as in guided.

If the person rejects every board, find out whether the idea or the look is wrong before you make more. If the look is wrong, make one revised board of the same concept from their words. Never offer several looks of one concept as the choice.

The chosen concept, with its board, goes to `references/art-direction.md` for the direction sheet.
