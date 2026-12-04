# Sources

Sources are places to look. None of them must appear in the output. Read only the ones the person approved in the brief. This holds in every way of working: "surprise me" gives you creative control, not wider access.

## What each source is good for

| Source | Good for | Weak at |
|---|---|---|
| Public posts and videos (X, Instagram, TikTok, LinkedIn, Reddit, others) | What they thought about in public, when, and in their own words | Life outside work. Many people post only about their job |
| Replies | How they talk, and what they care enough about to answer | They name other people. Leave the other person out |
| Reposts | What they found interesting enough to pass on | They are not the person's own words. Never quote a repost as theirs |
| Their photographs (Instagram, a folder they give you) | Real places, real light, a real palette | They say little without a caption. Do not guess what a day meant |
| What they tell you now | Taste, hobbies, changes, plans. Usually the best material | You cannot verify it. Mark it "their word" |
| Earlier conversations and agent memory | Recurring ideas, projects, how they talk | Private by default. Use only with a clear yes, and show what you took |
| Exports and files (a data export, notes, a reading list) | Depth on one interest | Volume. Read for what recurs, do not count things |
| A second model that knows them (see below) | A different reading of the same year | It has its own gaps and its own taste |

## Getting public posts

Ask which platforms the person uses. Do not assume the two most common ones. Write the approved list in `wrapped/brief.md`, then work through all of it. A tool offer that appears by itself for one platform does not finish this step: fetch each platform on the list, and record in `data/facts.md` which ones you read and which gave nothing or could not be read. With Tenjin installed, use its data tools (`references/tools.md` explains how to find and run them, and what exists changes, so browse for each platform):

- **X.** Their own posts for the period, by handle. Page until the period is covered.
- **Instagram.** Posts and reels by handle. The result has links to the photographs: download them at once, because the links expire. A reel's spoken words can be read as a transcript.
- **TikTok.** Their videos by handle: captions, dates, hashtags and the sounds they used. The sounds say something about their taste in music.
- **LinkedIn.** Their posts by profile URL. It is mostly work: good for what changed, and it names employers, which stay out by default.
- **Reddit.** Search and thread tools. Ask for their username or links to their threads. The communities they post in often show interests they keep off other platforms.
- **Anything else** (video, music, films, books, running, code, other networks). Browse for a tool. If there is none, ask for an export, links or screenshots.

Without a data tool, ask the person for a data export, links, screenshots or pasted text. Do not scrape sites with your own scripts and do not ask for a password.

Save raw results in `wrapped/data/` and keep them on this machine. Send a service only what it needs: a handle to a data tool, a scene description to an image tool. Do not put the person's name, employer or private facts in an image, music or sound prompt. A scene description does not need them.

Limits to expect and to tell the person:

- Only public accounts work.
- Tools return a recent window. One Instagram tool returned the 12 newest posts and no more.
- Separate the person's own posts from replies and reposts as you save them.
- A post may point to a photograph or file you did not receive. Ask for it if it matters to the story.

## Ask the person

Posts alone gave a narrow, work-only picture in the first real run. Ask three to five short questions, in the brief message when you can, and let the person answer in a few lines:

- What did you get into this year that had nothing to do with work?
- What changed for you?
- What did you enjoy: food, clothes, places, shows, games, music?
- What did you learn or try to understand?
- What do you want to make that does not exist yet?

For each answer, ask yourself whether they did it or explored it. "I looked into pottery" is a class leaflet or a book in the picture, not a pot they made. If it is unclear and it matters to the picture, ask.

## The fact sheet

Write `wrapped/data/facts.md` before you write any story. One line per fact:

```markdown
| Fact | Source | Date | Status | Kind |
|---|---|---|---|---|
| Ran a first half marathon | Instagram post | 2026-05-10 | verified | did |
| Read a lot about fermentation | X posts | 2026-02 to 2026-04 | verified | explored |
| Loves 1970s film posters | told me | ongoing | their word | likes |
| Wants to build a small boat | told me | not yet | their word | wants |
```

- **Status.** `verified`: you saw it in a source. `their word`: they said it, you cannot check it. `inferred`: your reading. An inferred fact never goes on screen as a statement.
- **Kind.** `did`, `explored`, `wants`, `likes`. The picture must match the kind. Show an `explored` or a `wants` as the thing that really exists: the plans, the unopened kit, the open tab, the borrowed book, the class leaflet. Never the finished result. Find that thing in this person's own material. These are examples, not props to reuse.
- **Date.** When it happened. For a photograph, when it was taken, not when it was posted or told. Check it against the period. In the first run a whole set of travel photographs was from earlier years and had to stay out.

The fact sheet becomes the "supporting context" table in the storyboard, so the person can see where everything came from.

## A second opinion

If the person uses another assistant that has memory of their work (the first run used Codex), you can ask it for its view of the year. This is useful because it saw different sessions than you did.

- Ask in the person's own words, with the material and nothing else. If you add your own categories and criteria, you get your own view back.
- Ask for recurring themes, personal interests and memorable moments, not a summary of their work.
- Treat the answer as leads. Check each one against a source.
- It will raise private matters (applications, unreleased names, internal plans). Leave those out unless the person adds them.

## Privacy

- The person approves what is shown. In guided and custom work that happens at the storyboard, so list every doubtful item there. In "surprise me" it happens with the short list of what will be shown.
- The person sees the finished work before anything is shared, and can remove anything. You never post or publish it yourself.
- Leave out by default: employer names, exact places, other people, age, health, money, unreleased work, anything from a private conversation. A post about work can name the employer without saying so: check launches and announcements.
- Leave out reach: follower counts, low views, launches that did not land. Nobody asked for a public record of those.
- Photographs carry detail of their own: street signs, faces, screens, name tags. Look before you use one, and tell the person what is readable in it.
