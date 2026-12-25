import { For } from "solid-js";

const CAPABILITIES = [
  {
    index: "01",
    title: "Web apps & sites",
    body: "Product UIs, marketing sites and e-commerce — built type-safe, accessible and maintainable from the first commit."
  },
  {
    index: "02",
    title: "Creative front-end",
    body: "WebGL scenes, shader work and choreographed motion that serve the story instead of decorating it."
  },
  {
    index: "03",
    title: "Performance & SEO",
    body: "Core Web Vitals in the green, semantic markup, SSR and pre-rendering — fast for people and legible for crawlers."
  }
];

const STACK_GROUPS = [
  { label: "Languages", items: "TypeScript · JavaScript · HTML · CSS · SQL" },
  { label: "Frameworks", items: "SolidStart · Angular · Node.js · Tailwind CSS" },
  { label: "Motion & 3D", items: "GSAP · Three.js · GLSL · Lottie" },
  { label: "Tooling", items: "Vite · Git · CI/CD · Lighthouse" }
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" class="relative py-24 sm:py-36">
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8">
        <h2
          id="about-heading"
          data-reveal="up"
          class="mb-14 font-mono text-xs uppercase tracking-[0.22em] text-signal sm:mb-20"
        >
          (02) — About
        </h2>

        <div class="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <div>
            <p
              data-reveal="up"
              class="font-display text-2xl font-medium leading-snug tracking-tight text-bone sm:text-4xl"
            >
              I'm Miroslav — a web developer from Belgrade who treats the
              browser as a <em class="font-serif italic">creative medium</em>.
              I build interfaces that are
              <span class="text-bone"> fast by default</span>, animated with
              intent, and <em class="font-serif italic">engineered to last</em>.
            </p>
            <p data-reveal="up" class="mt-8 max-w-xl text-base leading-relaxed text-ash sm:text-lg">
              I build tools for developers and for everyday life. My projects
              range from browser utilities and a shared shopping list to a
              secrets manager for applications.
              Currently open to freelance and contract work, worldwide.
            </p>

            <dl class="mt-14 flex flex-col border-b border-line">
              <For each={STACK_GROUPS}>
                {(group) => (
                  <div data-reveal="up" class="grid items-baseline gap-2 border-t border-line py-5 sm:grid-cols-[9rem_1fr]">
                    <dt class="font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
                      {group.label}
                    </dt>
                    <dd class="text-sm leading-relaxed text-bone sm:text-base">{group.items}</dd>
                  </div>
                )}
              </For>
            </dl>
          </div>

          <div>
            <h3 class="sr-only">Capabilities</h3>
            <ul class="flex flex-col">
              <For each={CAPABILITIES}>
                {(cap) => (
                  <li data-reveal="up" class="border-t border-line py-8 first:border-t-0 first:pt-0">
                    <p class="mb-2 font-mono text-xs text-ash">{cap.index}</p>
                    <p class="mb-3 font-display text-xl font-medium uppercase tracking-tight text-bone sm:text-2xl">
                      {cap.title}
                    </p>
                    <p class="text-sm leading-relaxed text-ash sm:text-base">{cap.body}</p>
                  </li>
                )}
              </For>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
