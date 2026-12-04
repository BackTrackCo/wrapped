# Review

Review the real thing: the boards, the generated images, the rendered film, the exported cards. Prompts, code and your own description of a scene tell you what you meant, not what is on screen.

An image that matches its prompt has passed nothing. The question is whether the prompt, and the idea behind it, was worth making. Ask it at the concept boards (`references/concepts.md`), where a change is cheap, and again at the finished work.

## 1. Look at the output

**Images.** Open every generated image before you use it. Check it at phone size.

**Film.** Render it, then make a contact sheet from the file:

```bash
python <skill>/scripts/video_frames.py wrapped/final/film.mp4 wrapped/check --every 3
```

Use a smaller `--every` for a fast film. Open `wrapped/check/contact.jpg`. Review the rendered file, not the test stills from the build: timing changes move things, and the file's first frame is what a feed shows.

**Cards and carousels.** Make a board of the set (`scripts/montage.py`) and look at it as a whole, then each one at phone size.

## 2. Technical check

- **First frame.** Feeds show it as the cover. It must not be blank, and it must work alone as a cover.
- **Every scene** at its fullest moment and in the middle of each transition.
- **Words.** Spelled as planned, in the chosen typeface (not a fallback), inside the safe area, readable on a phone, on screen long enough.
- **Exact things.** Counts, sequences, dates and names are correct.
- **Stray content.** No unplanned text, logos or watermarks in generated art.
- **Generation faults.** Extra fingers, melting faces, objects that change between shots, a character that looks different from scene to scene.
- **Private detail in the pixels.** Signs, screens, name tags, other people's faces, location tags in photographs.
- **Against the plan.** Every approved change is in. Nothing the person removed has come back.
- **Audio.** The file has an audio track and the measured level is sensible. You cannot hear it. Say so.
- **File.** Size, length and aspect ratio fit the platform.

## 3. Creative check

Look at the contact sheet or the board before you reread your plan, so you see it as a stranger would. Then answer honestly:

- **Stop.** Would someone stop scrolling for the first frame?
- **Premise.** Read it as someone who has seen none of the source material. In the first few seconds, do they know what this is, whose year and which year? By the second scene, do they see how it works? Can they tell what the person made from what they attended or only like?
- **Share.** Would this person want to post it, or only be polite about it?
- **Personal.** Does it show something distinctive about them? Which frame could only be about this person? Could the whole piece be about anyone?
- **Composition.** Is each frame good to look at by itself, or only correct?
- **One work.** Does it feel like one considered piece, or like a set of generated assets?
- **Against the references.** Put a frame beside the work you studied. What does that work do that this does not?
- **Words.** Is each caption necessary, natural and interesting? Is any of it advertising or motivational voice?
- **Weakest element.** Name it. There always is one.
- **Remove.** Would it be better without a scene, a line, an effect or a sound?

Look for these in particular:

| Problem | Signs |
|---|---|
| A style in place of a concept | It looks good and says nothing about the year. The options differed only in rendering |
| Generic AI look | Glossy, centred, symmetrical, the same pretty face, detail everywhere, no decision about light |
| Assets, not scenes | Objects floating on a flat ground, no place, no depth, nothing overlapping |
| Repetition taken for consistency | Every scene with the same layout, framing, type position and entrance. One work needs a shared rule, not identical scenes |
| Awkward captions | A line that explains the picture, sounds like a brand, or could be on anyone's Wrapped |
| Meaningless statistics | A number that is there because it was available |
| Unnecessary effects | An entrance, zoom or glow that the scene does not need. The same move in every scene |
| Weak storytelling | Scenes in an order that could be shuffled. No change from start to end |
| A montage, not a recap | Beautiful pictures, and a stranger cannot say what the year was about or why these moments are in |
| Flattened person | Everything quiet and tasteful for someone who is loud, funny or colourful |
| Invented memory | A generated picture where a real photograph exists, or one shown as a record |
| Small or lost elements | Text too small for a phone, markers that look like interface, a weak last frame held too long |
| Drift | A scene that left the direction sheet: wrong palette, wrong mark, wrong type |

## 4. An independent view

You made it, so you see what you intended. If other agents or models are available, ask one that took no part in the making to look at the finished work. The earlier review, of concepts and boards, is in `references/concepts.md`. No particular model is required, and the skill works without one.

How to ask:

- Give the reviewer **the actual files**: the images, the contact sheet, the film frames. Never only the prompts, the code or a description.
- Give them the brief in the person's own words and nothing else. Do not explain your intentions, defend choices or define what "good" means. Your framing carries your taste, and your taste is what needs checking.
- Give them the references the work learned from, as links or images, so they can compare.
- Ask an open question first ("What is this about? What works and what does not? Would this person want to post it?"), then the list in section 3.
- Ask for the weakest scene by name. A reviewer who must pick one finds one.

Where it helps, split the work across agents: one develops the story, one proposes directions, one produces, one criticises. An agent that did not write the story will challenge it. Keep one of them out of the making entirely, to judge the result cold.

Privacy applies to reviewers too. Agents inside this session can see the project. Send the person's material to another service or model only if they already use it for this or they agree.

Without any other agent, do a cold read: leave the plan closed, look at the output at phone size, and write down what a stranger would say it is about before you check it against what you intended.

## 5. Act on it

- **Find the level of the problem.** A weak or confusing scene can fail at five levels: the premise, what was selected, the composition, how the picture tells it, or the words. Fix it at the level where it fails. Another take of the same image does not repair a weak concept, and a new caption does not repair a confusing picture. A caption is the last fix to try, not the first: look at the opening, the order, the composition and a few well-placed words before you add text to every scene. If the concept itself is the problem: in "surprise me" you change it, and in guided and custom work, where the person chose it, you tell them and they decide.
- **Fix the weak scenes.** Retake the image, recompose, change the method, or cut the scene. A cut scene is often the best fix.
- **Do not average opinions.** Take a note when it points at something real that you can now see yourself.
- **The person's own choices stand.** Your judgment and a reviewer's help the person get what they asked for. They do not override a stated preference or remove something the person asked for. Report the note to the person and let them decide.
- **Keep the humour.** In a piece meant to be funny, cut what is cringe or sensitive. Do not flatten a joke into a correct sentence.
- **Stop after two rounds.** Then show the person, with the weaknesses you know about stated plainly. Their reaction is worth more than a third round of your own.

Write what was found and what you changed in `wrapped/review.md`, so the person can see it.
