/** Opens each element's flowers (`--bloom`, 0–1) as it scrolls into view. */
export function trackBloom(els: HTMLElement[], paused: () => boolean) {
  const update = () => {
    if (paused()) return;
    const h = window.innerHeight;
    for (const el of els) {
      const { top } = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (h * 0.92 - top) / (h * 0.62)));
      el.style.setProperty("--bloom", (p * p * (3 - 2 * p)).toFixed(3));
    }
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  };
}
