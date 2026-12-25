import { Meta } from "@solidjs/meta";
import { For, onCleanup, onMount } from "solid-js";
import DesertShell, { TITLE } from "~/components/DesertShell";
import Stone, { Dunes, type Bloom } from "~/components/Stone";
import { trackBloom } from "~/lib/bloom";
import { PROJECTS } from "~/lib/projects";
import "./homepage2-1.css";

const STONES: { color: string; seed: number; blooms: Bloom[] }[] = [
  {
    color: "#ff7714",
    seed: 31,
    blooms: [
      { x: 905, y: 150, r: 165 },
      { x: 110, y: 690, r: 215, agave: true },
      { x: 300, y: 735, r: 105 },
    ],
  },
  {
    color: "#f73568",
    seed: 77,
    blooms: [
      { x: 90, y: 190, r: 135 },
      { x: 945, y: 725, r: 215, agave: true },
      { x: 765, y: 765, r: 115 },
    ],
  },
  {
    color: "#a8325a",
    seed: 143,
    blooms: [
      { x: 915, y: 725, r: 185 },
      { x: 65, y: 715, r: 200, agave: true },
      { x: 740, y: 760, r: 125, agave: true },
    ],
  },
];

function Garden(props: { paused: () => boolean }) {
  let work!: HTMLElement;
  onMount(() =>
    onCleanup(trackBloom([...work.querySelectorAll("a")], props.paused)),
  );
  return (
    <>
      <section id="selected" class="cut-stones" ref={work}>
        <h2 data-station="right">
          Selected <em>work</em>
          <span>.</span>
        </h2>
        <For each={PROJECTS}>
          {(p, i) => (
            <a href={p.href} data-station={i() % 2 ? "right" : "left"}>
              <Stone src={p.detail} {...STONES[i()]!} />
              <div class="night">
                <small>
                  {p.index} / {p.category}
                </small>
                <h3 style={{ "--letters": p.title.length }}>{p.title}</h3>
                <p>{p.blurb}</p>
                <strong>{p.action} ↗</strong>
              </div>
            </a>
          )}
        </For>
      </section>
      <section id="bio" class="clearing" data-station="right">
        <div class="night">
          <h2>
            About <em>me</em>
            <span>.</span>
          </h2>
          <p>
            I’m Miroslav, a <em>web developer</em> from Belgrade.
          </p>
          <p>
            I work across the front end, from accessible HTML and TypeScript to
            interactive scenes built with GSAP and Three.js. I’m available for
            freelance and contract work worldwide.
          </p>
        </div>
      </section>
    </>
  );
}

export default function DesertHome() {
  return (
    <>
      <Meta name="robots" content="noindex" />
      <DesertShell
        title={TITLE}
        ground={<Dunes seed={9} />}
        poster="/desert.png"
        alt="Faceted cactus garden with golden spines, pink flowers and blue-green agaves"
        hint="Drag to turn · Tap to bloom"
        scene={async () => (await import("~/lib/desert")).mountDesert}
      >
        {(paused) => <Garden paused={paused} />}
      </DesertShell>
    </>
  );
}
