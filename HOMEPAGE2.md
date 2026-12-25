---
name: Miroslav Mitrović — Botanical portfolio
description: Alternate homepage at /homepage2
colors:
  soil: "#22251b"
  poppy: "#e4441e"
  paper: "#f7f3e7"
---

## Overview

The alternate homepage pairs Miroslav’s name with a flowering prickly pear on lightly textured, warm paper. Keep this treatment local to `/homepage2`. [DESIGN.md](DESIGN.md) covers the primary homepage.

## Colors

Use dark soil for text and the filled work link. Poppy connects the blossom marks and the period after the surname to the cactus flowers.

## Typography

Pair Bricolage Grotesque with Gambetta italic for the surname and emphasis in section headings. Use Switzer for prose and uppercase monospace for project metadata and rotation instructions.

## Layout

Anchor the cactus at the lower right of the introduction. Thin rules separate the two-column project rows. At 850px and below, center the cactus beneath the introduction and stack each preview above its description.

## Components

**Prickly pear.** [The Three.js scene](src/lib/cactus.ts) renders on demand. Drag horizontally to turn the plant. Keyboard users can Tab to either arrow button and press Enter or Space to rotate by 22.5°. Preserve vertical touch scrolling and pinch zoom.

**Static fallback.** [The route](src/routes/homepage2.tsx) shows `public/pear.png` while the scene loads, on failure and during WebGL context loss. [The stylesheet](src/routes/homepage2.css) aligns the image and canvas in the same square and hides controls until the scene is ready. When the model, lighting or camera changes, refresh the PNG from the initial view and check its alt text. Compare both states on desktop and mobile for shifts in scale or position.
