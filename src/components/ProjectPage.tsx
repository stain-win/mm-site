import { For, Show, createSignal, onCleanup, onMount } from "solid-js";
import DesertShell from "./DesertShell";
import Seo from "./Seo";
import Stone from "./Stone";
import { trackBloom } from "~/lib/bloom";
import { PROJECTS, splitLede, type Project } from "~/lib/projects";
import { AUTHOR, projectGraph } from "~/lib/site";
import "./project-page.css";

const STONES = [
  { color: "#ff7714", seed: 31, blooms: [{ x: 945, y: 725, r: 150 }] },
  {
    color: "#f73568",
    seed: 77,
    blooms: [{ x: 55, y: 730, r: 165, agave: true }],
  },
];

function Chapters(props: { project: Project; paused: () => boolean }) {
  let root!: HTMLDivElement;
  /** The chapter on screen, counted from 1; 0 before the first and after the last. */
  const [place, setPlace] = createSignal(0);
  onMount(() => {
    const sections = [...root.querySelectorAll("section")];
    const find = () => {
      const middle = window.innerHeight / 2;
      const { top, bottom } = root.getBoundingClientRect();
      if (top > middle || bottom < middle) return setPlace(0);
      const away = sections.map((el) => {
        const box = el.getBoundingClientRect();
        return Math.abs((box.top + box.bottom) / 2 - middle);
      });
      setPlace(away.indexOf(Math.min(...away)) + 1);
    };
    find();
    window.addEventListener("scroll", find, { passive: true });
    window.addEventListener("resize", find);
    const stopBloom = trackBloom(sections, props.paused);
    onCleanup(() => {
      stopBloom();
      window.removeEventListener("scroll", find);
      window.removeEventListener("resize", find);
    });
  });
  const next = () =>
    PROJECTS[(PROJECTS.indexOf(props.project) + 1) % PROJECTS.length]!;
  return (
    <div class="chapters" ref={root}>
      <p class="place" classList={{ shown: place() > 0 }} aria-hidden="true">
        <b>{place() || 1}</b> / {props.project.chapters.length}
      </p>
      <For each={props.project.chapters}>
        {(chapter, i) => (
          <section
            data-station={i() % 2 ? "right" : "left"}
            classList={{ commentary: chapter.commentary }}
          >
            <div class="night">
              <h2>{chapter.title}</h2>
              <p class={chapter.commentary ? "opening" : "lede"}>
                {splitLede(chapter.text[0]!)[0]}
              </p>
              <For
                each={[
                  splitLede(chapter.text[0]!)[1],
                  ...chapter.text.slice(1),
                ].filter(Boolean)}
              >
                {(text) => <p>{text}</p>}
              </For>
              <Show when={chapter.stack}>
                <dl>
                  <For each={chapter.stack}>
                    {(part) => (
                      <div>
                        <dt>{part.name}</dt>
                        <dd>{part.why}</dd>
                      </div>
                    )}
                  </For>
                </dl>
              </Show>
              <Show when={chapter.code}>
                <pre>
                  <code>{chapter.code}</code>
                </pre>
              </Show>
              <Show when={i() === props.project.chapters.length - 1}>
                <p class="onward">
                  <a href={props.project.href}>
                    {props.project.action} <span aria-hidden="true">↗</span>
                  </a>
                  <a href={`/work/${next().slug}`}>
                    Next: {next().title} <span aria-hidden="true">→</span>
                  </a>
                </p>
              </Show>
            </div>
            <Show when={chapter.image}>
              {(image) => (
                <Stone
                  src={image().src}
                  alt={image().alt}
                  {...STONES[i() % STONES.length]!}
                />
              )}
            </Show>
          </section>
        )}
      </For>
    </div>
  );
}

export default function ProjectPage(props: { slug: Project["slug"] }) {
  const project = PROJECTS.find((p) => p.slug === props.slug)!;
  const title = `${project.title}: ${project.summary} — ${AUTHOR}`;
  return (
    <>
      <Seo
        title={title}
        description={project.blurb}
        path={`/work/${project.slug}`}
        image={`/work/${project.slug}-og.jpg`}
        imageAlt={`${project.title}, beside low-poly cacti and a fox at night`}
        type="article"
        graph={projectGraph(project, title)}
      />
      <DesertShell
        panorama
        away
        poster={`/work/${project.slug}-scene.png`}
        alt={`The low-poly cacti planted for ${project.title}, at night`}
        hint="Scroll to walk · Tap to bloom"
        scene={async () =>
          (await import("~/lib/trail")).mountProject(project.slug)
        }
        cover={
          <section class="desert-cover project-cover" data-station="right">
            <div class="night">
              <small>
                {project.index} / {project.category}
              </small>
              <h1 style={{ "--letters": project.title.length }}>
                {project.title}
              </h1>
              <p class="lede">{project.intro}</p>
              <ul aria-label="Built with">
                <For each={project.builtWith}>{(name) => <li>{name}</li>}</For>
              </ul>
              <a href={project.href}>
                {project.action} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        }
      >
        {(paused) => <Chapters project={project} paused={paused} />}
      </DesertShell>
    </>
  );
}
