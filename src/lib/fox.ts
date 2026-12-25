import * as T from "three";

const V = T.Vector3;
const FUR = "#ff7a2e",
  SHADE = "#c44a2c",
  CREAM = "#ffe3b3",
  DARK = "#421531";
type Ring = T.Vector3[];

/** A small low-poly fox, sitting and facing +z. About 1.2 units tall. */
export function fox() {
  const positions: number[] = [],
    colors: number[] = [];
  const face = (a: T.Vector3, b: T.Vector3, c: T.Vector3, hex: string) => {
    const tint = new T.Color(hex);
    for (const p of [a, b, c]) {
      positions.push(p.x, p.y, p.z);
      colors.push(tint.r, tint.g, tint.b);
    }
  };
  /** Six points around a centre, lying flat or standing up to face along z. */
  const ring = (
    [x, y, z]: number[],
    rx: number,
    ry: number,
    upright = false,
  ): Ring =>
    Array.from({ length: 6 }, (_, i) => {
      const a = ((i + 0.5) / 6) * Math.PI * 2;
      const u = Math.sin(a) * rx,
        v = Math.cos(a) * ry;
      return upright ? new V(x! + u, y! + v, z!) : new V(x! + u, y!, z! + v);
    });
  const loft = (
    rings: Ring[],
    tint: (middle: T.Vector3, row: number) => string,
  ) => {
    rings.slice(1).forEach((next, row) => {
      const prev = rings[row]!;
      prev.forEach((a, i) => {
        const j = (i + 1) % prev.length;
        const [b, c, d] = [prev[j]!, next[i]!, next[j]!];
        const middle = a.clone().add(d).multiplyScalar(0.5);
        face(a, b, c, tint(middle, row));
        face(c, b, d, tint(middle, row));
      });
    });
  };

  // Body, with a cream chest.
  loft(
    [
      ring([0, 0, -0.06], 0.3, 0.36),
      ring([0, 0.24, -0.08], 0.31, 0.33),
      ring([0, 0.52, 0.03], 0.2, 0.22),
      ring([0, 0.8, 0.08], 0.12, 0.13),
    ],
    (p) => (p.z > 0.12 && p.y > 0.2 ? CREAM : p.y < 0.2 ? SHADE : FUR),
  );
  for (const x of [-0.1, 0.1])
    loft(
      [
        ring([x, 0, 0.32], 0.06, 0.08),
        ring([x, 0.2, 0.27], 0.05, 0.055),
        ring([x, 0.5, 0.18], 0.06, 0.06),
      ],
      (_, row) => (row ? FUR : DARK),
    );
  // Head, from the back of the skull to the nose.
  loft(
    [
      ring([0, 0.9, -0.08], 0.09, 0.09, true),
      ring([0, 0.92, 0.06], 0.22, 0.17, true),
      ring([0, 0.88, 0.2], 0.15, 0.12, true),
      ring([0, 0.82, 0.4], 0.045, 0.04, true),
      ring([0, 0.82, 0.45], 0.001, 0.001, true),
    ],
    (p, row) => (row === 3 ? DARK : p.y < 0.86 ? CREAM : FUR),
  );
  for (const side of [-1, 1]) {
    const [inner, outer, back, tip] = [
      new V(side * 0.04, 1.06, 0.07),
      new V(side * 0.2, 0.99, 0.05),
      new V(side * 0.12, 1, -0.06),
      new V(side * 0.18, 1.3, 0.03),
    ];
    face(inner, outer, tip, DARK);
    face(outer, back, tip, FUR);
    face(back, inner, tip, FUR);
    // Upright diamond eyes sit just proud of the brow. Slanted ones look cross.
    const [top, bottom, near, far] = [
      new V(side * 0.096, 0.985, 0.205),
      new V(side * 0.09, 0.912, 0.262),
      new V(side * 0.066, 0.948, 0.25),
      new V(side * 0.122, 0.948, 0.225),
    ];
    face(top, near, far, DARK);
    face(near, bottom, far, DARK);
  }
  // Tail, curled round to the front.
  loft(
    [
      ring([0.12, 0.1, -0.34], 0.05, 0.05),
      ring([0.36, 0.13, -0.26], 0.11, 0.12),
      ring([0.5, 0.16, 0], 0.12, 0.15),
      ring([0.44, 0.13, 0.24], 0.09, 0.09),
      ring([0.3, 0.08, 0.4], 0.01, 0.01),
    ],
    (_, row) => (row === 3 ? CREAM : row ? FUR : SHADE),
  );

  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return new T.Mesh<T.BufferGeometry, T.Material>(
    geo,
    new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true }),
  );
}
