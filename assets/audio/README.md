# ملفّات الصوت — Principle audio

Drop the **real** Principle #6 interview recording here, then point the
content model at it. No synthetic / TTS voice is ever substituted (PRD §8, §10).

## How to activate the player
1. Add the file, e.g. `assets/audio/principle-06.m4a`
   (recommended: AAC `.m4a` or `.mp3` for broad browser support).
2. In `content/principles.js`, set:

       audio: { src: "assets/audio/principle-06.m4a", ... }

3. The player detects the file on `loadedmetadata` and replaces the
   "pending" state automatically. If the file fails to load, the page
   falls back to the clearly-labelled pending state — it never fakes audio.

Until a file is supplied, the page ships as intended with a labelled
pending state; the transcript (PRD §8) is shown regardless for accessibility.
