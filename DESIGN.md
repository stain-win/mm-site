# Design System — Miroslav Mitrović Portfolio

> Source of truth for every visual and UI decision on miroslavmitrovic.rs.
> Read this before changing fonts, color, spacing, motion, or layout. Do not
> deviate without explicit approval. Tokens live in `src/app.css` (`@theme`);
> this file explains the *why* behind them.
>
> The homepage at `/` is the desert walk. Its colors, scene and motion are in
> [HOMEPAGE.md](HOMEPAGE.md), which wins where the two differ. The rest of this
> file describes the previous homepage, kept at `/homepage1`.

## Product Context
- **What this is:** Personal portfolio landing page for a web developer.
- **Who it's for:** Prospective clients and studios evaluating craft; design/dev
  award juries (Awwwards/Behance-tier).
- **Space/industry:** Creative developer portfolios — a crowded category where
  most entries look interchangeable.
- **Project type:** Single-page marketing/editorial site (SolidStart, SSR + static
  prerender).

## The Memorable Thing
**The typography itself.** The site IS a type specimen. The medium is the message:
a developer who treats type as a *material* — something that responds, deforms, and
breathes under interaction. Every decision below serves this. If a change does not
make the type more expressive or more legible, it is probably wrong.

## Aesthetic Direction
- **Direction:** Dark editorial-brutalist / type-specimen.
- **Decoration level:** Intentional — film grain, a depth-blurred glyph field, and
  one signal-red accent. Type and negative space do the heavy lifting; effects
  support, never decorate for their own sake.
- **Mood:** Confident, premium, a little severe. Nothing shouts; the red accent is a
  rare event. "This person has taste and does not need to prove it."
- **Reference direction (2026):** grotesque-vs-serif "mutant heritage" clash;
  variable fonts as the default for premium work; kinetic type reacting to input.

## Typography
The pairing is the brand. A neo-grotesque crashing into an editorial italic serif.

- **Display/Hero:** **Bricolage Grotesque** — loaded as the **VARIABLE** build
  (`wght` 200–800, plus an optical-size axis). This is non-negotiable: the variable
  weight axis is what makes the hero name kinetic. Load the variable range via the
  Google Fonts `css2` URL (`wght@...,200..800`), NOT pinned static weights. Chosen
  over Clash Display, which had become a template/AI default — Bricolage's
  deliberately irregular, "set-by-hand" forms suit the type-as-material thesis and
  read as a considered choice rather than a stock one.
- **Editorial accent:** **Gambetta** (italic) — used for interjections, captions,
  project blurbs, and the contact line. Carries more identity than the grotesque;
  do not replace it with another serif without reason.
- **Body:** **Switzer** (400/500) — neutral workhorse for paragraph copy.
- **UI/Labels/Meta:** system monospace stack (`--font-mono`) in uppercase with wide
  tracking — section indices, eyebrows, the specimen readout.
- **Loading:** two sources, both `display=swap`. Switzer + Gambetta from Fontshare
  (`f[]=switzer@400,500&f[]=gambetta@400,401`, preconnect `api`/`cdn.fontshare.com`).
  Bricolage Grotesque from Google Fonts
  (`css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800`, preconnect
  `fonts.googleapis.com` + `fonts.gstatic.com`).
- **Scale:** fluid via `clamp()`.
  - Hero name: `clamp(3.2rem, 12.5vw, 11.5rem)`
  - Specimen word: `clamp(3.2rem, 14vw, 12rem)`
  - Section display (work titles, contact): `clamp(2.4rem, 5vw, 4.8rem)` /
    `clamp(2.6rem, 9vw, 8.5rem)`
  - Body: 16px base, `text-base`/`text-lg`; line-height 1.5–1.7.
  - Mono meta: 11–12px, `tracking: 0.18–0.22em`, uppercase.
- **Tracking:** display uses `--tracking-tightest: -0.04em`. Never tighten body.

## Color
Restrained. One accent, neutrals, color is rare and meaningful.
- **Approach:** restrained (1 accent + warm neutrals).
- **Ink (background):** `#191512` (`--color-ink`) — warm near-black, not pure black.
- **Ink-2 (raised surface):** `#221d19`.
- **Bone (primary text):** `#ece8e1` — warm off-white.
- **Ash (muted text):** `#97907f` — meta, secondary copy.
- **Signal (accent):** `#ff3b2e` — the only saturated color. One use per viewport:
  the hero period, an eyebrow, a hover state, the slider thumb. Never fill large
  areas with it.
- **Line (hairlines):** `rgb(236 232 225 / 0.16)` — borders, dividers, glyph strokes.
- **Mode:** dark-only by design (`color-scheme: dark`). No light mode.
- **Selection:** signal background, ink text.

## Spacing
- **Base unit:** 4px (Tailwind scale).
- **Density:** spacious — generous vertical rhythm between sections
  (`py-24`/`py-36`), large gaps between work spreads (`gap-32`/`gap-48`).
- **Scale:** 2(0.5) 4(1) 8(2) 16(4) 24(6) 32(8) 48(12) 64(16) and up.
- **Max content width:** 1600px, gutters `px-5` (mobile) → `px-8` (≥sm).

## Layout
- **Approach:** creative-editorial. Asymmetry, grid-breaking oversized type,
  intentional overlap.
- **Hero:** poster, not document. Name bleeds large; rotated serif annotation
  top-right; CTAs bottom. A radial scrim anchors the copy over the glyph field.
- **Work:** alternating editorial **spreads** (NOT a numbered-row list — that
  pattern is overused). Each: a 16:10 art panel with a hollow monogram, an
  oversized hollow numeral bleeding off the opposite edge, and a side-flipped
  title block. Sides mirror every other project.
- **Specimen band:** full-width bordered interlude between Hero and Work (reclaims
  the slot a marquee would occupy, but interactive instead of a cliché scroller).
- **Border radius:** ~0. Hard edges are part of the brutalist register. The only
  radii are the round status dot and the slider track.

## Motion
Motion exists to prove the "type as material" thesis. Foreground type leads;
background is atmosphere.
- **Engine:** GSAP + ScrollTrigger (load choreography, scroll reveals, parallax).
- **Kinetic display type** (`src/lib/kinetic-type.ts`): the hero name is the live
  variable font. Per-letter `wght` rises with cursor proximity (base 520 → 720
  within a 300px lens, `prox^1.6` falloff) and the whole word thickens with scroll
  velocity, then eases back (0.18/frame). This is the signature interaction.
- **Interactive specimen** (`src/components/Specimen.tsx`): a draggable `wght`
  200–700 slider scrubbing a live specimen word, with a numeric readout and a
  one-time entrance sweep (200 → 340) on scroll-into-view. Keyboard-operable;
  44px touch target.
- **Glyph field** (`src/lib/glyph-field.ts`): three depth layers (per-layer blur +
  pointer parallax), a cursor lens that fills mid/near glyphs red, ambient flicker.
  Deliberately secondary to the foreground type.
- **Reveals:** per-letter hero rise; `clamp()` ScrollTrigger starts so elements near
  the page bottom still fire; work art panels scale + parallax in.
- **Easing/Duration:** enter `power3/power4.out` (~0.9–1.1s for big reveals);
  micro-interactions 150–300ms; color/weight transitions ~450ms.
- **Reduced motion:** `prefers-reduced-motion` disables GSAP timelines, the glyph
  flicker/lens, kinetic weight (rests at 520), and the specimen entrance sweep
  (rests at 340; the slider still works because it is user-driven).

## Accessibility & SEO Guardrails
- All content server-rendered and readable with JS off; the `js` class on `<html>`
  gates hidden initial states so crawlers/no-JS users see everything.
- Single `<h1>`; semantic landmarks; mono eyebrows are decorative, not headings.
- Lighthouse target: 100 Accessibility / Best Practices / SEO. Maintain it.
- Touch targets ≥44px (see specimen slider). Contrast: bone-on-ink and ash-on-ink
  both pass AA.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-06-11 | Initial build: SolidStart + Tailwind 4 + GSAP, dark editorial-brutalist, Clash Display + Gambetta + Switzer | Awards-worthy type-led portfolio brief |
| 2026-06-11 | Removed marquee; replaced WebGL particle hero with DOM glyph field; added Gambetta italic | User: marquee/background overused, push typography further |
| 2026-06-12 | Glyph field given 3-layer depth (blur + parallax) + hero scrim; Work became editorial spreads | User: background clashed with hero text; work section overused |
| 2026-06-13 | Clash Display switched to VARIABLE build; kinetic hero name (cursor + scroll drives `wght`); interactive specimen band | /design-consultation: memorable thing = "type as material"; make the type itself the kinetic subject, not the decoration |
| 2026-06-13 | Display face swapped Clash Display → **Bricolage Grotesque** (Google Fonts variable, wght 200–800); kinetic MAX 720→760, specimen axis 700→800 | Clash had become a template/AI default, undercutting the "rare typographic taste" thesis; Bricolage's irregular forms fit type-as-material and read as an intentional choice |
