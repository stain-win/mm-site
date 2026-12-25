import * as T from "three";
import { mountScene, oasis, shift, type Kit } from "./desert";

const V = T.Vector3;
// Distance along the path. The first leg is long to keep the opening sky clear.
const STOPS = [0, 22, 34, 46, 58, 70];
// Which side of the path each stop's plants grow on. The copy takes the other.
const SIDE = [1, -1, 1, -1, 1, 1];
const REACH = [3.7, 2.7, 2.6, 2.7, 2.5, 3];

function ground({ face, rock, random }: Kit) {
  const columns = 22,
    rows = 57,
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
  for (let i = 0; i < 16; i++) {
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
  for (let i = 0; i < 130; i++) {
    const side = random() > 0.5 ? 1 : -1;
    rock(
      side * (0.9 + random() * 5.5),
      0,
      9 - random() * 88,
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
// About: one plant, mid-bloom, with room around it.
function lone({ column, rock, rosette }: Kit) {
  column(0, 0, 3, 0.52, 0.22, 1.15);
  column(0.95, 0.35, 1.25, 0.3, 0.1, 0.4);
  rock(-0.85, 0.3, 0.5, 0.62, "#ff7714", 0.8, 2);
  rock(0.35, 0.18, 0.95, 0.38, "#f73568");
  rosette(new V(-0.35, 0.1, 1.2), 0.62);
}
function landscape(kit: Kit) {
  // The oasis goes first: its tallest stem has its own growth range.
  oasis(shift(kit, SIDE[0]! * REACH[0]!, 0));
  [pipes, family, vault, lone].forEach((plant, i) =>
    plant(shift(kit, SIDE[i + 1]! * REACH[i + 1]!, -STOPS[i + 1]!)),
  );
  const last = shift(kit, SIDE[5]! * REACH[5]!, -STOPS[5]!);
  pipes(last);
  vault(shift(last, 2.6, -2));
  family(shift(last, -1.2, 2.2));
  ground(kit);
}

export function mountTrail(
  canvas: HTMLCanvasElement,
  layer: HTMLElement,
  paused: () => boolean,
) {
  return mountScene(canvas, layer, paused, {
    camera: new T.PerspectiveCamera(38, 1, 0.1, 80),
    compose: landscape,
    fog: new T.Fog("#154b45", 11, 40),
    place({ camera, w, h, portrait, station, angle }) {
      const from = Math.min(SIDE.length - 1, Math.floor(station)),
        to = Math.min(SIDE.length - 1, from + 1),
        f = station - from;
      const mix = (list: number[]) =>
        T.MathUtils.lerp(list[from]!, list[to]!, f);
      const side = mix(SIDE);
      const walking = Math.sin(f * Math.PI);
      camera.aspect = w / h;
      camera.fov = portrait ? 46 : 38;
      // Step off the path away from the plants, with a slight footfall.
      camera.position.set(
        portrait ? side * 1.7 : -side * 0.35,
        1.55 + Math.sin(f * Math.PI * 6) * 0.045 * walking,
        (portrait ? 13.4 : 10.2) - mix(STOPS),
      );
      camera.rotation.set(0, -angle * 0.35 - side * 0.03, 0);
      // Shift the lens rather than tilt it, so the stems stay upright.
      const horizon = portrait ? 0.36 : 0.27;
      camera.setViewOffset(w, h, 0, -h * horizon, w, h);
    },
  });
}
