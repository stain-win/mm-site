import { createSignal, onCleanup, onMount } from "solid-js";

const MIN = 200;
const MAX = 800;
const REST = 340;

/**
 * Interactive type specimen. The visitor drags the weight axis of the live
 * Bricolage Grotesque variable font — turning the site's thesis ("type as a
 * material") into something you operate, not just read. On first scroll into
 * view the weight sweeps up from thin to its resting value; after that it's
 * yours. Fully keyboard-operable via the range input.
 */
export default function Specimen() {
  const [weight, setWeight] = createSignal(MIN);
  let bandRef: HTMLElement | undefined;

  let stopSweep = () => {};

  onMount(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setWeight(REST);
      return;
    }

    let raf = 0;
    let started = false;

    const sweepTo = (target: number, duration: number) => {
      const start = performance.now();
      const from = weight();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setWeight(Math.round(from + (target - from) * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            sweepTo(REST, 1100);
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 }
    );
    if (bandRef) io.observe(bandRef);

    stopSweep = () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
    onCleanup(stopSweep);
  });

  return (
    <section
      ref={bandRef}
      aria-label="Interactive type specimen"
      class="relative overflow-x-clip border-y border-line"
    >
      <div class="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 sm:py-16">
        <div class="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ash sm:flex-row sm:items-end sm:justify-between">
          <span class="text-bone">✶ Type specimen</span>
          <span aria-live="off">
            Bricolage Grotesque · Variable · wght{" "}
            <span class="text-bone tabular-nums">{weight()}</span>
          </span>
        </div>

        <div class="mt-7">
          <span
            class="block font-display leading-[0.86] tracking-tightest text-bone text-[clamp(3.2rem,14vw,12rem)]"
            style={{ "font-variation-settings": `'wght' ${weight()}` }}
          >
            Aa Ćć &amp;
          </span>
        </div>

        <div class="mt-9 flex items-center gap-4 sm:gap-6">
          <span class="font-mono text-[11px] tabular-nums text-ash">{MIN}</span>
          <input
            type="range"
            class="specimen-range flex-1"
            min={MIN}
            max={MAX}
            step={1}
            value={weight()}
            aria-label="Adjust display font weight"
            onFocus={() => stopSweep()}
            onInput={(e) => {
              stopSweep();
              setWeight(e.currentTarget.valueAsNumber);
            }}
          />
          <span class="font-mono text-[11px] tabular-nums text-ash">{MAX}</span>
        </div>

        <p class="mt-5 max-w-md font-serif text-base italic leading-relaxed text-ash">
          Drag the slider or use the arrow keys to change the weight.
        </p>
      </div>
    </section>
  );
}
