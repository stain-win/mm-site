/**
 * Flat-shaded SVG shapes that match the 3D garden: same petal construction,
 * palette and light direction as `desert.ts`. Seeded, so the server and the
 * browser draw identical markup.
 */
export type Facet = { points: string; fill: string };
export type Petal = { angle: number; row: number; facets: Facet[] };
type P = [number, number];

const tau = Math.PI * 2;
const SHADOW = "#421531";
const LIGHT = [-0.5, 0.68, 0.54] as const;

function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function shade(hex: string, light: number, shadow = 0) {
  const n = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const channel = (i: number) => {
    const c = n(hex, i) * (1 - shadow) + n(SHADOW, i) * shadow;
    return Math.round(Math.min(255, c * light));
  };
  return `rgb(${channel(0)} ${channel(1)} ${channel(2)})`;
}
const join = (...points: P[]) =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** A boulder with an opening cut through it, on a 1000 × 760 canvas. */
export function boulder(seed: number, hex: string) {
  const random = seeded(seed);
  const n = 15;
  const ring = (rx: number, ry: number, power: number, rough: number, turn = 0) =>
    Array.from({ length: n }, (_, i): P => {
      const a = ((i + turn) / n) * tau + 0.13;
      const bend = (v: number) => Math.sign(v) * Math.abs(v) ** (2 / power);
      const wobble = 1 + (random() - 0.5) * rough;
      return [
        500 + bend(Math.cos(a)) * rx * wobble,
        380 + bend(Math.sin(a)) * ry * wobble,
      ];
    });
  const inner = ring(386, 268, 4.2, 0.045);
  const lip = ring(424, 306, 3.6, 0.05, 0.5);
  const outer = ring(478, 362, 2.9, 0.13);
  const facets: Facet[] = [];
  const add = (a: P, b: P, c: P, lean: number, lift: number) => {
    const x = (a[0] + b[0] + c[0]) / 3 - 500,
      y = (a[1] + b[1] + c[1]) / 3 - 380;
    const d = Math.hypot(x / 1.35, y) || 1;
    const lit = Math.max(
      0,
      (x / 1.35 / d) * lean * LIGHT[0] - (y / d) * lean * LIGHT[1] + lift * LIGHT[2],
    );
    facets.push({
      points: join(a, b, c),
      fill: shade(
        hex,
        (0.6 + 0.72 * lit) * (0.86 + random() * 0.26),
        Math.min(0.62, Math.max(0, (y / 360) * lean) * 0.72),
      ),
    });
  };
  for (let i = 0; i < n; i++) {
    const k = (i + 1) % n;
    add(inner[i]!, lip[i]!, inner[k]!, -0.5, 0.9);
    add(lip[i]!, lip[k]!, inner[k]!, 0.35, 0.95);
    add(lip[i]!, outer[k]!, lip[k]!, 0.8, 0.6);
    add(outer[i]!, outer[k]!, lip[i]!, 0.95, 0.35);
  }
  // Spines radiate from the rim, as they do on the stems.
  const spines: Facet[] = outer.flatMap(([x, y], i) => {
    if (i % 2 || y > 560) return [];
    const a = Math.atan2(y - 380, (x - 500) / 1.3) + (random() - 0.5) * 0.5;
    const length = 34 + random() * 30;
    const tip: P = [x + Math.cos(a) * length, y + Math.sin(a) * length];
    const [sx, sy] = [-Math.sin(a) * 5, Math.cos(a) * 5];
    const root: P = [x - Math.cos(a) * 14, y - Math.sin(a) * 14];
    return [
      { points: join([x + sx, y + sy], tip, root), fill: "#e18c35" },
      { points: join([x - sx, y - sy], tip, root), fill: "#ffdf81" },
    ];
  });
  const clip = inner
    .map(([x, y]) => `${(x / 10).toFixed(2)}% ${(y / 7.6).toFixed(2)}%`)
    .join(",");
  return { facets, spines, clip: `polygon(${clip})` };
}

/** `rosette()` from desert.ts, seen from slightly above and drawn flat. */
export function rosette(seed: number, r: number, pink: boolean): Petal[] {
  const random = seeded(seed);
  const petals: (Petal & { depth: number })[] = [];
  const pitch = 0.27;
  for (let row = 0; row < (pink ? 3 : 4); row++) {
    const count = 11 - row * 2;
    for (let i = 0; i < count; i++) {
      const a = (i * tau) / count + row * 1.57;
      const length = (0.9 + random() * 0.26) * r;
      const reach = length * (1 - row * 0.22);
      const x = Math.cos(a) * reach,
        z = Math.sin(a) * reach,
        y = length * (0.27 + row * 0.28 + random() * 0.15);
      const up = y * Math.cos(pitch) - z * Math.sin(pitch);
      const tall = Math.max(length * 0.42, Math.hypot(x, up));
      const angle = (Math.atan2(x, up) * 180) / Math.PI;
      const w = length * (pink ? 0.16 : 0.22),
        mid = -tall * (pink ? 0.42 : 0.57),
        ridge = w * (random() - 0.5) * 0.7;
      const base = pink ? "#af1549" : "#35445b";
      const tip = (
        pink
          ? ["#ff246e", "#ff5584", "#ff9a80"]
          : ["#5aaab1", "#79cbb1", "#b4cda3", "#dcdf94"]
      )[row]!;
      // The left face of an upright petal catches the key light.
      const lit = 0.5 - 0.5 * Math.sin((angle * Math.PI) / 180);
      const tone = 0.86 + random() * 0.24;
      const root: P = [0, 0],
        end: P = [0, -tall];
      const facet = (p: P, q: P, s: P, hex: string, light: number): Facet => ({
        points: join(p, q, s),
        fill: shade(hex, light * tone),
      });
      petals.push({
        angle: +angle.toFixed(1),
        row,
        depth: z + row * r * 0.12,
        facets: [
          facet([-w, mid], [ridge, mid], root, base, 0.8 + lit * 0.4),
          facet([ridge, mid], [w, mid], root, base, 0.62),
          facet([-w, mid], end, [ridge, mid], tip, 0.84 + lit * 0.26),
          facet([ridge, mid], end, [w, mid], tip, 0.6 + lit * 0.12),
        ],
      });
    }
  }
  return petals.sort((a, b) => a.depth - b.depth);
}

/** A ridge of dunes on a 1600 × 420 canvas, darkening toward the bottom. */
export function dunes(seed: number): Facet[] {
  const random = seeded(seed);
  const columns = 13,
    rows = 4;
  const crest = (x: number) =>
    95 - 62 * Math.sin(x * 0.0043 + 0.5) - 22 * Math.sin(x * 0.0111 + 2);
  const at = Array.from({ length: rows + 1 }, (_, j) =>
    Array.from({ length: columns + 1 }, (_, i): P => {
      const x =
        ((i + (j % 2) * 0.5 - 0.25 + (random() - 0.5) * 0.5) / (columns - 0.5)) *
          1640 -
        20;
      const y = crest(x) + (420 - crest(x)) * (j / rows);
      return [x, y + (random() - 0.5) * (j ? 34 : 16)];
    }),
  );
  const colors = ["#f2b061", "#e0763f", "#a8404f", "#602644"];
  const facets: Facet[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < columns; i++) {
      const [a, b, c, d] = [
        at[j]![i]!,
        at[j]![i + 1]!,
        at[j + 1]![i]!,
        at[j + 1]![i + 1]!,
      ];
      const pairs: [P, P, P][] =
        j % 2 ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]];
      for (const points of pairs)
        facets.push({
          points: join(...points),
          fill: shade(colors[j]!, 0.74 + random() * 0.36),
        });
    }
  return facets;
}
