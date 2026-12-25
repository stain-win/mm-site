import { Link, Meta } from "@solidjs/meta";
import { For, onCleanup, onMount } from "solid-js";
import DesertShell, { TITLE } from "~/components/DesertShell";
import Stone, { type Bloom } from "~/components/Stone";
import { trackBloom } from "~/lib/bloom";
import { PROJECTS } from "~/lib/projects";
import "./index.css";

const SITE = "https://miroslavmitrovic.rs";
const DESCRIPTION =
  "Web developer crafting fast, expressive digital experiences with TypeScript, SolidStart, Angular, GSAP and Three.js. Based in Belgrade, working worldwide.";

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Miroslav Mitrović",
      url: SITE,
      email: "mailto:hello@miroslavmitrovic.rs",
      jobTitle: "Web Developer",
      address: { "@type": "PostalAddress", addressLocality: "Belgrade", addressCountry: "RS" },
      knowsAbout: ["TypeScript", "SolidJS", "Angular", "GSAP", "Three.js", "WebGL", "SEO"],
      sameAs: [
        "https://github.com/stain-win",
        "https://www.linkedin.com/in/miroslav-mitrovi%C4%87-573a0529/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Miroslav Mitrović — Portfolio",
      publisher: { "@id": `${SITE}/#person` },
      inLanguage: "en"
    }
  ]
});

const MARKERS: { color: string; seed: number; blooms: Bloom[] }[] = [
  { color: "#ff7714", seed: 31, blooms: [{ x: 945, y: 725, r: 150 }] },
  {
    color: "#f73568",
    seed: 77,
    blooms: [{ x: 55, y: 730, r: 165, agave: true }],
  },
  { color: "#a8325a", seed: 143, blooms: [{ x: 940, y: 725, r: 150 }] },
];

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
            <a href={p.href} data-station={i() % 2 ? "right" : "left"}>
              <div class="night">
                <small>
                  {p.index} / {p.category}
                </small>
                <h3 style={{ "--letters": p.title.length }}>{p.title}</h3>
                <p>{p.blurb}</p>
                <strong>{p.action} ↗</strong>
              </div>
              <Stone src={p.wide} {...MARKERS[i()]!} />
            </a>
          )}
        </For>
      </section>
      <section id="bio" class="resting-place" data-station="right">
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

export default function Home() {
  return (
    <>
      <Meta name="description" content={DESCRIPTION} />
      <Link rel="canonical" href={`${SITE}/`} />
      <Meta property="og:type" content="website" />
      <Meta property="og:url" content={`${SITE}/`} />
      <Meta property="og:title" content={TITLE} />
      <Meta property="og:description" content={DESCRIPTION} />
      <Meta property="og:image" content={`${SITE}/og.png`} />
      <Meta property="og:locale" content="en_US" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content={TITLE} />
      <Meta name="twitter:description" content={DESCRIPTION} />
      <Meta name="twitter:image" content={`${SITE}/og.png`} />
      <script type="application/ld+json" innerHTML={JSON_LD} />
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
