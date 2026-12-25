---
name: Miroslav Mitrović — Desert garden
description: Alternate portfolio at /homepage2-1
colors:
  sand: "#fff4de"
  sun: "#ffbd58"
  background: "#0e2327"
---

## Overview

The [moodboard](cactus_moodboard/) inspires a low-poly desert garden. Golden spines, pink flowers and blue-green agaves stand out against a teal glow. Gold sparkles loop at staggered intervals across the sky. Nothing sits in a rectangle: work and copy belong to the garden instead of covering it. [HOMEPAGE.md](HOMEPAGE.md) takes the same look in another direction.

## Typography

Set both lines of the name in Bricolage Grotesque. Use sand for headings, sun for punctuation, captions and links, Switzer for prose with gold Gambetta italic in the introductions and uppercase monospace for captions. Project names fill their column, so short names grow very large. Their weight thickens as the project scrolls in.

## Layout

The garden fills a fixed viewport behind every section, at full brightness.

- **Selected work:** each project's strongest detail is set into an irregular cut [stone](src/components/Stone.tsx), with spines and flowers growing over the rim. Stones alternate sides. Copy sits directly on open sky, with no panel.
- **About:** one large opening statement and a short paragraph on open sky.
- **Contact:** low-poly dunes scroll in and hold as the ground.
- **Legibility:** the garden slides to the side opposite the copy. A feathered patch of night sky (`.night`) behind the text covers any overlap. It must never show an edge.
- **Phones:** copy goes on the sky, with the stone among the cacti below it.

[Stones, flowers and dunes](src/lib/facets.ts) are SVG facets built with the same petal construction, palette and light direction as the 3D garden. Change them together.

## Interaction

[Three.js](src/lib/desert.ts) renders a single garden. Scrolling moves the camera in a gentle arc and slides the garden between the sides named by each section's `data-station`. Flowers on the stones open as they scroll in. Drag the background or use the arrow buttons to turn the garden. As it turns, cacti grow or shorten and their petals open in layers. Tap a cactus to keep its flower open, and again to let it close.

The motion switch pauses growth, blooming, gliding and sparkles. Visitors with reduced motion enabled start paused. While paused, the garden cuts between sides without gliding and the stones' flowers rest open.

[The viewer](src/components/CactusViewer.tsx) shows `public/desert.png` while loading, after failure or during WebGL context loss.

## Logo

The mark is the initials MM in sand, with a green flowering saguaro as their shared stem. It lives in `src/components/Mark.tsx` and appears in the header and footer without extra text. `public/favicon.svg`, `favicon.ico` and `apple-touch-icon.png` use the same drawing on `#0e2327`; change them together.
