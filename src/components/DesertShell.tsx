import { Title } from "@solidjs/meta";
import {
  For,
  Show,
  createSignal,
  onCleanup,
  onMount,
  type JSX,
} from "solid-js";
import CactusViewer from "./CactusViewer";
import Mark from "./Mark";
import type { mountDesert } from "~/lib/desert";
import { nightSound } from "~/lib/night-sound";
import "./desert-shell.css";

export const TITLE = "Miroslav Mitrović — Web Developer in Belgrade";

const Hello = () => (
  <section class="desert-cover" data-station="right">
    <div>
      <h1>
        Miroslav
        <br />
        Mitrović<span>.</span>
      </h1>
      <p>
        I’m a <em>web developer</em> in Belgrade, Serbia. <br />I build
        sites and apps with a focus on <em>type, motion and 3D.</em>
      </p>
      <a href="#selected">
        Selected work <span aria-hidden="true">↓</span>
      </a>
    </div>
  </section>
);

/** Hero, navigation, contact and the fixed 3D scene behind them. */
export default function DesertShell(props: {
  poster: string;
  alt: string;
  hint: string;
  scene: () => Promise<typeof mountDesert>;
  /** The poster fills the screen instead of standing on the right. */
  panorama?: boolean;
  /** Sits between the page and the footer. */
  ground?: JSX.Element;
  /** Page title, for pages without their own Seo tags. */
  title?: string;
  /** Any page but the homepage, so its links lead back there. */
  away?: boolean;
  /** Replaces the homepage's opening screen. */
  cover?: JSX.Element;
  /** Leaves out the contact section. */
  bare?: boolean;
  children?: (paused: () => boolean) => JSX.Element;
}) {
  const home = () => (props.away ? "/" : "");
  // A full page load, so the homepage has its final height before it scrolls
  // to a section. The router scrolls too early and lands in the wrong place.
  const leave = () => (props.away ? "external" : undefined);
  const [message, setMessage] = createSignal("");
  const [wish, setWish] = createSignal(false);
  const [stopSound, setStopSound] = createSignal<() => void>();
  let fade: ReturnType<typeof setTimeout> | undefined;
  const say = (text: string, shootingStar = false) => {
    clearTimeout(fade);
    setMessage(text);
    setWish(shootingStar);
    fade = setTimeout(
      () => {
        setMessage("");
        setWish(false);
      },
      shootingStar ? 7000 : 3200,
    );
  };
  const toggleSound = () => {
    const stop = stopSound();
    stop?.();
    setStopSound(() => (stop ? undefined : nightSound()));
  };
  onCleanup(() => {
    clearTimeout(fade);
    stopSound()?.();
  });
  const [paused, setPaused] = createSignal(true);
  let layer!: HTMLDivElement;
  onMount(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(media.matches);
    sync();
    const updateHint = () => {
      layer.classList.toggle("reading", window.scrollY > innerHeight * 0.15);
    };
    updateHint();
    window.addEventListener("scroll", updateHint, { passive: true });
    window.addEventListener("resize", updateHint);
    onCleanup(() => {
      window.removeEventListener("scroll", updateHint);
      window.removeEventListener("resize", updateHint);
    });
    media.addEventListener("change", sync);
    onCleanup(() => media.removeEventListener("change", sync));
  });
  return (
    <div id="oasis" classList={{ paused: paused() }}>
      <div
        class="diorama"
        classList={{ panorama: props.panorama }}
        ref={layer}
      >
        <CactusViewer
          class="desert-view"
          hint={paused() ? "Drag to look · Tap to bloom" : props.hint}
          poster={props.poster}
          alt={props.alt}
          load={async () => {
            const mount = await props.scene();
            return (canvas) => mount(canvas, layer, paused, say);
          }}
        />
        <div class="sparkles" aria-hidden="true">
          <For
            each={[
              [57, 14],
              [93, 26],
              [85, 43],
              [70, 55],
              [54, 68],
              [96, 77],
              [79, 10],
              [65, 87],
            ]}
          >
            {([x, y], i) => (
              <i
                style={{
                  left: x + "%",
                  top: y + "%",
                  width: 7 + ((i() * 7) % 12) + "px",
                  "animation-delay": -i() * 1.73 + "s",
                  "animation-duration": 3.4 + (i() % 4) * 0.65 + "s",
                }}
              />
            )}
          </For>
        </div>
        <Show when={wish()}>
          <i class="shooting-star" aria-hidden="true" />
        </Show>
      </div>
      <p class="whisper" role="status" classList={{ heard: !!message() }}>
        {message()}
      </p>
      <Show when={props.title}>
        <Title>{props.title}</Title>
      </Show>
      <header>
        <a
          href={home() || "#oasis"}
          aria-label="Miroslav Mitrović home"
        >
          <Mark />
        </a>
        <nav aria-label="Primary">
          <a href={`${home()}#selected`} rel={leave()}>Work</a>
          <a href={`${home()}#bio`} rel={leave()}>About</a>
          <a
            href={props.bare ? "/#contact-me" : "#contact-me"}
            rel={props.bare ? "external" : undefined}
          >
            Contact<span class="arrow"> ↗</span>
          </a>
          <button
            class="motion-switch"
            aria-pressed={!!stopSound()}
            aria-label="Desert sound"
            title={stopSound() ? "Turn sound off" : "Turn sound on"}
            onClick={toggleSound}
          >
            <svg
              viewBox="0 0 20 20"
              width="18"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
            >
              <path fill="currentColor" d="M3 8H6L10 4.5V15.5L6 12H3Z" />
              <path
                d={
                  stopSound()
                    ? "M13 7.5Q14.8 10 13 12.5M15.4 5.5Q18.4 10 15.4 14.5"
                    : "M13.4 7.8L17.8 12.2M17.8 7.8L13.4 12.2"
                }
              />
            </svg>
          </button>
          <button
            class="motion-switch"
            aria-label={
              paused() ? "Play background motion" : "Pause background motion"
            }
            title={
              paused() ? "Play background motion" : "Pause background motion"
            }
            onClick={() => setPaused(!paused())}
          >
            <svg
              viewBox="0 0 20 20"
              width="16"
              aria-hidden="true"
              fill="currentColor"
            >
              <path
                d={
                  paused() ? "M5 2L18 10L5 18Z" : "M4 3H8V17H4ZM12 3H16V17H12Z"
                }
              />
            </svg>
          </button>
        </nav>
      </header>
      <main>
        {props.cover ?? <Hello />}
        {props.children?.(paused)}
      </main>
      {props.ground}
      <Show when={!props.bare}>
      <footer id="contact-me" data-station="right">
        <Mark />
        <h2>
          Get in <em>touch</em>
          <span>.</span>
        </h2>
        <a href="mailto:hello@miroslavmitrovic.rs">
          hello@miroslavmitrovic.rs ↗
        </a>
        <div>
          <a href="https://github.com/stain-win">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/miroslav-mitrovi%C4%87-573a0529/">LinkedIn ↗</a>
          <a href="#oasis">Back to top ↑</a>
        </div>
      </footer>
      </Show>
    </div>
  );
}
