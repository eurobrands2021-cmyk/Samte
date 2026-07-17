# سبع سنابل — Seven Spikes
### موقع تخليد ذكرى الدكتور عبدالرحمن السميط · Dr. Abdulrahman Al-Sumait Memorial

Phase 1 prototype for Direct Aid Society (جمعية العون المباشر): a single,
fully-realized **Principle page** — Principle #6, **السعادة في العطاء**
(Happiness through giving) — built Arabic-only and RTL-native.

This is a **documentary/memorial** build, not a marketing site. Accuracy and
brand discipline are non-negotiable (PRD §9). See `docs/DESIGN.md` for the
design rationale and `docs/PRD.md` for the full brief.

## Running it
It is a static site — no build step. Serve the folder over HTTP (fonts need a
real origin; opening `index.html` from `file://` blocks web-font loading):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Structure
```
index.html            RTL document shell (semantic containers only)
content/principles.js The single content model — ALL Arabic strings live here
css/fonts.css         @font-face for DiabOrient012 (9 weights) + Outfit
css/styles.css        Design system: palette, type, layout, spike, a11y
js/app.js             Renders the page from the model; audio + scroll spike
assets/brand/         Official primary logo (green / black / white SVG)
assets/fonts/         Self-hosted woff2 (official font + subset Outfit)
assets/audio/         Drop the real recording here (see its README)
docs/                 DESIGN.md (design plan), PRD.md, brand-grid.pdf
```

### One content model, on purpose
Everything renders from `content/principles.js`. This is deliberate (PRD
§4.3, §10): strings are structured and extractable, and the model already
carries fields for the deferred phases so they can be added **without a
rewrite**:
- **Entry A (Testaments):** `order` + each principle's `title` / `geo`.
- **Entry B (Living Map):** each principle's `geo.country`.
- **i18n (§3):** strings sit under a language key (`ar`). A future `en`/`fr`
  sibling slots in beside it — no markup change. (i18n itself is **not** built
  yet, per §3.)

Only Principle #6 is fully authored; the other six are intentional stubs.

## Extending
- **Add the real audio:** see `assets/audio/README.md`. Never substitute
  TTS/synthetic voice (§10).
- **Add photography:** replace the pending block with a Direct-Aid-owned
  image at the same 4:5 frame, edge-touching. **No stock/AI imagery, ever**
  (§6.5).
- **Add "Live Now" data:** only with a verified, dated Direct Aid Society
  source; wire it into the `liveNow` slot (§9, §11).
- **Build more principles:** author their entry in the model and reuse the
  same page template.

## Brand & sourcing compliance (quick audit)
- Official palette only; green used as a rare signal (crown + audio playing);
  warm-dark neutral base, not near-black (§6.2). No category colors (mapping
  unconfirmed, §6.2/§11).
- Official DiabOrient012 font; the single Naskh weight reserved for scripture
  and his own words (§6.4). **Verify the font's web-embedding license before
  production** (§6.8/§11).
- The wheat spike (signature element) tilts right, is never cropped or shown
  at reduced opacity; it is an original ink-thread illustration, kept out of
  the same frame as the official logo (§6.1 — see the note in `docs/DESIGN.md`).
- No fabricated statistics, no invented quotes; the one verbatim quote is
  ≤15 words and attributed; the transcript matches PRD §8 exactly (§9).
- Full `prefers-reduced-motion` static fallback; RTL logical properties
  throughout; mobile-first (§10).
