/**
 * Kinetic display type. The hero name is set in the Bricolage Grotesque
 * VARIABLE font (wght 200-800); this drives the weight axis per letter so the
 * type behaves like a material: letters thicken as the cursor passes over them,
 * and the whole word gains weight with scroll velocity, then settles back.
 *
 * Only font-variation-settings is touched here, so it never fights the GSAP
 * intro (which animates transform) running on the same .hero-ch spans.
 */

const BASE = 520;
const MIN = 360;
const MAX = 760;
const RADIUS = 300; // px reach of the cursor's weight "lens"

export function createKineticType(root: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chars = Array.from(root.querySelectorAll<HTMLElement>(".hero-ch"));
  if (!chars.length) return () => {};

  // Reduced motion: a single intentional resting weight, no interaction.
  if (reduced) {
    chars.forEach((c) => (c.style.fontVariationSettings = `'wght' ${BASE}`));
    return () => {};
  }

  const state = chars.map(() => ({ w: BASE, t: BASE }));
  chars.forEach((c) => (c.style.fontVariationSettings = `'wght' ${BASE}`));

  let pointer: { x: number; y: number } | null = null;
  let scrollBoost = 0;
  let raf = 0;
  let running = true;
  let lastY = window.scrollY;
  let lastT = performance.now();

  const ensure = () => {
    if (!raf && running) raf = requestAnimationFrame(tick);
  };

  const onMove = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    ensure();
  };

  const onScroll = () => {
    const now = performance.now();
    const dy = Math.abs(window.scrollY - lastY);
    const dt = Math.max(16, now - lastT);
    scrollBoost = Math.min(170, (dy / dt) * 95);
    lastY = window.scrollY;
    lastT = now;
    ensure();
  };

  function tick() {
    raf = 0;
    let active = false;

    for (let i = 0; i < chars.length; i++) {
      const r = chars[i]!.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      let target = BASE;
      if (pointer) {
        const d = Math.hypot(cx - pointer.x, cy - pointer.y);
        const prox = Math.max(0, 1 - d / RADIUS);
        target += Math.pow(prox, 1.6) * (MAX - BASE);
      }
      target += scrollBoost;
      target = Math.max(MIN, Math.min(MAX, target));

      const s = state[i]!;
      s.t = target;
      s.w += (s.t - s.w) * 0.18;
      if (Math.abs(s.t - s.w) > 0.4) active = true;
    }

    // Read every glyph position before changing any widths.
    for (let i = 0; i < chars.length; i++) {
      const s = state[i]!;
      chars[i]!.style.fontVariationSettings = `'wght' ${s.w.toFixed(0)}`;
    }

    scrollBoost *= 0.9;
    if (scrollBoost > 1) active = true;
    else scrollBoost = 0;

    if (active && running) raf = requestAnimationFrame(tick);
  }

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
  };
}
