import { For, Show, createSignal, onCleanup, onMount } from "solid-js";

import { PROJECTS, type Project } from "~/lib/projects";

function Engraving(props: { pattern: Project["art"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"
      class="art-bg absolute -inset-[12%] size-[124%] bg-ink-2 text-ash"
      stroke="currentColor" stroke-width="0.85" fill="none">
      {Array.from({ length: 76 }, (_, i) => {
        const t = i / 75;
        switch (props.pattern) {
          case "wave":
            return <path d={`M0 ${80+i*6} C280 ${-220+i*11} 520 ${850-i*12} 800 ${130+i*4}`} />;
          case "fold":
            return <rect x="115" y="36" width="570" height="428" transform={`rotate(${t*86} 400 250) translate(${i*2} ${i})`} />;
          case "orbit":
            return <ellipse cx="400" cy="250" rx="340" ry="129" transform={`rotate(${t*155} 400 250)`} />;
        }
      })}
    </svg>
  );
}

function Spread(props: { project: Project; flip: boolean }) {
  const p = props.project;
  let panel!: HTMLAnchorElement;
  const [ready, setReady] = createSignal(false);
  const [active, setActive] = createSignal(false);
  const [animate, setAnimate] = createSignal(false);

  onMount(() => {
    const touch = window.matchMedia("(hover: none)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () => {
      const focused = panel.matches(":focus-visible");
      const reveal = focused || (touch.matches ? inView : panel.matches(":hover"));
      setActive(reveal);
      setAnimate(reveal && inView && !reduced.matches && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry!.intersectionRatio >= 0.45;
      update();
    }, { threshold: 0.45 });
    observer.observe(panel);
    const events = ["mouseenter", "mouseleave", "focus", "blur"];
    events.forEach(event => panel.addEventListener(event, update));
    document.addEventListener("visibilitychange", update);
    touch.addEventListener("change", update);
    reduced.addEventListener("change", update);
    onCleanup(() => {
      observer.disconnect();
      events.forEach(event => panel.removeEventListener(event, update));
      document.removeEventListener("visibilitychange", update);
      touch.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    });
  });
  return (
    <li class="work-spread relative">
      {/* Oversized hollow numeral anchoring the spread */}
      <span
        aria-hidden="true"
        class="text-hollow pointer-events-none absolute -top-12 z-0 select-none font-display text-[clamp(7rem,15vw,13rem)] font-semibold leading-none sm:-top-20 lg:-top-28"
        classList={{ "right-0": !props.flip, "left-0": props.flip }}
      >
        {p.index}
      </span>

      <div class="relative grid grid-cols-12 items-end gap-y-6">
        <a
          ref={panel}
          data-preview={ready() && active() ? "open" : "closed"}
          data-flip={props.flip ? "true" : "false"}
          href={p.href}
          aria-label={`${p.title} — ${p.action}`}
          class="work-art group relative z-0 bg-ink-2 col-span-12 block overflow-hidden lg:col-span-8 lg:row-start-1"
          classList={{ "lg:col-start-5": props.flip, "lg:col-start-1": !props.flip }}
        >
          <div class="relative aspect-[16/10] overflow-hidden">
            <Engraving pattern={p.art} />
            <span
              aria-hidden="true"
              class="absolute inset-0 grid place-items-center font-display text-[clamp(7rem,18vw,15rem)] font-semibold text-transparent transition-colors duration-500 [-webkit-text-stroke:2px_rgb(236_232_225/0.85)] group-hover:text-bone group-focus-visible:text-bone"
            >
              {p.title.charAt(0).toUpperCase()}
            </span>
            <span class="absolute bottom-4 left-4 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/70">
              {new URL(p.href).hostname}
            </span>
            <div class="project-preview absolute inset-0" aria-hidden="true">
              <img
                src={p.preview}
                alt=""
                loading="lazy"
                onLoad={() => setReady(true)}
                ref={img => onMount(() => {
                  if (img.complete && img.naturalWidth) setReady(true);
                })}
              />
              <Show when={p.animation && animate()}>
                <img src={p.animation} alt="" />
              </Show>
            </div>
          </div>
        </a>

        <div
          class="relative z-10 col-span-12 pb-2 lg:px-5 lg:row-start-1 lg:col-span-4"
          classList={{
            "lg:col-start-9 lg:text-right": !props.flip,
            "lg:col-start-1 sm:text-left": props.flip
          }}
        >
          <h3
            data-reveal="up"
            class="font-display text-[clamp(2rem,4vw,4rem)] font-medium leading-[0.95] tracking-tightest text-bone"
          >
            {p.title === "CodeGenerato.rs" ? <>Code<wbr />Generato.rs</> : p.title}
          </h3>
          <p data-reveal="up" class="mt-5 max-w-md font-serif text-lg italic leading-relaxed text-ash sm:text-xl" classList={{ "lg:ml-auto": !props.flip }}>
            {p.blurb}
          </p>
          <p data-reveal="up" class="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
            {p.category}
          </p>
          <a
            data-reveal="up"
            href={p.href}
            class="group mt-7 inline-flex min-h-11 items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-bone transition-colors hover:text-signal"
          >
            {p.action}
            <span aria-hidden="true" class="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </li>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" class="relative overflow-x-clip py-24 sm:py-36">
      <p
        data-drift="right"
        aria-hidden="true"
        class="text-hollow pointer-events-none select-none whitespace-nowrap font-display text-[clamp(5rem,18vw,16rem)] font-semibold uppercase leading-none"
      >
        Selected — Work — Selected — Work
      </p>

      <div class="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div class="-mt-8 mb-24 flex flex-wrap gap-3 items-baseline justify-between sm:-mt-14 sm:mb-36">
          <h2
            id="work-heading"
            data-reveal="up"
            class="font-mono text-xs uppercase tracking-[0.22em] text-signal"
          >
            (01) — Selected work
          </h2>
          <p data-reveal="up" class="font-mono text-xs uppercase tracking-[0.22em] text-ash">
            {PROJECTS.length} projects
          </p>
        </div>

        <ul class="flex flex-col gap-32 sm:gap-48">
          <For each={PROJECTS}>
            {(project, i) => <Spread project={project} flip={i() % 2 === 1} />}
          </For>
        </ul>
      </div>
    </section>
  );
}
