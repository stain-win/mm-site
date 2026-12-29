import { For, Show, onCleanup, onMount } from "solid-js";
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
  onMount(() =>
    onCleanup(
      trackBloom([...root.querySelectorAll("section")], props.paused),
    ),
  );
  const next = () =>
    PROJECTS[(PROJECTS.indexOf(props.project) + 1) % PROJECTS.length]!;
  return (
    <div class="chapters" ref={root}>
      <For each={props.project.chapters}>
        {(chapter, i) => (
          <section data-station={i() % 2 ? "right" : "left"}>
            <div class="night">
              <h2>{chapter.title}</h2>
              <p class="lede">{splitLede(chapter.text[0]!)[0]}</p>
              <For
                each={[
                  splitLede(chapter.text[0]!)[1],
                  ...chapter.text.slice(1),
                ].filter(Boolean)}
              >
                {(text) => <p>{text}</p>}
              </For>
              <Show when={chapter.code}>
                <pre>
                  <code>{chapter.code}</code>
                </pre>
              </Show>
              <Show when={i() === props.project.chapters.length - 1}>
                <ul aria-label="Built with">
                  <For each={props.project.builtWith}>
                    {(name) => <li>{name}</li>}
                  </For>
                </ul>
                <a class="next" href={`/work/${next().slug}`}>
                  Next project: {next().title} →
                </a>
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
