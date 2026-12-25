import { Meta, Title } from "@solidjs/meta";
import { onCleanup, onMount } from "solid-js";
import About from "~/components/About";
import Contact from "~/components/Contact";
import Hero from "~/components/Hero";
import Nav from "~/components/Nav";
import Specimen from "~/components/Specimen";
import Work from "~/components/Work";

const SITE = "https://miroslavmitrovic.rs";
const TITLE = "Miroslav Mitrović — Web Developer · Belgrade, Serbia";
const DESCRIPTION =
  "Web developer crafting fast, expressive digital experiences with TypeScript, SolidStart, Angular, GSAP and Three.js. Based in Belgrade, working worldwide.";

/** The previous homepage, kept as a backup. */
export default function Homepage1() {
  onMount(() => {
    let cleanup = () => {};
    // Motion is loaded after hydration; content is fully readable without it.
    void import("~/lib/animations").then(({ initAnimations }) => {
      cleanup = initAnimations();
    });
    onCleanup(() => cleanup());
  });

  return (
    <>
      <Title>{TITLE}</Title>
      <Meta name="description" content={DESCRIPTION} />
      <Meta name="robots" content="noindex" />
      <Meta property="og:type" content="website" />
      <Meta property="og:url" content={`${SITE}/homepage1`} />
      <Meta property="og:title" content={TITLE} />
      <Meta property="og:description" content={DESCRIPTION} />
      <Meta property="og:image" content={`${SITE}/og-homepage1.png`} />
      <Meta property="og:locale" content="en_US" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content={TITLE} />
      <Meta name="twitter:description" content={DESCRIPTION} />
      <Meta name="twitter:image" content={`${SITE}/og-homepage1.png`} />

      <div class="grain">
        <Nav />
        <main>
          <Hero />
          <Specimen />
          <Work />
          <About />
        </main>
        <Contact />
      </div>
    </>
  );
}
