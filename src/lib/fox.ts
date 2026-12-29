import * as T from "three";

const V = T.Vector3;
const FUR = "#ff7a2e",
  SHADE = "#c44a2c",
  CREAM = "#ffe3b3",
  DARK = "#421531";
type Ring = T.Vector3[];

const { damp, clamp } = T.MathUtils;
/** Where the head turns, at the top of the neck. */
const NECK = new V(0, 0.86, 0);

/**
 * A small low-poly fox, sitting and facing +z. About 1.2 units tall.
 * It stays seated, but looks around, flicks its ears and blinks.
 */
export function fox() {
  const root = new T.Group();
  const material = new T.MeshLambertMaterial({
    side: T.DoubleSide,
    vertexColors: true,
  });
  const made: T.BufferGeometry[] = [];
  let positions: number[] = [],
    colors: number[] = [];
  /** Turns the faces drawn so far into one piece that moves around `pivot`. */
  const piece = (pivot: T.Vector3, parent: T.Object3D, origin = new V()) => {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.translate(-pivot.x, -pivot.y, -pivot.z);
    geo.computeVertexNormals();
    made.push(geo);
    positions = [];
    colors = [];
    const mesh = new T.Mesh(geo, material);
    mesh.position.copy(pivot).sub(origin);
    parent.add(mesh);
    return mesh;
  };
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
  piece(new V(), root);

  // Head, from the back of the skull to the nose.
  loft(
    [
      ring([0, 0.9, -0.11], 0.001, 0.001, true),
      ring([0, 0.9, -0.08], 0.09, 0.09, true),
      ring([0, 0.92, 0.06], 0.22, 0.17, true),
      ring([0, 0.88, 0.2], 0.15, 0.12, true),
      ring([0, 0.82, 0.4], 0.045, 0.04, true),
      ring([0, 0.82, 0.45], 0.001, 0.001, true),
    ],
    (p, row) => (row === 4 ? DARK : p.y < 0.86 ? CREAM : FUR),
  );
  const head = piece(NECK, root);
  head.rotation.order = "YXZ";
  const ears: T.Mesh[] = [],
    eyes: T.Mesh[] = [];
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
    ears.push(piece(new V(side * 0.12, 1.01, 0.02), head, NECK));
    // Upright diamond eyes sit just proud of the brow. Slanted ones look cross.
    const [top, bottom, near, far] = [
      new V(side * 0.096, 0.985, 0.205),
      new V(side * 0.09, 0.912, 0.262),
      new V(side * 0.066, 0.948, 0.25),
      new V(side * 0.122, 0.948, 0.225),
    ];
    face(top, near, far, DARK);
    face(near, bottom, far, DARK);
    eyes.push(piece(new V(side * 0.094, 0.948, 0.236), head, NECK));
  }

  const between = (a: number, b: number) => a + Math.random() * (b - a);
  const local = new V();
  let yaw = 0,
    pitch = 0,
    roll = 0,
    wait = 1.5,
    blink = 2,
    flick = 1.2,
    ear = 0,
    perk = 0,
    watching = false;

  return {
    root,
    /** Tilts its head, as when someone taps it. */
    greet() {
      roll = Math.random() > 0.5 ? 0.38 : -0.38;
      perk = 1;
      wait = 1.8;
      blink = Math.min(blink, 0.5);
    },
    /**
     * Moves on by `dt` seconds, which may include a sleep. `target` is what the visitor points at, if
     * anything. Returns the seconds until it next needs a frame, 0 for now.
     */
    update(dt: number, target?: T.Vector3) {
      wait -= dt;
      blink -= dt;
      flick -= dt;
      const step = Math.min(dt, 0.04);
      if (target) {
        root.updateWorldMatrix(true, false);
        root.worldToLocal(local.copy(target)).sub(NECK);
        yaw = clamp(Math.atan2(local.x, local.z), -1.05, 1.05);
        pitch = clamp(
          -Math.atan2(local.y, Math.hypot(local.x, local.z)),
          -0.5,
          0.42,
        );
        // Something new: both ears go up.
        if (!watching) flick = Math.min(flick, 0.15);
        perk = 1;
        if (wait < 0) {
          roll = Math.random() > 0.6 ? between(-0.3, 0.3) : 0;
          wait = between(2.5, 5);
        }
      } else if (wait < 0 || watching) {
        // Left alone, it looks about, and often back at the visitor.
        const ahead = Math.random() < 0.45;
        yaw = ahead ? clamp(-root.rotation.y, -0.7, 0.7) : between(-0.9, 0.9);
        pitch = ahead ? -0.04 : between(-0.22, 0.2);
        roll = Math.random() > 0.75 ? between(-0.26, 0.26) : 0;
        perk = Math.random() > 0.5 ? 1 : 0;
        wait = between(2.2, 5.5);
      }
      watching = !!target;
      if (blink < -0.14) blink = between(1.8, 5);
      if (flick < -0.34) {
        flick = between(1.4, 4.5);
        ear = Math.random() > 0.5 ? 1 : 0;
      }

      let moving = blink < 0 || flick < 0;
      const ease = (now: number, to: number, rate: number) => {
        if (Math.abs(to - now) < 0.002) return to;
        moving = true;
        return damp(now, to, rate, step);
      };
      head.rotation.y = ease(head.rotation.y, yaw, 5);
      head.rotation.x = ease(head.rotation.x, pitch, 5);
      head.rotation.z = ease(head.rotation.z, roll, 4);
      // Two quick twitches of one ear.
      const twitch =
        flick < 0 ? Math.abs(Math.sin((-flick / 0.34) * Math.PI * 2)) : 0;
      ears.forEach((mesh, i) => {
        const side = i ? 1 : -1;
        const mine = i === ear ? twitch : 0;
        mesh.rotation.x = ease(mesh.rotation.x, 0.16 * perk - 0.3 * mine, 22);
        mesh.rotation.z = ease(
          mesh.rotation.z,
          side * (0.1 * perk - 0.12 - 0.42 * mine),
          22,
        );
      });
      const lid = blink < 0 ? 0.1 : 1;
      for (const eye of eyes) eye.scale.y = ease(eye.scale.y, lid, 45);
      return moving ? 0 : Math.max(0, Math.min(wait, blink, flick));
    },
    dispose() {
      for (const geo of made) geo.dispose();
      material.dispose();
    },
  };
}
