# Design Plan — Principle Page Prototype
## "سبع سنابل" · الوصية السادسة: السعادة في العطاء

Written first, per PRD §2 and §12. Self-checked against the §2.1 failure modes
before any code was written (see the checklist at the bottom).

---

## 1. What this prototype is

A single, fully-realized **Principle page** for Principle #6 — *السعادة في العطاء*
(Happiness through giving) — Arabic-only, RTL-native. It is a template: the six
other testaments render from the same structure later, and the content sits in a
small structured data object (`assets/data/principle-6` inlined) so Entry A /
Entry B duality and future i18n can attach without a rewrite (PRD §3, §4.3, §10).

Principle #6 was chosen because it is the one with a real primary-source audio
recording (PRD §3, §4.2).

---

## 2. Palette (named hex — documented brand values only, no gradients/shades)

| Role | Value | Source & justification |
|---|---|---|
| Page canvas ("soil") | `#1C1712` | A **warm dark neutral, not near-black** (PRD §6.2). Derived warm-earth tone — the ground the spike grows from. Deliberately *not* `#050505`. |
| Canvas raised | `#241D16` | Slightly lifted warm neutral for depth without a second hue. |
| Content surface | `#F9F9F9` | Official white (Tier 1). All reading happens here. |
| Ink on white | `#050505` | Official black (Tier 1). |
| Signal green | `#2C9942` | Official green (Tier 1) — used **only twice**: the spike/growth-thread, and the audio player's *playing* state (PRD §6.2 "rare, meaningful signal"). Never a background, never an omnipresent accent. |
| Quote surface | `#E2EED6` | Tier-3 secondary (pale field-green) — background **only**, for the Naskh sourced-quote card. Text on it is **black only** (PRD §6.2 hard rule). |
| Muted ink | rgba over canvas | Warm off-whites for secondary text on the dark canvas (not a new brand hue — tints of white). |

Green appears on **two** surfaces in the whole page. That is the entire point of
§6.2 and the direct antidote to the §2.1 "one bright accent on near-black" cliché.

---

## 3. Typography

**Family:** the official **Diab Orient 012** (9 upright weights: VeryThin →
VeryHeavy, plus one Traditional/Naskh weight). Self-hosted `woff2`.

Hierarchy is encoded **two ways at once**, exactly as PRD §6.4 requires — by
weight (heaviest = highest priority) and by structural position:

| Element | Weight | Rationale |
|---|---|---|
| Principle title (السعادة في العطاء) | **VeryHeavy** | Heaviest cut = highest priority. |
| Section headings | Heavy / Bold | Second tier. |
| Eyebrow / labels | SemiLight (tracked) | Quiet structural signposts. |
| Body / context | Light | Long-form calm reading. |
| **Sourced quotes** | **Traditional (Naskh)** | The one traditional weight, used deliberately to connect the 40-year legacy to the man's own words (PRD §6.4). Reserved *only* for his verbatim quotes. |

**Arabic always starts from the right edge** of its container — never centered,
never left-started (PRD §6.4). Enforced with `text-align: start` + RTL.

**Numerals / Latin pairing (PRD §6.4):** Diab Orient 012 already ships a
cohesive Latin cut **and both Western and Arabic-Indic digits**. The deliberate
choice is therefore to use the family's *own* Arabic-Indic numerals (٦, dates,
times) — soft-edged and unified with the Arabic by construction, so numerals
"read as calm supporting content, not a second display voice." No competing
geometric sans is introduced, because introducing one would *create* the second
voice §6.4 warns against.

---

## 4. Layout concept + wireframe

Single scroll column, mobile-first, RTL. Content lives on white surfaces set into
the warm-dark "soil" canvas. The reading edge (right, in RTL) carries the one
signature element (§6 below).

```
 RTL — reading starts at the RIGHT edge
┌──────────────────────────────────────────────┐  ← warm-dark canvas (#1C1712)
│  🌾 (standalone spike, green)   [thread top]  │
│                    الوصية السادسة ٦           │  eyebrow (SemiLight) + Arabic-Indic 6
│                السعادة في العطاء              │  title (VeryHeavy), right-aligned
│         سطر أو سطران من السياق فقط.            │  1–2 line context (Light)
│  │                                            │
│  │ ┌────────────────────────────────────┐    │
│  │ │  [documentary photo — touches edge] │   │  photo frame, edge-bleed (§6.5)
│  │ └────────────────────────────────────┘    │
│  │        caption · مصدر الصورة               │
│  ●←leaf node                                  │
│  │ ┌── PRIMARY EVIDENCE ────────────────┐    │
│  │ │  ▶  التسجيل الأصلي   ──────○──  0:00 │   │  custom RTL audio player
│  │ │  [transcript, right-aligned]        │   │  real primary material
│  │ └────────────────────────────────────┘    │
│  ●←leaf node                                  │
│  │ ┌── quote card (#E2EED6, black) ─────┐    │
│  │ │  » … «   (Naskh)                    │   │  sourced verbatim quote
│  │ │        — د. عبدالرحمن السميط         │   │
│  │ └────────────────────────────────────┘    │
│  │  [ Live Now slot — labeled empty ]        │  §5/§7.4: UI slot, no fake data
│  ↓                                            │
│      → العودة إلى السنابل (back placeholder)  │
│      جمعية العون المباشر · تكريم موثّق        │  wordmark as TEXT (see §6.1 note)
└──────────────────────────────────────────────┘
```

The thread (`│`) runs down the **start edge**; leaf-nodes (`●`) bud at each
section — the spike, repeating.

---

## 5. Signature element (exactly one — PRD §7.6)

**"خيط النموّ" — the growth thread.** A single continuous ink stroke, in the
Handmarks spirit, running down the reading edge. It **originates from the
standalone wheat-spike** at the top (the seed) and **grows downward as the
visitor scrolls**, sprouting a small leaf-node at each section — a literal
re-enactment of the Qur'anic spike growing (§4.1). The growing tip is the only
moving green in the page.

Everything else is deliberately quiet so this one device carries the experience.
No stacked "big ideas."

- **Motion:** scroll progress drives the stroke's `stroke-dashoffset` (the line
  draws on as you descend). Section content fades/rises gently on reveal. The
  audio player's play state pulses the spike tip green.
- **`prefers-reduced-motion`:** the thread renders **fully drawn and static**,
  all content is visible with no reveal transitions, and nothing pulses. No
  content is motion-dependent (PRD §10, §2.2, §12.3).

---

## 6. Brand-rule compliance notes (decisions that could bite later)

- **Standalone spike, not the full logo, is this page's mark.** PRD §6.1 hard
  rule: the full logo and the standalone spike must never share a composition.
  This page is built around the standalone spike (header anchor + growth thread),
  so the **full logo does not appear anywhere on it**. The organization is
  credited in the footer as **typeset text** ("جمعية العون المباشر"), not the
  logo lockup. The full logo SVGs are kept in `assets/img/` for pages that use
  the logo instead (e.g. a future landing page).
- **Spike** is the exact geometry extracted from the official logo file
  (`assets/img/spike.svg`), right-tilting, never cropped / never reduced-opacity /
  never a background fill / never perfectly vertical / never a secondary color
  (PRD §6.3). Rendered in green (`currentColor`).
- **Photography (§6.5):** the supplied documentary image of Dr. Al-Sumait in the
  field is used (it directly depicts the audio's setting — "هنا، في الأدغال").
  It touches the container edge; no overlay sits on its focal point. **No stock
  or AI imagery** is used anywhere. If this image were considered unverified, its
  slot degrades to a labeled brand-color placeholder — but it is treated as the
  supplied Direct Aid documentary asset for this build.
- **Live Now (§5, §7.4):** the UI slot exists but is **clearly labeled as
  awaiting a verified source** and shows **no numbers**. No fabricated statistics
  anywhere (PRD §9).
- **Quotes (§8, §9):** only the two cleared quotes and the cleared audio
  transcript are used, verbatim and attributed, none extended beyond the source.

---

## 7. Self-check against §2.1 forbidden failure modes

- [x] **Near-black + one bright accent** — canvas is a *warm* dark (`#1C1712`),
      and green appears on only two surfaces as a signal, never dominant.
- [x] **Cream + high-contrast serif + terracotta** — not used; dark warm canvas,
      white surfaces, the brand's own soft-edged type.
- [x] **Broadsheet/editorial hairlines, zero radius, dense columns** — single
      soft column, generous rhythm, rounded surfaces, one organic thread.
- [x] **Default Arabic web fonts (Cairo/Tajawal/Almarai)** — the official Diab
      Orient 012 only.
- [x] **Decorative 01/02/03 steps** — none; the one numeral (٦) is the real
      testament number, structural not decorative.
- [x] **Templated animated stat counters** — none; Live Now is an honest empty
      slot.
- [x] **Stock photography** — none, ever.

This visual language could not be lifted onto another nonprofit: it is built from
the Direct Aid spike geometry, the Qur'anic growth metaphor, Diab Orient 012, and
this man's real field photograph and recorded words.
