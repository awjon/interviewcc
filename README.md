# Interview Command Center

A one-page reference to keep open during behavioral interview calls: your STAR stories behind a grid of the 20 most common "Tell me about a time when you…" questions.

## Get your own copy
1. Click **Use this template** → **Create a new repository**. Make it **private** if your stories mention employers, people or numbers you'd rather not publish.
2. Edit `stories.js` with your own stories (see below).
3. Open `index.html` in a browser (no build step, no server). Or, on a public copy, turn on GitHub Pages (Settings → Pages → Deploy from branch `main`) to get a URL.

## What's in it
- **Grid:** 20 common "Tell me about a time when you…" questions in a 4×5 grid, sorted A→Z. Click a tile to see your STAR notes.
- **Top links:** Cloud infrastructure glossary, cybersecurity glossary, resume.

## Edit your stories
Everything lives in `stories.js`:
- `STORIES` holds each STAR story once (two made-up examples are included; replace them): title, principles, and S/T/A/R bullets.
- `QUESTIONS` has one entry per tile; tiles stay grey until you set their `story`. Each names its main story, a backup story, and a one-line "Lead with" angle.
- Set the resume link in `LINKS.resume`. Either drop `resume.pdf` in this folder or paste a URL.

## Shortcuts
- Type a letter or two (e.g. `le`) to jump to a tile, then press Enter to open it.
- `B` switches to the backup story (and back).
- `Esc` closes the popup.
- On the glossary pages, `/` focuses the search box.
