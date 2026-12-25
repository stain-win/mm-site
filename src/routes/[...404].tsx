import { Meta } from "@solidjs/meta";
import DesertShell from "~/components/DesertShell";

/** Built to /404.html, which Firebase serves with a 404 status. */
export default function Lost() {
  return (
    <>
      <Meta name="robots" content="noindex" />
      <DesertShell
        panorama
        away
        bare
        title="Page not found — Miroslav Mitrović"
        poster="/lost.png"
        alt="A single flowering cactus on an empty desert path at night"
        hint="Drag to look · Tap to bloom"
        scene={async () => (await import("~/lib/trail")).mountLost}
        cover={
          <section class="desert-cover" data-station="right">
            <div>
              <h1>
                Lost in
                <br />
                the desert<span>.</span>
              </h1>
              <p>
                There’s no page at this address. <br />
                Just a cactus, and possibly a fox.
              </p>
              <a href="/">
                Back to the path <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>
        }
      />
    </>
  );
}
