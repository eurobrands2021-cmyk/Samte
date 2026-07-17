# سبع سنابل — Dr. Abdulrahman Al-Sumait Memorial (Phase 1 prototype)

A non-commercial documentary tribute for **Dr. Abdulrahman Al-Sumait** (1947–2013),
built for **Direct Aid Society** (جمعية العون المباشر). This repo is the **Phase 1**
deliverable: a single, fully-realized **Principle page** — the sixth testament,
**السعادة في العطاء** (Happiness through giving) — Arabic-only, RTL-native.

See **[`DESIGN.md`](DESIGN.md)** for the written design plan (palette, type,
wireframe, the one signature element) and its self-check against the brief's
forbidden failure modes. This is the artifact to read first.

## What's here

```
index.html              The Principle #6 page (the template, fully built out)
styles.css              Brand system — colours, the 9-weight type scale, RTL layout
script.js               Growth-thread motion, budding nodes, custom audio player
DESIGN.md               The written design plan + brand-compliance decisions
content/principle-6.json Canonical content model (see “Content model” below)
assets/
  fonts/                Diab Orient 012 (official family) — 6 weights as woff2
  img/spike.svg         Standalone wheat spike, extracted from the official logo
  img/logo-{green,black,white}.svg  Full logo (kept for pages that use it — NOT this one)
  img/alsumait-field.jpg            Documentary photo used on the page
  audio/                Drop the real recording here (see below)
  grid-reference.pdf    The official brand grid, for reference
```

## Run it

Static files — serve the folder and open `index.html`:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

(Use a server rather than `file://` so the fonts and audio load with correct headers.)

## The real audio recording

The page is built for the **real** Principle #6 recording. Drop the supplied file at:

```
assets/audio/principle-6.m4a
```

Until it's present the player shows a clearly-labelled *unavailable* state and the
**transcript carries the evidence** — a synthetic/TTS voice is **never** substituted
(PRD §8, §10). No code change is needed once the file is added.

## Content model

`content/principle-6.json` is the **single source of truth** for this testament.
The page is its rendered template. Content is kept structured and extractable (not
fused into logic) so the two later views — **Entry A** (Testaments) and **Entry B**
(Living Map) — can render from one model, and so **English/French** can be added by
wrapping the string fields in a locale map, both without a structural rewrite
(PRD §3, §4.3, §10). None of that is built in this phase, by design.

## Brand & sourcing notes (the rules that shaped the build)

- **Standalone spike, not the full logo**, is this page's mark — the two must never
  share a composition (PRD §6.1). The org is credited as typeset text in the footer.
- **Green is a rare signal**, used on exactly two surfaces: the growth thread/spike,
  and the audio *playing* state (PRD §6.2). Canvas is a **warm dark neutral**, not
  near-black.
- **No stock or AI imagery, ever** (PRD §6.5). **No fabricated statistics** — the
  “Live Now” slot is an honest, empty, labelled state (PRD §9).
- **Only cleared quotes/transcript** are used, verbatim and attributed (PRD §8).
- **Reduced motion** has a complete static fallback: the thread renders fully drawn,
  all content is visible, nothing animates (PRD §10).

## Fonts

Self-hosted **Diab Orient 012** (the official 9-weight family; the *Traditional*
Naskh weight is reserved for his verbatim words). Web-embedding licence terms should
be confirmed from the official font package before a production deploy (PRD §11).

---

*Phase 1 — a prototype of one testament page. The landing experience, the Africa
map, the remaining six testaments, and the live-data layer are later phases.*
