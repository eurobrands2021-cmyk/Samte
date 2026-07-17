# Product Requirements Document (PRD)
# Dr. Abdulrahman Al-Sumait Memorial Website — "Seven Spikes" (سبع سنابل)

**Client:** Direct Aid Society (جمعية العون المباشر)
**Document version:** 2.0 (Final, consolidated)
**Status:** Approved for Phase 1 build
**Scope of this phase:** Arabic-only, single-template prototype

---

## 1. Executive Summary

A non-commercial, documentary tribute website for **Dr. Abdulrahman Al-Sumait** (1947–2013) — Kuwaiti physician who left medicine to found and lead humanitarian and da'wah work across 29+ African countries through Direct Aid Society. The site must function as a **living memorial and a tool for continuing his path** — not a static biography or a museum piece about a man who died.

This document consolidates and finalizes all prior direction (original PRD v1.0, brand-identity addendum, and build-clarification Q&A) into a single authoritative reference for the build team.

---

## 2. Design Mandate — Read Before Writing Any Code

Produce a written design plan first (palette as named hex values, typography pairing with rationale, layout concept with a rough wireframe, and the one signature element — see §7.6). Self-check that plan against the failure modes below before touching code.

### 2.1 Explicitly forbidden
- ❌ Near-black background with a single dominant bright accent color (the "AI-slop" cliché) — even though green is our brand color, it must never be used this way.
- ❌ Warm cream background + high-contrast serif + terracotta/clay accent — a separate, equally generic AI-generated tell.
- ❌ Broadsheet/editorial layout: hairline rules, zero border-radius, dense generic columns.
- ❌ Default, unconsidered Arabic web fonts (Cairo, Tajawal, Almarai used without intention).
- ❌ Decorative numbered steps (01/02/03) where content isn't genuinely sequential.
- ❌ Templated animated stat counters used as a default impact-display pattern.
- ❌ Any stock photography, under any circumstance (hard brand rule — see §6.5).

### 2.2 What we want instead
A visual language that could not be swapped onto any other nonprofit or memorial site — every choice justified by (a) the official Direct Aid Society brand system (§6), (b) Dr. Al-Sumait's real biography/geography, or (c) the Qur'anic wheat-spike metaphor (§4). Spend deliberate aesthetic boldness on exactly **one** signature element (§7.6); keep everything else disciplined and quiet around it.

---

## 3. Language & Phase Scope

- **This build is Arabic-only, RTL-native from the ground up** — not an LTR layout mirrored afterward.
- English and French are a **later phase**, not in scope now. Do not build i18n infrastructure yet, but keep content in a structured, extractable form (e.g., don't hardcode Arabic strings in ways that would require a full rewrite later).
- **First artifact to build:** a single, fully-realized Principle page (see §5), not the landing page and not multiple shallow sections. Recommended starting principle: **#6 — "Happiness through giving"** (السعادة في العطاء), since real primary-source audio is already available for it (see §8).

---

## 4. Core Concept: "Seven Spikes" (سبع سنابل)

### 4.1 The metaphor
Direct Aid Society's brand symbol is **السُّنبلة** (the wheat spike), taken directly from Qur'an 2:261:

> "مَثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ"
> *(A seed that grows seven spikes; in every spike, a hundred grains.)*

One seed (Dr. Al-Sumait) → seven spikes (seven principles he lived by) → each bearing many grains (the ongoing, multiplying impact today). The number seven is not arbitrary — it is literally the organization's own religious/visual symbol, not an invented framing device.

### 4.2 Structure: values, not chronology
Reject a chronological "born → studied → founded → died" structure. The site organizes around **seven testament-like principles (وصايا)**, each substantiated with real biography, real geography, and real archival material — a **guide to action**, not an exhibit.

| # | Principle (Arabic) | Geographic root | Evidence status |
|---|---|---|---|
| 1 | العلم قبل العمل (Knowledge before action) | Malawi — his first field | ⚠️ Needs stronger sourcing before publishing as a directly-documented testament |
| 2 | الأخلاق قبل الدعوة (Character before preaching) | Madagascar | Documented tribal-leader testimony (from prior research) |
| 3 | التمكين لا الإحسان (Empowerment, not charity) | Kenya/Tanzania — "Triangle of Hope" | Umma University founding documents |
| 4 | البساطة والوضوح (Simplicity and clarity) | Cross-cutting, not one country | Echoes Direct Aid's own "40 years of clarity and simplicity" tagline |
| 5 | الأمانة في كل قرش (Integrity to the last penny) | Organizational/financial transparency | Documented quote (see §8) |
| 6 | السعادة في العطاء (Happiness through giving) | The interview segment we hold audio for | **Real audio asset available now** — build this one first |
| 7 | الاستمرار حتى اليقين (Perseverance until certainty) | Kuwait — beginning and end of the journey | Documented quote (see §8) |

### 4.3 Dual entry point (two lenses on one content model — not two separate sites)
- **Entry A — "Testaments" view:** enter through the wheat spike; pick a principle; it routes to its geographic anchor.
- **Entry B — "Living Map" view:** enter through a blank Africa map; click a country; it surfaces the principle rooted there.

Both render from the same underlying content model. Do not duplicate content between them. **Entry B is out of scope for this phase** (§3) — build the content model so it can support both later without rework.

### 4.4 "Living Archive" philosophy (applies inside every principle page)
No over-produced cinematic sequences. Each principle page shows:
- Raw, credible primary material (real-quality audio, real archival photography if supplied, handwritten documents if available) — not artificially "beautified."
- Minimal narrator text — 1–2 lines of context max; the primary material carries the weight.
- An optional "Live Now" data strip tying the principle to a real, current, dated statistic — **only if a verified data source exists** (§9). Never fabricated.

---

## 5. Phase 1 Build Scope

### Include now
- One complete Principle page template, built out fully for **Principle #6**:
  - 1–2 line context
  - Primary evidence block: the real audio recording, with playback UI
  - A properly sourced direct quote (≤15 words if quoted verbatim; longer material paraphrased — see §9)
  - Back-link placeholder (target page doesn't need to exist yet)
- A minimal, static version of the wheat-spike motif as a visual anchor — not the full animated seven-branch landing experience.

### Defer to later phases
- Full interactive Africa map (Entry B)
- The remaining six Principle pages
- The "Live Now" data layer (blocked on Direct Aid Society API/data access — do not simulate or fake this data; build the UI slot but leave it empty/clearly labeled until real data exists)
- English and French locales

---

## 6. Brand Identity — Mandatory Constraints

*(Verified directly from directaid.design — the official Direct Aid Society brand guidelines site. Do not approximate; pull actual files from the links in §6.7.)*

### 6.1 Logo
Three components: calligraphic wordmark (المخطوطة) + wheat spike (السنبلة) + circle (الدائرة) — together the only approved primary logo. **Green is the default/official logo color**; black and white are approved alternates. A secondary logo variant exists for country-office branding (adds Arabic+English office name) — not relevant to this phase. **Hard rule: the full logo and the standalone spike must never appear together in the same composition.**

### 6.2 Color system (three tiers — use only documented hex values, no gradients or shade variants)

**Tier 1 — Official:**
`#2C9942` (green) · `#F9F9F9` (white) · `#050505` (black)

**Tier 2 — Category colors** (signal project type — education, health, economic empowerment, awareness/da'wah, relief/poverty alleviation, construction):
`#DF3B2C` · `#904D9D` · `#EE7BAD` · `#27A8E0` · `#0457A2` · `#49575F` · `#9BA538` · `#F1BB1A` · `#F88D2A`
⚠️ **Exact hex-to-category mapping must be visually confirmed from the official color booklet (§6.7) before implementing category-coded UI** — the website's text layout does not make this unambiguous.

**Tier 3 — Secondary colors** (backgrounds only):
`#F8D09B` · `#E5E5E4` · `#F2F09A` · `#DFD2E7` · `#E2EED6` · `#FAD4DC` · `#C9E6E3`
Hard rule: any text on a secondary-color background must be **black only**. The spike/logo must never be rendered in a secondary color.

**How to use green in this build:** as a **rare, meaningful signal** — not a dominant background or omnipresent accent. Concretely: reserve it for (a) the wheat-spike growth moment, and (b) the audio player's active/playing state. Base background should be a warm dark neutral (not true/near-black), with official white for content surfaces.

### 6.3 The wheat spike
Always tilts right (documented religious/cultural significance, not just aesthetic). Positioned at the farthest point from the container's right edge, equal spacing to left and bottom. Never cropped, used as a background fill, shown at reduced opacity, rendered perfectly vertical, or split apart. Use only the documented color set (§6.7 download).

### 6.4 Typography
Official font: **9 weights** — 8 modern/soft-edged + 1 traditional Naskh weight (deliberately included to connect the 40-year legacy with contemporary needs). Hierarchy is encoded two ways simultaneously: font weight (heaviest = highest priority) and structural position. Arabic text must always begin from the right edge of its container — never centered, never left-started.

**Latin/number pairing:** for inline numerals or occasional English terms, pair with a geometric sans with a neutral, low-contrast rhythm that does not visually compete with the Arabic letterforms — numerals should read as calm supporting content, not a second display voice. Do not default to whatever Latin cut ships paired with Tajawal/Cairo; make a deliberate choice consistent with the official font's soft-edged, modern-with-one-traditional-weight character.

### 6.5 Photography
**All images must be Direct Aid Society-owned. No stock photography, ever, under any circumstance.** Before overlaying logo/spike/text on a photo, the photo must be pre-composed so no overlay sits on the image's focal point. If an image doesn't fill its frame, it must touch at least one container edge, with remaining space filled by a brand color (secondary colors take priority).

**For this prototype specifically:** if no real Direct Aid Society photography is supplied at build time, build the layout to accommodate photography (correct frame ratios, edge-touching per the rule above) but leave those slots as **clearly-labeled placeholder blocks** (flat brand-color fill + a small "photo pending" label). Do not substitute stock or AI-generated imagery that could later be mistaken for a final asset. This prototype can and should ship without photography if none is available — audio, typography, and the spike motif should carry it.

### 6.6 Illustrations
Permitted only when photo/video can't adequately convey the message. Must be originally created for Direct Aid Society (never borrowed/stock), official brand colors only, flat/2D, simple rather than visually complex, and consistent with the organization's religious/ethical guidelines.

### 6.7 Icons & handmarks
- **Icons:** OCHA icon library only. Not outlined/hollow, brand colors only, avoid sharp edges, keep simplified.
- **Handmarks (العلامات اليدوية):** built specifically on Dr. Al-Sumait's own handwriting/annotation style — a direct, documented, sourced connection between the brand system and the man himself. Used only on templates with **no photo or video** (text/illustration-only layouts). Restricted to exactly **three approved colors**.

### 6.8 Official downloadable assets — pull these directly, do not recreate from written description

| Asset | Link |
|---|---|
| Full brand standard / grid system | https://drive.google.com/drive/folders/1YNJgsxYmTEhmgTYDVjyv3O-1Cnq045sM |
| Primary logo (PNG/SVG/PDF) | https://drive.google.com/drive/folders/1Vl6-5tqUnE_Ocox8vId2qzrYpbg5zjd8 |
| Secondary/country-office logo | https://drive.google.com/drive/folders/1ogqU-_s0HAktV6AdTGZxOgyThfy03ijj |
| Wheat spike (all colors/formats) | https://drive.google.com/drive/folders/10WTXumxM3Ir2YnlNuxAwJ0YkjgSVK-I4 |
| Official color booklet | https://drive.google.com/drive/folders/1MeLorxEQu-jnqG4FaWWmCjhblqNb3WVC |
| Official font (9 weights) | https://drive.google.com/drive/folders/1U6noP4INQfI5Wm066L7w8xOnVJLpl0EB |
| Handmarks | https://drive.google.com/drive/folders/1coci0EBbd7AxtuIsWJ2-ducImyHdmX7r |
| OCHA icon library | https://drive.google.com/drive/folders/1_e41rKBtn3uhw87zTXC9KWzXJMC0sppW |
| Official project-board template | https://drive.google.com/drive/folders/1B3aYZZ45QqDDWETtMRrgoegdTr--16Ve |

Font licensing: the 9-weight font is downloadable directly from the link above — verify the license terms included in that download permit web-embedding before shipping to production.

---

## 7. Experience Structure

### 7.1 Landing (out of scope for Phase 1 build, but design intent for reference)
A ghost/outline map of Africa with a single wheat spike growing from Kuwait's position — this *is* the hero, not a headline+stat-block pattern.

### 7.2 Entry A — Testaments (deferred)
Seven spike-branches, each visually pointing toward its real geographic anchor.

### 7.3 Entry B — Living Map (deferred)
Interactive Africa map, 29+ countries. Requires a verified Direct Aid Society data source before real numbers can be shown (§9).

### 7.4 Principle page template — **build this now, for Principle #6**
- 1–2 line context (minimal narrator text)
- Primary evidence block: real audio player
- Direct sourced quote
- Optional "Live Now" strip — omit entirely for this phase (no verified data source yet)
- Back-link to spike/map views (placeholder target)

### 7.5 Archive/Sources page (deferred)
Full citations, primary sources, his four authored books, links to Direct Aid Society materials.

### 7.6 Signature element
Exactly one bold, brand-justified visual device carries through the experience — e.g., a single continuous "ink thread" built on the Handmarks system, growing/transforming as the visitor scrolls, echoing the wheat-spike's growth. Keep everything else restrained around it. Do not stack multiple "big ideas" in one build.

---

## 8. Verified Biography & Sourced Quotes (for this build)

**Dr. Abdulrahman Hamoud Al-Sumait** (15 Oct 1947 – 15 Aug 2013), Kuwaiti physician, gastroenterology specialist (Iraq/UK/Canada-trained), left medicine to found what became Direct Aid Society in Malawi in 1981, expanding to 29+ African countries. Died in Kuwait after a long illness; buried in Sulaibikhat Cemetery.

**Quotes cleared for use in this build:**

> "سأُلقي عصا الترحال يوم أن تضمنوا لي الجنة، وما دمت دون ذلك فلا مفرَّ من العمل حتى يأتي اليقين."
> *(I will only lay down my traveling staff the day you guarantee me Paradise — until then, there is no escape from work, until certainty comes.)*

> "أموال الناس التي دفعوها لعمل الخير لا يمكن أن أفرط في ريال واحد منها."
> *(I cannot waste a single riyal of the money people gave for charity.)*

**Principle #6 primary audio — transcript (real recording, uploaded separately, attach in the Claude Code conversation):**

> "أنا شخصٌ عاديّ، مثلي مثل كل مواطنٍ أو مقيمٍ في هذه الأرض الطيّبة، أرض العرب والمسلمين، يبحث عن السعادة. وغالبيّة الناس تبحث عن السعادة في المال؛ يظنّون أنّهم كلّما زادت أموالُهم، صاروا أسعد. [Interviewer: هل وجدتَها هنا، في الأدغال؟] أنا أعتقد أنّي، أنا وزوجتي وأولادي، وجدنا السعادةَ هنا."

Both quotes and the transcript above are within safe paraphrase/short-quote limits and properly attributed — do not extend any single quoted passage beyond what's shown here.

---

## 9. Accuracy & Sourcing Discipline (non-negotiable)

This is a documentary/memorial project for a real historical figure and a real charity — not a marketing site.

- **Do not display unverified or disputed statistics anywhere in this build** (e.g., claimed conversion numbers like "11 million" are contested and excluded entirely — do not caveat them in the UI, simply omit them).
- Only use numbers with direct, dated, primary sourcing from Direct Aid Society's own current official totals — and even those must carry visible source attribution, never presented as bare stats.
- Where category-color mapping or any factual claim is unconfirmed (§6.2), exclude it from this build rather than guess.
- Do not invent quotes, dates, or attributions. Mark any uncertain content `[NEEDS SOURCE VERIFICATION]` rather than guessing.
- Any single verbatim quote used in UI copy should stay short (roughly ≤15 words) and properly attributed; longer material should be paraphrased in original wording.

---

## 10. Technical Requirements

- Mobile-first responsive build.
- RTL-correct throughout: use CSS logical properties (`margin-inline-start`, not `margin-left`), never manually mirror LTR assumptions.
- Motion must be deliberate and orchestrated (not scattered/ambient for its own sake), and must fully respect `prefers-reduced-motion` with a complete static fallback — no motion-dependent content should be inaccessible when reduced motion is requested.
- Audio playback UI should be built for the real uploaded recording (see §8) — no synthetic/TTS voice substitution.
- Architect the content layer so that Entry A/B duality (§4.3) and future i18n (§3) can be added later without a structural rewrite, even though neither is built now.

---

## 11. Open Dependencies (flag, do not fabricate workarounds)

| Dependency | Status | Handling until resolved |
|---|---|---|
| "Live Now" data feed from Direct Aid Society | Not yet available | Omit from Phase 1 UI entirely |
| Real photography/video from Direct Aid Society archive | Not yet supplied | Use labeled placeholder blocks, never stock/AI substitutes |
| Category-color-to-project-type exact mapping | Ambiguous from source text | Confirm visually from official color booklet before using |
| Font web-embedding license terms | Font file available, license unconfirmed | Verify terms in the downloaded package before production deploy |
| Additional audio/video/documents for Principles #1–5, #7 | Not yet supplied | Build only Principle #6 fully in this phase |

---

## 12. Deliverable Expectations for This Pass

1. A short written design plan (palette as named hex values, type pairing with rationale, rough wireframe, the one signature element) — checked against §2 before any code is written.
2. A working prototype of **one complete Principle page (#6)**, per §5 and §7.4.
3. Deliberate, orchestrated motion with full `prefers-reduced-motion` support.
4. Fully mobile-responsive, RTL-native markup and styling.
5. No stock imagery, no fabricated statistics, no invented quotes — per §6.5 and §9.
