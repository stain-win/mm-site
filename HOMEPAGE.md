---
name: Miroslav Mitrović — Desert walk
description: The homepage at / (built as homepage2-2)
---

## Overview

A walk through the desert garden. It shares colors, typography, hero copy, contact and motion rules with [HOMEPAGE2-1.md](HOMEPAGE2-1.md). The difference is the scene: scrolling moves a camera at eye level along a sand path at night.

## Stops

Each project has its own planting, on alternating sides of the path, with copy on the other side and a large stone below it. The stone shows the whole first screen of the project, scaled down, where HOMEPAGE2-1 shows a close-up.

- **CodeGenerato.rs:** an organ-pipe cluster, one stem per tool.
- **tally:** a household of round barrels, big and small.
- **Gaia:** one tall stem inside a ring of agave blades.
- **About:** a single plant in full bloom, with room around it.
- **Contact:** the densest grove, at the end of the path.

The plants, their spacing and the camera live in [trail.ts](src/lib/trail.ts). The order of its stops must match the `data-station` elements on the page.

## Project descriptions

The first sentence of a project's `blurb` is its lede, in Gambetta italic, and the rest follows in Switzer. On project pages the opening line is a lede, and so is the first sentence of every chapter. Write each blurb so its first sentence says what the project is, and each chapter so its first sentence stands on its own.

## Interaction

The walk rests near each stop and moves between them. Dragging looks around. While paused, or with reduced motion enabled, the camera cuts from stop to stop. `public/trail.png` stands in for the scene until it loads.

Tapping a cactus keeps its flower open and a little larger. Tapping it again lets it close. The choice is saved in the visitor's own browser (`localStorage`, key `desert-garden-1`; change the key when plants are added or reordered). With one flower kept at each of the six stops, a shooting star crosses the sky.

A fox waits at every stop and slips away while the visitor walks. It never moves while copy is being read. The speaker button plays wind and crickets, made with [Web Audio](src/lib/night-sound.ts). Sound is always off until the visitor asks for it, and stops when the tab is hidden.

## Night to dawn

The walk starts at night. From Gaia onwards the horizon warms, reaching first light at Contact. Only the horizon changes: the top of the sky stays dark so the copy keeps its contrast. The colors come from the sand, rocks and `--sun`.

## Project pages

`/work/codegenerato`, `/work/tally`, `/work/gaia` and `/work/esp32rs` use the same walk with the project's own planting at both ends. Copy lives in [projects.ts](src/lib/projects.ts) and must be checkable against the project itself. `<slug>-scene.png` stands in while the scene loads and `<slug>-og.jpg` is the social card.

Search and social tags live in [Seo.tsx](src/components/Seo.tsx), and structured data in [site.ts](src/lib/site.ts). `sitemap.xml` and `llms.txt` are built from the project list. When a page's content changes, update its `updated` date in `projects.ts`, or `HOME_UPDATED` for the homepage. Each project needs as many stops in `trail.ts` as it has chapters, plus the opening and the contact section.

A page's chapters come in one order: what the project does (with a stone where there is a screenshot), then one "What it's made of" chapter, then developer commentary, which ends the page.

- **What it's made of** has a `stack`: at most four parts, each with what it does and why it is there. A personal reason goes here only if Miroslav gave it.
- **Commentary** (`commentary`) is how a part was built, in the first person. Its title is set in the serif italic and its first sentence stays in the sans, a little brighter; there is no label above the title. It has no stone, so its copy has the whole column: up to three short paragraphs and at most one line of code. Every fact in it must come from the project's code, docs or commit history, and it stays at the level of the design: no limits, addresses or names of secrets from a private project.

The cover lists `builtWith` under the opening line. The last chapter ends with two links: out to the project, and on to the next one. While a chapter is on screen a small counter at the bottom left says which one it is.

The 404 page has a single plant, the fox and a link home. The build writes it to `404.html`, which Firebase serves for unknown addresses.

## Logo

The mark is the initials MM in sand, with a green flowering saguaro as their shared stem. It lives in `src/components/Mark.tsx` and appears in the header and footer without extra text. `public/favicon.svg`, `favicon.ico` and `apple-touch-icon.png` use the same drawing on `#0e2327`; change them together.
