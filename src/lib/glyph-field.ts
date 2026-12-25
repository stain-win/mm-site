/**
 * Typographic glyph field with depth. Glyphs are distributed across three
 * layers — far, mid, near — each with its own blur, scale and parallax
 * coefficient, so the field reads as atmosphere behind the hero copy
 * instead of competing with it. A cursor "lens" fills nearby mid/near
 * glyphs with signal red; ambient flickers swap characters like a live
 * type tester.
 */

const GLYPHS = "MIROSLAVĆŽĐŠ{}</>*&#@§¶→✺".split("");

const LENS_RADIUS = 230;

interface Layer {
  blur: number;
  scale: number;
  strokeAlpha: number;
  parallax: number;
  weight: number;
}

const LAYERS: Layer[] = [
  { blur: 2.6, scale: 0.62, strokeAlpha: 0.1, parallax: 8, weight: 0.45 },
  { blur: 1.2, scale: 1, strokeAlpha: 0.13, parallax: 20, weight: 0.35 },
  { blur: 0, scale: 1.65, strokeAlpha: 0.17, parallax: 38, weight: 0.2 }
];

interface Glyph {
  el: HTMLSpanElement;
  x: number;
  y: number;
  layer: number;
  lit: number;
}

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!;
}

function pickLayer(): number {
  let r = Math.random();
  for (let i = 0; i < LAYERS.length; i++) {
    r -= LAYERS[i]!.weight;
    if (r <= 0) return i;
  }
  return 0;
}

export function createGlyphField(container: HTMLElement): () => void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let glyphs: Glyph[] = [];
  let layerEls: HTMLDivElement[] = [];
  let raf = 0;
  let pointer: { x: number; y: number } | null = null;
  let pointerDirty = false;

  const build = () => {
    container.textContent = "";
    glyphs = [];
    layerEls = [];
    const { width, height } = container.getBoundingClientRect();
    const isNarrow = width < 768;
    const cell = isNarrow ? 68 : 92;
    const baseSize = isNarrow ? 20 : 26;
    const cols = Math.ceil(width / cell);
    const rows = Math.ceil(height / cell);

    for (const layer of LAYERS) {
      const div = document.createElement("div");
      div.className = "glyph-layer";
      // Slightly reduce blur cost on small screens
      const blur = isNarrow ? layer.blur * 0.7 : layer.blur;
      if (blur > 0) div.style.filter = `blur(${blur}px)`;
      container.appendChild(div);
      layerEls.push(div);
    }

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const layerIdx = pickLayer();
        const layer = LAYERS[layerIdx]!;
        const el = document.createElement("span");
        // Half-cell stagger on odd rows reads as type-case texture, not a table
        const x = c * cell + (r % 2 ? cell / 2 : 0);
        const y = r * cell + cell / 2;
        el.textContent = randomGlyph();
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.fontSize = `${Math.round(baseSize * layer.scale)}px`;
        el.style.webkitTextStroke = `1px rgba(236, 232, 225, ${layer.strokeAlpha})`;
        layerEls[layerIdx]!.appendChild(el);
        glyphs.push({ el, x, y, layer: layerIdx, lit: 0 });
      }
    }
  };

  const applyPointer = () => {
    raf = 0;
    if (!pointer || !pointerDirty) return;
    pointerDirty = false;
    const rect = container.getBoundingClientRect();
    const px = pointer.x - rect.left;
    const py = pointer.y - rect.top;

    // Layer parallax: three cheap GPU transforms, deeper layers move less.
    const nx = pointer.x / window.innerWidth - 0.5;
    const ny = pointer.y / window.innerHeight - 0.5;
    layerEls.forEach((el, i) => {
      const p = LAYERS[i]!.parallax;
      el.style.transform = `translate3d(${(-nx * p).toFixed(1)}px, ${(-ny * p).toFixed(1)}px, 0)`;
    });

    // The lens only reaches mid/near layers; the far layer stays atmosphere.
    for (const g of glyphs) {
      if (g.layer === 0) continue;
      const d = Math.hypot(g.x - px, g.y - py);
      const t = Math.max(0, 1 - d / LENS_RADIUS);
      if (t === 0 && g.lit === 0) continue;
      g.lit = t;
      g.el.style.color = t > 0 ? `rgba(255, 59, 46, ${(0.12 + 0.88 * t).toFixed(3)})` : "";
      g.el.style.scale = t > 0 ? `${1 + t * 0.22}` : "";
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    pointerDirty = true;
    if (!raf) raf = requestAnimationFrame(applyPointer);
  };

  // Ambient flicker: light a random glyph bone-white and swap its character.
  const flicker = () => {
    const g = glyphs[Math.floor(Math.random() * glyphs.length)];
    if (g && g.lit === 0) {
      g.el.style.color = "rgba(236, 232, 225, 0.45)";
      window.setTimeout(() => {
        g.el.textContent = randomGlyph();
        if (g.lit === 0) g.el.style.color = "";
      }, 450);
    }
  };

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(build, 200);
  };

  build();

  let flickerTimer = 0;
  if (!reducedMotion) {
    flickerTimer = window.setInterval(flicker, 280);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }
  window.addEventListener("resize", onResize);

  return () => {
    cancelAnimationFrame(raf);
    window.clearInterval(flickerTimer);
    window.clearTimeout(resizeTimer);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("resize", onResize);
    container.textContent = "";
  };
}
