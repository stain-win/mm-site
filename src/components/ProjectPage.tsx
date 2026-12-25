import { Link, Meta } from "@solidjs/meta";
import { For, Show, onCleanup, onMount } from "solid-js";
import DesertShell from "./DesertShell";
import Stone from "./Stone";
import { trackBloom } from "~/lib/bloom";
import { PROJECTS, type Project } from "~/lib/projects";
import "./project-page.css";

const SITE = "https://miroslavmitrovic.rs";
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
              <For each={chapter.text}>{(text) => <p>{text}</p>}</For>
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
  const title = `${project.title} — Miroslav Mitrović`;
  const url = `${SITE}/work/${project.slug}`;
  const image = `${SITE}/work/${project.slug}-og.jpg`;
  return (
    <>
      <Meta name="description" content={project.blurb} />
      <Link rel="canonical" href={url} />
      <Meta property="og:type" content="article" />
      <Meta property="og:url" content={url} />
      <Meta property="og:title" content={title} />
      <Meta property="og:description" content={project.blurb} />
      <Meta property="og:image" content={image} />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content={title} />
      <Meta name="twitter:description" content={project.blurb} />
      <Meta name="twitter:image" content={image} />
      <DesertShell
        panorama
        away
        title={title}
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
              <p>{project.intro}</p>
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
