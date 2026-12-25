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

## Interaction

The walk rests near each stop and moves between them. Dragging looks around. Tapping a cactus toggles its flower. While paused, or with reduced motion enabled, the camera cuts from stop to stop. `public/trail.png` stands in for the scene until it loads.

## Logo

The mark is the initials MM in sand, with a green flowering saguaro as their shared stem. It lives in `src/components/Mark.tsx` and appears in the header and footer without extra text. `public/favicon.svg`, `favicon.ico` and `apple-touch-icon.png` use the same drawing on `#0e2327`; change them together.
