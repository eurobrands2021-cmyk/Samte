# خطة التصميم — "ورقة من الأرشيف"
# Design Plan — Principle #6 · السعادة في العطاء

*Written before code, checked against PRD §2 (the forbidden list) and §12.*

## Concept — "A Leaf from the Archive"
The Principle page is a tall **archival document leaf** in official white
(`#F9F9F9`) resting on a **warm dark neutral desk** (`#221D17` — warm,
deliberately *not* near-black). The white leaf dominates the viewport; the
dark is only the margin. This sidesteps both AI-slop clichés named in §2.1:
it is neither a dark canvas with one neon accent, nor a warm-cream
high-contrast-serif + terracotta layout. It reads as a primary-source page
you would handle in an archive — the "Living Archive" philosophy (§4.4).

## Palette (documented hexes only + one sanctioned derived neutral)
| Token | Hex | Use |
|---|---|---|
| `--green` | `#2C9942` | Tier-1. **Two uses only** (§6.2): the spike's growth crown, and the audio *playing* state. |
| `--white` | `#F9F9F9` | Tier-1. The leaf / content surface. |
| `--black` | `#050505` | Tier-1. Text on the leaf (opacity steps for hierarchy — never a new hue). |
| `--sand`  | `#F8D09B` | Tier-3 secondary. Flat fill for the photo-pending block only; **black text only** on it (§6.2). |
| `--desk`  | `#221D17` | The one sanctioned derived value (§6.2: "warm dark neutral, not near-black"). Background/margin only — never a brand signal. |

No gradients, no shade variants, **no category colors** (the category→project
mapping is unconfirmed, so it is excluded per §6.2 / §11 — not guessed).

## Typography — the official DiabOrient012 (9 weights), self-hosted woff2
- **VeryHeavy / Heavy (900/800)** → the principle title. Heaviest = highest
  priority, per §6.4's weight-encoded hierarchy.
- **SemiLight / Light (400/300)** → narrator context and UI.
- **UltraLight (200)** → fine metadata / labels.
- **Traditional (the single Naskh weight)** → reserved for **his own recorded
  words and the Qur'anic verse**. The traditional hand carries the man's voice
  and scripture; the modern weights carry everything around it — §6.4's
  "legacy meets contemporary need" made literal.
- **Outfit 300/400** (geometric, low-contrast, subset to Latin + digits,
  ~15 KB) → the quiet numeral companion for Latin figures (dates, timecodes).
  Arabic-Indic numerals stay in DiabOrient. A deliberate pairing, not the
  Tajawal/Cairo default warned against in §6.4.

## Layout
Mobile-first, RTL-native (`<html dir="rtl">`, CSS **logical properties
only** — `padding-inline`, `margin-inline-start`, `inset-inline-start`; never
`left`/`margin-left`). `text-align: start` keeps every Arabic line beginning
at the right edge (§6.4). A single content column; the start (right) gutter
holds the signature spike.

## The one signature element (§7.6)
A single continuous **hand-drawn ink thread**, in the Handmarks spirit (built
on the idea of Dr. Al-Sumait's own hand), inked on the white leaf in its start
gutter. It **grows with scroll**: a bare stem that sprouts a wheat-spike crown
(tilting **right**, per §6.3) as the reader descends; the crown inks in
**green** only at full growth. It echoes Qur'an 2:261 (seed → spike) and is
the *only* place motion is spent. It is bounded to the content column so it
never shares a frame with the official logo sign-off (see the §6.1 note
below). `prefers-reduced-motion` renders it fully grown and static.

## Discipline (what we did *not* do)
No animated stat counters, no 01/02/03 numbered steps, no second animation,
no stock/AI imagery. One bold idea, quiet everywhere else (§2.2, §7.6).

## How the open dependencies are handled (§9, §11 — flagged, never faked)
- **Audio (§8):** the real-recording player is fully built and wired. No file
  was supplied in this batch, so it ships in a clearly-labelled *pending*
  state; drop the file in `assets/audio/` and set `audio.src`. No TTS ever.
- **"Live Now" data (§7.4):** the UI slot exists but is empty and labelled
  "awaiting a verified, dated source." No number is invented.
- **Photography (§6.5):** one labelled *pending* block at the correct 4:5
  ratio, flat Tier-3 fill, edge-touching — never stock/AI.
- **Category-color mapping (§6.2):** excluded entirely; not guessed.
- **Font web-embedding license (§6.8):** DiabOrient012 is the official
  supplied font; **verify its embedding terms before a production deploy.**

## One brand judgment call to confirm with the client (§6.1)
§6.1 forbids the **full official logo** and the **standalone official سنبلة
asset** appearing together in one composition. The signature element here is
an *original hand-drawn ink-thread illustration* (a Handmark-style growth
mark), not the official سنبلة SVG — and it is bounded to the content so it
does not sit in the same frame as the footer logo. We read this as compliant,
but it is a call the brand owner should sign off on.
