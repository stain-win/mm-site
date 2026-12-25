import { MathUtils } from "three";

/**
 * Maps scroll to a position along the page's `data-station` elements: 0 is the
 * first, 1.5 is halfway between the second and third. It rests while an element
 * is near the middle of the screen. Paused pages jump between whole stations,
 * so the scene still makes room for the copy without any movement.
 */
export function stationTracker(page: HTMLElement) {
  const stops = [...page.querySelectorAll<HTMLElement>("[data-station]")];
  return {
    names: stops.map((el) => el.dataset.station!),
    read(paused: boolean) {
      const h = window.innerHeight;
      const left = document.documentElement.scrollHeight - h - window.scrollY;
      // Distance still to scroll until each stop is centred.
      const away = stops.map((el) => {
        const r = el.getBoundingClientRect();
        return Math.min(r.top + r.height / 2 - h / 2, left);
      });
      let i = 0;
      while (i < away.length - 1 && away[i + 1]! <= 0) i++;
      if (i >= away.length - 1 || away[i]! >= 0) return i;
      const f = -away[i]! / (away[i + 1]! - away[i]!);
      return i + (paused ? Math.round(f) : MathUtils.smoothstep(f, 0.2, 0.8));
    },
  };
}
