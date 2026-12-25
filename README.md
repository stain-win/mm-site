# miroslavmitrovic.rs

Portfolio landing page for Miroslav Mitrović — Web Developer, Belgrade.

The homepage is a walk through a low-poly desert garden, described in `HOMEPAGE.md`.
Earlier versions stay in the repo and open in the dev server at `/homepage1`,
`/homepage2` and `/homepage2-1`; they are not part of the live site.

## Release

The site is static and hosted on Firebase. A pull request gets a preview link; merging
to `main` publishes to miroslavmitrovic.rs. The Angular site before 2.0 is tagged `v1.0.0`.

## Stack

- **SolidStart** (SSR + static prerender for SEO)
- **Tailwind CSS 4** (`@theme` design tokens in `src/app.css`)
- **GSAP + ScrollTrigger** — per-letter hero choreography and scroll reveals (`src/lib/animations.ts`)
- **Kinetic variable type** — the hero name is Bricolage Grotesque's variable build;
  its `wght` axis (200–800) is driven per-letter by cursor proximity and scroll velocity
  (`src/lib/kinetic-type.ts`), plus an interactive weight-axis specimen
  (`src/components/Specimen.tsx`). The whole design system is documented in `DESIGN.md`.
- **Typographic glyph field** — DOM-based hero backdrop: a type-specimen grid
  of outlined glyphs in three depth layers (per-layer blur + pointer parallax),
  with a cursor lens and ambient character flicker (`src/lib/glyph-field.ts`);
  a radial scrim separates the field from the hero copy
- **TypeScript** (strict)

## Typography

Set in **Bricolage Grotesque** (display, variable `wght`, filled + hollow-outline
pairing) and **Gambetta italic** (editorial serif accents), with **Switzer** for
body copy. Bricolage is served from Google Fonts (variable); Switzer + Gambetta from
Fontshare.

## Commands

```sh
npm run dev        # dev server on http://localhost:3000
npm run build      # production build → .output/ (prerendered index.html)
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

## Editing content

Homepage: `src/components/DesertShell.tsx` (hero, contact), `src/lib/projects.ts`
(projects) and `src/routes/index.tsx` (about, SEO). The list below is for `/homepage1`.

- Hero copy: `src/components/Hero.tsx`
- Projects: `PROJECTS` array in `src/components/Work.tsx` (alternating
  editorial spreads — art panel, hollow numeral, aligned title block)
- Bio / capabilities / stack: `src/components/About.tsx`
- Email & socials: `src/components/Contact.tsx`
- SEO meta + JSON-LD: `src/routes/index.tsx`
- OG image: `public/og.png` (1200×630-ratio screenshot of the hero)

## Notes

- All content is server-rendered and readable without JavaScript; motion is
  layered on top (the `js` class on `<html>` gates hidden initial states).
- `prefers-reduced-motion` disables GSAP timelines, the glyph flicker and the
  cursor lens (the field renders as a static specimen grid).
- The glyph field is plain DOM + CSS transitions — no WebGL payload.
