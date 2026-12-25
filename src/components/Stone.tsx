import { For } from "solid-js";
import { boulder, dunes, rosette, type Facet } from "~/lib/facets";
import "./stone.css";

export type Bloom = { x: number; y: number; r: number; agave?: boolean };

// A matching stroke closes the hairline gaps between neighbouring facets.
const Facets = (props: { each: Facet[] }) => (
  <For each={props.each}>
    {(f) => <polygon points={f.points} fill={f.fill} stroke={f.fill} />}
  </For>
);

/** A preview set into a cut stone, with flowers growing over its rim. */
export default function Stone(props: {
  src: string;
  /** Leave out when the text beside the stone already names the project. */
  alt?: string;
  color: string;
  seed: number;
  blooms: Bloom[];
}) {
  const stone = boulder(props.seed, props.color);
  return (
    <div class="stone">
      <svg viewBox="0 0 1000 760" aria-hidden="true">
        <Facets each={stone.spines} />
        <Facets each={stone.facets} />
      </svg>
      <div class="stone-window" style={{ "clip-path": stone.clip }}>
        <img src={props.src} alt={props.alt ?? ""} loading="lazy" />
      </div>
      <svg viewBox="0 0 1000 760" aria-hidden="true">
        <For each={props.blooms}>
          {(b, i) => (
            <g transform={`translate(${b.x} ${b.y})`}>
              <For each={rosette(props.seed + i() * 97 + 11, b.r, !b.agave)}>
                {(p) => (
                  <g
                    class="petal"
                    style={{ "--angle": `${p.angle}deg`, "--row": p.row }}
                  >
                    <Facets each={p.facets} />
                  </g>
                )}
              </For>
            </g>
          )}
        </For>
      </svg>
    </div>
  );
}

export function Dunes(props: { seed: number }) {
  return (
    <svg
      class="dunes"
      viewBox="0 0 1600 420"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <Facets each={dunes(props.seed)} />
    </svg>
  );
}
