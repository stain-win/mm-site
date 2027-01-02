import * as T from "three";
import { mountScene, oasis, shift, type Kit, type Say } from "./desert";
import { fox } from "./fox";

const V = T.Vector3;

type Stop = {
  /** Distance along the path. */
  at: number;
  /** Which side of the path the plants grow on. The copy takes the other. */
  side: 1 | -1;
  reach: number;
  plant: (kit: Kit) => void;
  /** Where the fox sits: across and along from the plants, then its turn. */
  fox: [number, number, number];
};

/** The desert floor. `extra` lengthens it for a longer path. */
function ground({ face, rock, random }: Kit, extra = 0) {
  const columns = 22,
    rows = 57 + Math.ceil(extra / 1.9),
    size = 1.9;
  const heights = Array.from({ length: (columns + 1) * (rows + 1) }, () =>
    random(),
  );
  const at = (i: number, j: number) => {
    const x = (i - columns / 2) * size + (j % 2 ? size / 2 : 0);
    const bank = T.MathUtils.smoothstep(Math.abs(x), 5, 17);
    const n = heights[j * (columns + 1) + i]!;
    return new V(
      x + (n - 0.5) * 0.7,
      -0.16 + n * 0.12 + bank * (0.5 + n * 3.1),
      12 - j * size + (n - 0.5) * 0.6,
    );
  };
  const path = new T.Color("#e58a4b"),
    bank = new T.Color("#6b2a4c"),
    far = new T.Color("#33254a");
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < columns; i++) {
      const quad = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)];
      const flip = j % 2 === 0;
      for (const [a, b, c] of flip
        ? [
            [0, 1, 2],
            [1, 3, 2],
          ]
        : [
            [0, 1, 3],
            [0, 3, 2],
          ]) {
        const [p, q, r] = [quad[a!]!, quad[b!]!, quad[c!]!];
        const x = Math.abs(p.x + q.x + r.x) / 3;
        const tint = path
          .clone()
          .lerp(bank, T.MathUtils.smoothstep(x, 0.8, 4.6))
          .lerp(far, T.MathUtils.smoothstep(x, 7, 17));
        face(p, r, q, tint);
      }
    }
  // Mesas on the horizon, softened by the haze.
  for (let i = 0; i < 16 + Math.ceil(extra / 5.5); i++) {
    const side = i % 2 ? 1 : -1;
    rock(
      side * (12 + random() * 7),
      0.4,
      4 - i * 5.5,
      2.4 + random() * 2.4,
      ["#8d3355", "#b8503f", "#5b2f63"][i % 3]!,
      1.1 + random() * 0.9,
    );
  }
  for (let i = 0; i < 130 + Math.round(extra * 1.5); i++) {
    const side = random() > 0.5 ? 1 : -1;
    rock(
      side * (0.9 + random() * 5.5),
      0,
      9 - random() * (88 + extra),
      0.05 + random() * 0.17,
      ["#fa7944", "#fec36a", "#944057", "#602644"][i % 4]!,
      1,
      0,
    );
  }
}

// CodeGenerato.rs: an organ-pipe cluster, one stem per tool.
function pipes({ column, rock, rosette }: Kit) {
  column(0.1, -0.3, 4.9, 0.46, 0.12, 0.62);
  column(-0.75, -0.1, 4.1, 0.38, -0.2, 0.5);
  column(0.85, 0, 3.7, 0.36, 0.25, 0.42);
  column(-0.3, 0.55, 3, 0.32, -0.08, 0.5);
  column(0.5, 0.75, 2.2, 0.28, 0.1, 0.36);
  column(-1.15, 0.6, 1.8, 0.25, -0.15, 0.32);
  rock(-1.25, 0.25, 1.15, 0.55, "#ff8414");
  rock(0.1, 0.22, 1.45, 0.45, "#ff7131", 0.8, 2);
  rock(1.25, 0.25, 0.85, 0.6, "#ad2846");
  rosette(new V(0.85, 0.2, 1.6), 0.6);
}
// tally: a household of round barrels, big and small, all in flower.
function family({ column, rock, rosette }: Kit) {
  column(0.35, -0.5, 3.3, 0.98, 0, 1);
  column(-1.05, 0.05, 2.3, 0.72, -0.08, 0.76);
  column(1.35, 0.6, 1.65, 0.56, 0.08, 0.62);
  column(0.1, 0.95, 1.1, 0.4, 0, 0.46);
  column(-0.75, 1.25, 0.75, 0.29, 0, 0.34);
  rock(-1.7, 0.25, 0.95, 0.5, "#f73568", 1, 2);
  rock(0.85, 0.18, 1.55, 0.36, "#882a51");
  rosette(new V(1.9, 0.2, 1.3), 0.62);
}
// Gaia: one tall stem, kept safe inside a ring of agave blades.
function vault({ column, rock, rosette }: Kit) {
  column(0, -0.2, 4.8, 0.7, 0.06, 0.86);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3;
    rosette(
      new V(Math.sin(a) * 1.35, 0.15, Math.cos(a) * 1.25),
      i % 2 ? 1.05 : 1.3,
    );
  }
  rock(0, 0.1, 0, 1.4, "#813249", 0.4);
  rock(-1.5, 0.25, 1.35, 0.5, "#ff9420");
}
// esp32.rs: a squat barrel with a row of stems on either side, like a chip
// and its pins.
function chip({ column, rock, rosette }: Kit) {
  column(0, -0.1, 2.9, 1.05, 0, 1.05);
  for (let i = 0; i < 4; i++) {
    const z = 1.05 - i * 0.72;
    column(-1.55, z, 1.35 + i * 0.3, 0.21, 0, i % 2 ? 0 : 0.3);
    column(1.55, z, 1.35 + i * 0.3, 0.21, 0, i % 2 ? 0.3 : 0);
  }
  rock(-0.7, 0.2, 1.5, 0.42, "#ff8414", 0.8, 2);
  rock(0.35, 0.15, 1.75, 0.3, "#ad2846");
  rosette(new V(1.05, 0.12, 1.75), 0.55);
}
// About: one plant, mid-bloom, with room around it.
function lone({ column, rock, rosette }: Kit) {
  column(0, 0, 3, 0.52, 0.22, 1.15);
  column(0.95, 0.35, 1.25, 0.3, 0.1, 0.4);
  rock(-0.85, 0.3, 0.5, 0.62, "#ff7714", 0.8, 2);
  rock(0.35, 0.18, 0.95, 0.38, "#f73568");
  rosette(new V(-0.35, 0.1, 1.2), 0.62);
}
function grove(kit: Kit) {
  pipes(kit);
  vault(shift(kit, 2.6, -2));
  family(shift(kit, -1.2, 2.2));
}

// The first leg is long to keep the opening sky clear. The oasis goes first:
// its tallest stem has its own growth range.
const HOME: Stop[] = [
  { at: 0, side: 1, reach: 3.7, plant: oasis, fox: [-3.5, 0.9, 0.35] },
  { at: 22, side: -1, reach: 2.7, plant: pipes, fox: [1.9, 0.4, -0.5] },
  { at: 34, side: 1, reach: 2.6, plant: family, fox: [-2.2, 0.9, 0.5] },
  { at: 46, side: -1, reach: 2.7, plant: vault, fox: [2.3, 0.7, 0.3] },
  { at: 58, side: 1, reach: 2.8, plant: chip, fox: [-2.6, 1, 0.5] },
  { at: 70, side: -1, reach: 2.5, plant: lone, fox: [1.7, 0.5, -0.4] },
  { at: 84, side: 1, reach: 3, plant: grove, fox: [-3.3, 1.7, 0.5] },
];

/** Where the fox waits at a chapter, in turn. */
const FOX: Stop["fox"][] = [
  [1.8, 0.7, -0.5],
  [-1.9, 0.8, 0.5],
  [1.7, 0.6, 0.2],
  [-1.7, 0.6, 0.4],
];

/**
 * A project's page: its own planting at both ends and one stop for each chapter
 * in between. `plants` are for every chapter but the last, which has the lone
 * plant.
 */
const chapters = (own: Stop["plant"], ...plants: Stop["plant"][]): Stop[] => {
  const between = [...plants, lone].map(
    (plant, i): Stop => ({
      at: 20 + i * 12,
      side: i % 2 ? 1 : -1,
      reach: 2.6,
      plant,
      fox: FOX[i % FOX.length]!,
    }),
  );
  const last = between.at(-1)!;
  return [
    { at: 0, side: 1, reach: 3, plant: own, fox: [-2.5, 0.6, 0.35] },
    ...between,
    {
      // The last two stops can be on one side, so the gap is longer: on phones the
      // camera must be past the plant before it.
      at: last.at + (last.side === 1 ? 15 : 12),
      side: 1,
      reach: 3,
      plant: own,
      fox: [-1.9, 1.5, 0.4],
    },
  ];
};

/** Each needs one plant fewer than the project has chapters. */
export const PROJECT_STOPS = {
  codegenerato: chapters(pipes, vault, family, chip, pipes, vault),
  tally: chapters(family, pipes, vault, chip, pipes, vault),
  gaia: chapters(vault, family, pipes, chip, family, pipes),
  esp32rs: chapters(chip, pipes, vault, family, pipes, vault, family),
};

function walk(stops: Stop[], home = false) {
  return (
    canvas: HTMLCanvasElement,
    layer: HTMLElement,
    paused: () => boolean,
    say?: Say,
  ) => {
    const guest = fox();
    return mountScene(
      canvas,
      layer,
      paused,
      {
        camera: new T.PerspectiveCamera(38, 1, 0.1, 80),
        compose(kit) {
          for (const { side, reach, at, plant } of stops)
            plant(shift(kit, side * reach, -at));
          // The ground reaches past the last stop, into the haze.
          ground(kit, Math.max(0, stops.at(-1)!.at - 73));
        },
        fog: new T.Fog("#154b45", 11, 40),
        guest: { ...guest, found: "You found the fox." },
        memory: home
          ? {
              key: "desert-garden-2",
              stops: stops.length,
              stopOf(root) {
                const away = stops.map((stop) => Math.abs(root.z + stop.at));
                return away.indexOf(Math.min(...away));
              },
            }
          : undefined,
        // Night holds through the work, then lifts towards the last stop.
        dawn: home
          ? (station) => T.MathUtils.smoothstep(station, stops.length - 3.4, stops.length - 1)
          : undefined,
        place({ camera, w, h, portrait, station, angle }) {
          const last = stops.length - 1;
          const from = Math.min(last, Math.floor(station)),
            to = Math.min(last, from + 1),
            f = station - from;
          const mix = (key: "at" | "side") =>
            T.MathUtils.lerp(stops[from]![key], stops[to]![key], f);
          const side = mix("side");
          const walking = Math.sin(f * Math.PI);
          camera.aspect = w / h;
          camera.fov = portrait ? 46 : 38;
          // Step off the path away from the plants, with a slight footfall.
          camera.position.set(
            portrait ? side * 1.7 : -side * 0.35,
            1.55 + Math.sin(f * Math.PI * 6) * 0.045 * walking,
            (portrait ? 13.4 : 10.2) - mix("at"),
          );
          camera.rotation.set(0, -angle * 0.35 - side * 0.03, 0);
          // Shift the lens rather than tilt it, so the stems stay upright.
          const horizon = portrait ? 0.36 : 0.27;
          camera.setViewOffset(w, h, 0, -h * horizon, w, h);

          // One fox for the whole path. It slips away while the visitor walks and
          // is already waiting at the next stop.
          const stop = stops[Math.round(station)] ?? stops[last]!;
          const [across, along, turn] = stop.fox;
          guest.root.position.set(
            stop.side * stop.reach + across,
            -0.06,
            along - stop.at,
          );
          guest.root.rotation.y = turn;
          guest.root.scale.setScalar(
            Math.max(
              0.001,
              T.MathUtils.smoothstep(Math.abs(f - 0.5), 0.3, 0.46),
            ),
          );
        },
      },
      say,
    );
  };
}

export const mountTrail = walk(HOME, true);
export const mountProject = (slug: keyof typeof PROJECT_STOPS) =>
  walk(PROJECT_STOPS[slug]);
/** The 404 page: a single plant and a long way back. */
export const mountLost = walk([
  { at: 0, side: 1, reach: 2.6, plant: lone, fox: [-1.7, 0.9, 0.35] },
]);
