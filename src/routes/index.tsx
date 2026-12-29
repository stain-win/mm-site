import { For, onCleanup, onMount } from "solid-js";
import DesertShell, { TITLE } from "~/components/DesertShell";
import Seo from "~/components/Seo";
import Stone, { type Bloom } from "~/components/Stone";
import { trackBloom } from "~/lib/bloom";
import { PROJECTS } from "~/lib/projects";
import { homeGraph } from "~/lib/site";
import "./index.css";

const DESCRIPTION =
  "Web developer crafting fast, expressive digital experiences with TypeScript, SolidStart, Angular, GSAP and Three.js. Based in Belgrade.";

const MARKERS: { color: string; seed: number; blooms: Bloom[] }[] = [
  { color: "#ff7714", seed: 31, blooms: [{ x: 945, y: 725, r: 150 }] },
  {
    color: "#f73568",
    seed: 77,
    blooms: [{ x: 55, y: 730, r: 165, agave: true }],
  },
  { color: "#a8325a", seed: 143, blooms: [{ x: 940, y: 725, r: 150 }] },
  {
    color: "#ff8414",
    seed: 58,
    blooms: [{ x: 55, y: 730, r: 165, agave: true }],
  },
];

/* The first sentence says what the project is, so it leads in the serif. */
const lede = (blurb: string) => blurb.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? blurb;

function Walk(props: { paused: () => boolean }) {
  let work!: HTMLElement;
  onMount(() =>
    onCleanup(trackBloom([...work.querySelectorAll("a")], props.paused)),
  );
  return (
    <>
      <section id="selected" class="walk" ref={work}>
        <h2 class="unseen">Selected work</h2>
        <For each={PROJECTS}>
          {(p, i) => (
            <a href={`/work/${p.slug}`} data-station={i() % 2 ? "right" : "left"}>
              <div class="night">
                <small>
                  {p.index} / {p.category}
                </small>
                <h3 style={{ "--letters": p.title.length }}>{p.title}</h3>
                <p class="lede">{lede(p.blurb)}</p>
                <p>{p.blurb.slice(lede(p.blurb).length).trim()}</p>
                <strong>Read about {p.title} →</strong>
              </div>
              <Stone src={p.wide} {...MARKERS[i()]!} />
            </a>
          )}
        </For>
      </section>
      <section id="bio" class="resting-place" data-station="left">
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
            interactive scenes built with GSAP and Three.js.
          </p>
        </div>
      </section>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path="/"
        image="/og.png"
        imageAlt="Miroslav Mitrović, beside low-poly flowering cacti at night"
        graph={homeGraph(TITLE, DESCRIPTION)}
      />
      <DesertShell
        panorama
        poster="/trail.png"
        alt="A low-poly desert path at night, lined with flowering cacti and agaves"
        hint="Scroll to walk · Tap to bloom"
        scene={async () => (await import("~/lib/trail")).mountTrail}
      >
        {(paused) => <Walk paused={paused} />}
      </DesertShell>
    </>
  );
}
