# wrapped

**Your year as a short film, made by your coding agent.**

Ask your agent to make your Wrapped. It reads what you share (public posts, photos, a few lines about your year), figures out what your year was about, and makes a film, cards, a carousel or a poster with a look made for you. It shows what you were into, not how much you posted.

<p align="center"><img src="assets/example.gif" alt="The first seconds of an example Wrapped film" width="300"></p>

## Install

In Claude Code, run:

```text
/plugin marketplace add BackTrackCo/wrapped
/plugin install wrapped@backtrack
```

For Codex, Cursor and other agents, run:

```bash
npx skills add BackTrackCo/wrapped -g
```

Start a new session after you install.

The skill uses [Tenjin](https://tenjin.sh) to read your public posts and make the images, video, music and sound. If you don't have it yet, say this to your agent:

```text
Install Tenjin from tenjin.sh
```

Then add a few dollars, so the agent isn't stopped halfway:

```bash
tenjin fund 5
```

## Use

In your agent, say:

```text
Make my 2026 Wrapped.
```

The agent walks you through it. It asks which accounts it can read (X, Instagram, TikTok, LinkedIn, Reddit, or none) and a few things about your year. Then it shows you a few different concepts for your Wrapped, each as a small board of pictures, and lets you choose.

- **Want less steering?** Say "surprise me" and it makes the choices.
- **Already know what you want?** Describe it, or share a moodboard or a favourite song, and it builds that.

## What you get

A film and cards, ready to post, in a `wrapped/` folder where you started your agent. These six cards are from a real run:

![Six cards from an example Wrapped](skills/wrapped/examples/my-2026/cards.jpg)

[Watch the film](skills/wrapped/examples/my-2026/film-preview.mp4) or read [how it was made](skills/wrapped/examples/my-2026/README.md). That's one person's Wrapped. Yours gets its own story and look.

Before it makes anything, the agent shows you the plan: every scene, the exact words and where each fact came from. With "surprise me", it shows only a short list of what will appear, so the rest stays a surprise.

## Make it yours

Nothing is fixed: the story, look, motion and music are chosen for you. You can set any of these, or leave them to the agent:

- **Scope:** your whole year, your online life, one platform or one project.
- **Sources:** public accounts, files and photos you share, or only what you tell it.
- **Concept, look and music:** describe them, share references or pick from the boards.
- **Output:** a film, cards, a carousel or a poster, and where you'll post it.
- **In and out:** what must appear and what must not.

## Privacy

The skill runs in your agent, on your machine, and reads only the sources you approve. By default, it leaves out employers, exact places, other people, money, health, unreleased work and follower counts. You see the finished work before anything is shared, and the agent never posts for you.

## Good to know

- Listen to the film once before you post. The agent places the sound but can't hear it.
- Want square or 4:5 cards? Say so at the start.
- Tenjin is set up for each agent. If you use Codex, run `tenjin install` and pick Codex, so the agent can make pictures, video and music there too.
- The agent checks for what it needs (Python, ffmpeg and, for films animated in code, Node.js) and tells you if something is missing.

More detail is in [docs/notes.md](docs/notes.md).
