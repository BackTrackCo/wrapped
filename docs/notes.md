# Notes

Details for people who want them. The [README](../README.md) is enough to make a Wrapped.

## What is in this repository

| Path | What it is |
|---|---|
| `skills/wrapped/SKILL.md` | The skill: how the agent runs the work |
| `skills/wrapped/references/` | Guides the agent reads at each step: sources, story, concepts, a library of visual references, art direction, making, tools, review, Remotion |
| `skills/wrapped/scripts/` | Small helpers: cut layers, take a palette, check a rendered film, make a board, log costs |
| `skills/wrapped/assets/` | The storyboard template and the run-notes template |
| `skills/wrapped/examples/my-2026/` | One finished Wrapped, with what was tried and what was learned |
| `docs/learning.md`, `docs/runs/` | How the skill learns from real runs, and notes from past runs |

## Other ways to install

Copy the skill folder into your agent's skills folder. For Claude Code:

```bash
git clone https://github.com/BackTrackCo/wrapped && mkdir -p ~/.claude/skills && cp -R wrapped/skills/wrapped ~/.claude/skills/wrapped
```

Start a new session after you install.

## Privacy in detail

Data tools receive your handle. Image, video, music and sound tools receive scene descriptions, not your name. Your photographs stay on your machine unless you agree to send one to a tool. Look at the photographs the agent picks before you post: a street sign or a face can say more than you want.

## What the agent needs

| Thing | Used for | Notes |
|---|---|---|
| Tenjin | Public posts, images, video, music, sound | Without it you still get the story and the storyboard, and you can make a Wrapped from your own photographs and type |
| Python 3.10 or newer | The helper scripts | With `pillow`, `numpy` and `scipy`. The agent makes a virtual environment for them |
| ffmpeg | Cutting video and audio, checking the film | |
| Node.js 18 or newer | Films animated in code with Remotion | The first render downloads a headless browser, about 100 MB |
| Web search | Researching visual references | Optional |
| A second agent or model | Independent concepts and an independent review | Optional |

Remotion is free for individuals and for companies of up to three people. Larger companies need a licence: [remotion.dev/license](https://www.remotion.dev/license).

## Costs

Tenjin charges per call from one balance. The agent gives you a range with the plan, keeps a log in `wrapped/costs.md`, and asks before it passes the range. Your agent's own usage is separate.

## Current state

- Three runs so far, all on macOS with Claude Code: a guided illustrated film animated in code, a "surprise me" film of painted scenes animated by a video model, and a guided run for a second person. Notes are in `docs/runs/`. Custom work, carousels and posters use the same instructions and are next to be run.
- Outside Claude Code the skill is less tested. In one Codex run Tenjin was not connected and no video was made. The skill now checks at the start what the agent can make and says so.
- The agent cannot hear. It measures sound levels and places sounds by frame, so listen once.
- Image and video tools misspell words, miscount things and change a character a little between images. The agent checks every result and sets exact things in code. A few retakes are normal.
- Data tools read public accounts, and often only recent posts. Tell the agent the rest.
- Tools that edit or animate an image need it on the web. Your own photographs are not, so those tools work on generated images unless you choose to upload a photograph.
- Music tools return their own length, and the film length follows the music.
- Cards taken from a vertical film are vertical. Ask for another shape at the start.

## Feedback

After a run, the agent writes `wrapped/run-notes.md`: the concepts it explored, what you accepted or rejected, and whether you wanted to share the result. It holds no personal content. If you want to help, send that file or open an issue with it. How it is used is in [learning.md](learning.md).
