# Review

Review the real thing: the generated images, the rendered film, the exported cards. Prompts, code and your own description of a scene tell you what you meant, not what is on screen.

## 1. Look at the output

**Images.** Open every generated image before you use it. Check it at phone size.

**Film.** Render it, then make a contact sheet from the file:

```bash
python <skill>/scripts/video_frames.py wrapped/final/film.mp4 wrapped/check --every 3
```

Use a smaller `--every` for a fast film. Open `wrapped/check/contact.jpg`. Review the rendered file, not the test stills from the build: timing changes move things, and the file's first frame is what a feed shows.

**Cards and carousels.** Make a board of the set (`scripts/montage.py`) and look at it as a whole, then each one at phone size.

## 2. Technical check

- **First frame.** Feeds show it as the cover. It must not be blank.
- **Every scene** at its fullest moment and in the middle of each transition.
- **Words.** Spelled as planned, in the chosen typeface (not a fallback), inside the safe area, readable on a phone, on screen long enough.
- **Exact things.** Counts, sequences, dates and names are correct.
- **Stray content.** No unplanned text, logos or watermarks in generated art.
- **Generation faults.** Extra fingers, melting faces, objects that change between shots, a character that looks different from scene to scene.
- **Private detail in the pixels.** Signs, screens, name tags, other people's faces, location tags in photographs.
- **Against the plan.** Every approved change is in. Nothing the person removed has come back.
- **Audio.** The file has an audio track and the measured level is sensible. You cannot hear it. Say so.
- **File.** Size, length and aspect ratio fit the platform.

## 3. Editorial and artistic check

Look at the contact sheet before you reread your plan, so you see it as a stranger would. Then answer honestly:

- **Personal.** Could this be about anyone? Which frame could only be about this person?
- **Compelling to look at.** Would you stop scrolling for the first frame? Is any scene just filling time?
- **Tasteful.** Is anything loud, cute or clever for its own sake?
- **Felt.** Is there a moment that lands? Where?
- **Worth sharing.** Would this person be proud to post it, or only polite about it?

Look for these in particular:

| Problem | Signs |
|---|---|
| Generic AI look | Glossy, centred, symmetrical, the same pretty face, detail everywhere, no decision about light |
| Assets, not scenes | Objects floating on a flat ground, no place, no depth, nothing overlapping |
| Repetitive composition | Every frame built the same way: subject in the middle, words on top |
| Awkward captions | A line that explains the picture, sounds like a brand, or could be on anyone's Wrapped |
| Meaningless statistics | A number that is there because it was available |
| Unnecessary effects | An entrance, zoom or glow that the scene does not need. The same move in every scene |
| Weak storytelling | Scenes in an order that could be shuffled. No change from start to end |
| Drift | A scene that left the direction sheet: wrong palette, wrong mark, wrong type |

## 4. An independent view

You made it, so you see what you intended. If other agents or models are available, ask for a view that is not yours. This is optional. The skill works without it, and no particular model is required.

How to ask:

- Give the reviewer **the actual files**: the images, the contact sheet, the film frames. Never only the prompts, the code or a description.
- Give them the brief in the person's own words and nothing else. Do not explain your intentions, defend choices or define what "good" means. Your framing carries your taste, and your taste is what needs checking.
- Ask an open question first ("What works and what does not? Would this person want to post it?"), then the list in section 3.
- Ask for the weakest scene by name. A reviewer who must pick one finds one.

Where it helps, split the work across agents: one develops the story, one proposes directions, one produces, one criticises. An agent that did not write the story will challenge it. Keep one of them out of the making entirely, to judge the result cold.

Privacy applies to reviewers too. Agents inside this session can see the project. Send the person's material to another service or model only if they already use it for this or they agree.

Without any other agent, do a cold read: leave the plan closed, look at the output at phone size, and write down what a stranger would say before you check it against what you intended.

## 5. Act on it

- **Fix the weak scenes.** Retake the image, recompose, change the method, or cut the scene. A cut scene is often the best fix.
- **Do not average opinions.** Take a note when it points at something real that you can now see yourself.
- **The person's own choices stand.** A reviewer may question them. It may not remove something the person asked for. Report the note to the person and let them decide.
- **Keep the humour.** In a piece meant to be funny, cut what is cringe or sensitive. Do not flatten a joke into a correct sentence.
- **Stop after two rounds.** Then show the person, with the weaknesses you know about stated plainly. Their reaction is worth more than a third round of your own.

Write what was found and what you changed in `wrapped/review.md`, so the person can see it.
