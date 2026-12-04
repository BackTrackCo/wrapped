# Learning from real runs

The skill should improve from what people accepted, rejected and shared. A model's own opinion of its creativity is not evidence.

## What each run leaves

At delivery the agent fills in `wrapped/run-notes.md` from `skills/wrapped/assets/run-notes-template.md`: what the person wanted, the concepts explored, what was accepted or rejected and why, what made the result work, what failed, how much manual correction was needed, and whether the person wanted to share it. The notes hold lessons, not personal content.

The notes stay with the person. Nothing is sent anywhere. A person who wants to help can send the file, or open an issue with it.

## What we do with them

1. Put an approved note in `docs/runs/`, named `<year>-<month>-<short-title>.md`. Remove anything that identifies a person.
2. Look for a pattern across notes. One run is an anecdote. The same failure in two runs is a gap in the skill.
3. Change the instruction that caused the failure. Prefer to fix or remove an instruction over adding one. A rule that exists for one edge case makes the skill longer and the agent more literal.
4. Add to `skills/wrapped/references/visual-reference-library.md`: work that taught a run something, and approved boards with the reason they were accepted or rejected. Keep third-party images and private images out of the repository.
5. If a finished piece is approved for publication by its owner, it can become a second example beside `examples/my-2026/`. One example reads as a template. Several that differ read as a range.

## Signals, strongest first

- The person posted it.
- The person chose a concept quickly and for a reason they could say.
- The person asked for changes to details, not to the idea.
- The person rejected every option. Read their words: was it the idea or the look?
- An independent reviewer's reading of the real output.
- The producing agent's own review. Useful for faults, weak for taste.
