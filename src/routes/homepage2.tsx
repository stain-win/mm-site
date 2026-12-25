import { Meta, Title } from "@solidjs/meta";
import CactusViewer from "~/components/CactusViewer";
import { For } from "solid-js";
import { PROJECTS } from "~/lib/projects";
import "./homepage2.css";

function Blossom() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="-20 -20 40 40"
      aria-hidden="true"
      fill="currentColor"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse cy="-11" rx="3.35" ry="9" transform={`rotate(${30 * i})`} />
      ))}
    </svg>
  );
}

export default function BotanicalHome() {
  return (
    <>
      <Title>Miroslav Mitrović — Creative web developer</Title>
      <Meta name="robots" content="noindex" />
      <div class="botanical" id="garden">
        <header>
          <a href="#garden" aria-label="Miroslav Mitrović home">
            <Blossom />
            MM
          </a>
          <nav aria-label="Primary">
            <a href="#projects">Work</a>
            <a href="#profile">About</a>
            <a href="#hello">Contact ↗</a>
          </nav>
        </header>
        <main>
          <section class="bloom">
            <div class="intro">
              <h1>
                Miroslav
                <br />
                <em>Mitrović</em>
                <span>.</span>
              </h1>
              <p>
                I’m a web developer in Belgrade, Serbia. I build sites and apps with a focus on typography and motion.
              </p>
              <a href="#projects">
                Selected work <span>↓</span>
              </a>
            </div>
            <CactusViewer
              class="pear"
              poster="/pear.png"
              alt="Prickly pear with three vermilion flowers"
              load={async () => (await import("~/lib/cactus")).mountCactus}
            />
          </section>
          <section id="projects">
            <div class="chapter">
              <h2>
                Selected <em>work</em>
              </h2>
              <Blossom />
            </div>
            <For each={PROJECTS}>
              {(p) => (
                <a class="plant-project" href={p.href}>
                  <div>
                    <img loading="lazy" src={p.preview} alt="" />
                  </div>
                  <div>
                    <p class="folio">
                      {p.index} / {p.category}
                    </p>
                    <h3>{p.title}</h3>
                    <p>{p.blurb}</p>
                    <span>{p.action} ↗</span>
                  </div>
                </a>
              )}
            </For>
          </section>
          <section id="profile">
            <h2>
              About <em>me</em>
            </h2>
            <p>
              I'm Miroslav, a web developer based in Belgrade. I work across the
              front end, from TypeScript and accessible HTML to animation and 3D
              with GSAP and Three.js. I’m available for freelance and contract
              work worldwide.
            </p>
          </section>
        </main>
        <footer id="hello">
          <Blossom />
          <h2>
            Get in <em>touch</em>
          </h2>
          <a href="mailto:hello@miroslavmitrovic.rs">
            hello@miroslavmitrovic.rs ↗
          </a>
          <div>
            <a href="https://github.com/stain-win">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/miroslav-mitrovi%C4%87-573a0529/">
              LinkedIn ↗
            </a>
            <a href="#garden">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </>
  );
}
