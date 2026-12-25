import { onCleanup, onMount } from "solid-js";

function Line(props: { text: string }) {
  return (
    <span class="hero-line text-[clamp(3.2rem,12.5vw,11.5rem)]">
      {props.text.split("").map((ch) => (
        <span
          class="hero-ch"
          classList={{
            "text-signal": ch === "."
          }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  let fieldRef: HTMLDivElement | undefined;
  let nameRef: HTMLHeadingElement | undefined;

  onMount(() => {
    let disposed = false;
    let disposeField = () => {};
    let disposeKinetic = () => {};

    void import("~/lib/glyph-field").then(({ createGlyphField }) => {
      if (disposed || !fieldRef) return;
      disposeField = createGlyphField(fieldRef);
    });

    void import("~/lib/kinetic-type").then(({ createKineticType }) => {
      if (disposed || !nameRef) return;
      disposeKinetic = createKineticType(nameRef);
    });

    onCleanup(() => {
      disposed = true;
      disposeField();
      disposeKinetic();
    });
  });

  return (
    <section id="top" class="relative flex min-h-svh flex-col justify-end overflow-clip">
      <div id="hero-field" class="absolute inset-0 opacity-60" aria-hidden="true">
        <div ref={fieldRef} class="glyph-field absolute inset-0" />
        <div class="hero-scrim absolute inset-0" />
        <div class="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div class="poster relative mx-auto flex w-full max-w-[1600px] grow flex-col px-5 sm:px-8">
        <div class="composition relative my-auto">
          <p data-reveal="hero" class="annotation absolute right-1 text-right font-serif italic">
            Web developer<br />&amp; creative engineer
            <svg aria-hidden="true" viewBox="0 0 108 54" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
              <path d="M103 5 Q69 49 6 36 M21 25 L5 36 L22 48" />
            </svg>
          </p>
          <h1 ref={nameRef} aria-label="Miroslav Mitrović" class="relative font-display uppercase tracking-tightest">
            <Line text="Miroslav" />
            <Line text="Mitrović." />
          </h1>
          <svg data-reveal="hero" aria-hidden="true" class="press-mark absolute" viewBox="-110 -110 220 220" fill="none" stroke="currentColor" stroke-width="1.1">
            {Array.from({ length: 17 }, (_, i) => (
              <path transform={`rotate(${i * 1.25 - 22}) scale(${1 - i * 0.026})`}
                d="M-14 -100 H14 V-34 L61 -81 L81 -61 L34 -14 H100 V14 H34 L81 61 L61 81 L14 34 V100 H-14 V34 L-61 81 L-81 61 L-34 14 H-100 V-14 H-34 L-81 -61 L-61 -81 L-14 -34 Z" />
            ))}
          </svg>
        </div>
        <div class="poster-foot flex flex-col justify-between gap-7 border-t border-line pt-6 lg:flex-row lg:items-end">
          <div data-reveal="hero">
            <p class="meta mb-3 text-ash">Available for projects · 2026</p>
            <p class="max-w-[39ch] text-pretty text-base leading-relaxed sm:text-lg">
              I build fast websites and web apps with a focus on typography and motion.
            </p>
          </div>
          <div data-reveal="hero" class="flex shrink-0 justify-between gap-4 sm:gap-12">
            <a href="#work">Selected work <span aria-hidden="true">↓</span></a>
            <a href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
