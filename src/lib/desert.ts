import * as T from "three";
import { stationTracker } from "./stations";

const V = T.Vector3;
const tau = Math.PI * 2;
const color = (hex: string) => new T.Color(hex);
type Point = T.Vector3;

// Ranges are offsets into the flat position buffer, in groups of three.
type Petal = { start: number; end: number; row: number; axis: T.Vector3 };
type Plant = {
  start: number;
  stemEnd: number;
  root: Point;
  petals: Petal[];
  growth: number;
  openness: number;
  /** Kept flowers stay open and rest a little larger than the others. */
  size: number;
  kept: boolean;
  override?: number;
};
const KEPT_SIZE = 1.24;
export type Kit = {
  face(a: Point, b: Point, c: Point, tint: T.Color): void;
  shard(
    root: Point,
    end: Point,
    width: number,
    base: string,
    tip: string,
    fullness?: number,
  ): void;
  rosette(p: Point, r: number, pink?: boolean): void;
  column(
    x: number,
    z: number,
    height: number,
    r: number,
    lean: number,
    bloom?: number,
  ): void;
  rock(
    x: number,
    y: number,
    z: number,
    r: number,
    hex: string,
    squash?: number,
    detail?: number,
  ): void;
  random(): number;
};

/** The same kit with its origin moved across the ground. */
export function shift(kit: Kit, dx: number, dz: number): Kit {
  const by = (p: Point) => p.clone().add(new V(dx, 0, dz));
  return {
    random: kit.random,
    face: (a, b, c, tint) => kit.face(by(a), by(b), by(c), tint),
    shard: (a, b, ...rest) => kit.shard(by(a), by(b), ...rest),
    rosette: (p, ...rest) => kit.rosette(by(p), ...rest),
    column: (x, z, ...rest) => kit.column(x + dx, z + dz, ...rest),
    rock: (x, y, z, ...rest) => kit.rock(x + dx, y, z + dz, ...rest),
  };
}

export function oasis({ face, rosette, column, rock, random }: Kit) {
  // Sand shelf and scattered stones keep a complete silhouette from behind.
  const sand = new V(0, -0.03, 0);
  for (let i = 0; i < 42; i++) {
    const edge = (a: number) =>
      new V(3.02 * Math.sin(a), -0.11, 2.77 * Math.cos(a));
    face(
      sand,
      edge((i * tau) / 42),
      edge(((i + 1) * tau) / 42),
      color("#f2b061"),
    );
  }
  for (let i = 0; i < 90; i++) {
    const a = random() * tau,
      r = 1.65 + random() * 0.98;
    rock(
      Math.cos(a) * r,
      0,
      Math.sin(a) * r * 0.9,
      0.04 + random() * 0.16,
      ["#fa7944", "#fec36a", "#944057", "#602644"][i % 4]!,
      1,
      0,
    );
  }
  rock(0, 0.25, 0, 1.95, "#813249", 0.38);
  column(0.05, -0.32, 5.39, 0.71, 0.1, 0.78);
  column(-1.02, -0.15, 4.58, 0.41, -0.21, 0.69);
  column(-1.64, -0.42, 3.63, 0.34, -0.3, 0.22);
  column(0.98, -0.51, 4.1, 0.46, 0.61, 0.84);
  column(1.32, 0.63, 3.46, 0.49, 0.53, 0.34);
  column(-0.87, 0.67, 3.63, 0.33, -0.04, 0.6);
  column(-1.47, 0.59, 2.72, 0.29, -0.22, 0.42);
  column(0.43, 0.81, 2.68, 0.31, 0.17, 0.55);
  column(0.1, -1.38, 2.57, 0.34, -0.37, 0.48);
  column(-0.14, 1.12, 2.05, 0.28, -0.12, 0.41);
  rock(-1.95, 0.49, 0.46, 0.85, "#ad2846");
  rock(-2.27, 0.26, 1.13, 0.69, "#ff8414");
  rock(-1.21, 0.22, 1.88, 0.47, "#d55661", 0.66, 0);
  rock(-0.28, 0.34, 1.88, 0.65, "#882a51");
  rock(0.55, 0.72, 1.49, 0.8, "#ff7714", 0.74, 2);
  rock(1.8, 0.54, 1.14, 0.85, "#f73568", 1, 2);
  rock(2.34, 0.34, 0.25, 0.59, "#ff7131");
  rock(1.35, 0.24, 1.99, 0.43, "#ff6640");
  rock(-1.36, 0.52, -1.52, 0.68, "#ff6245");
  rock(0.98, 0.55, -1.46, 0.84, "#ff9420");
  rosette(new V(-1.01, 0.63, 1.38), 1.17);
  rosette(new V(-2.03, 1, 0.34), 1.02);
  rosette(new V(0.23, 1.07, 1.36), 0.56);
  rosette(new V(0.94, 0.25, 2.14), 0.49);
  rosette(new V(2.05, 1.13, 0.64), 0.48, true);
  rosette(new V(1.77, 0.58, -1.21), 0.93);
  rosette(new V(-1.18, 0.52, -1.32), 0.88);
}

function garden(compose: (kit: Kit) => void) {
  const plants: Plant[] = [];
  let seed = 451;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const positions: number[] = [],
    colors: number[] = [];
  function face(a: Point, b: Point, c: Point, tint: T.Color) {
    const tone = tint.clone().multiplyScalar(0.78 + 0.37 * random());
    for (const point of [a, b, c]) {
      positions.push(point.x, point.y, point.z);
      colors.push(tone.r, tone.g, tone.b);
    }
  }
  const offset = (p: Point, x: number, y: number, z: number) =>
    p.clone().add(new V(x, y, z));
  function shard(
    root: Point,
    end: Point,
    width: number,
    base: string,
    tip: string,
    fullness = 0.44,
  ) {
    const axis = end.clone().sub(root);
    const side = new V(axis.z, 0, -axis.x).normalize().multiplyScalar(width);
    const ridge = axis
      .clone()
      .cross(side)
      .normalize()
      .multiplyScalar(width * 0.53);
    const mid = root.clone().lerp(end, fullness);
    const ring = [
      side,
      ridge,
      side.clone().negate(),
      ridge.clone().negate(),
    ].map((v) => v.add(mid));
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % 4]!;
      face(a, b, root, color(base));
      face(b, a, end, color(tip));
    });
  }
  function rosette(p: Point, r: number, pink = false, petals?: Petal[]) {
    const layers = pink ? 3 : 4;
    for (let row = 0; row < layers; row++) {
      const count = 11 - row * 2;
      for (let i = 0; i < count; i++) {
        const a = (i * tau) / count + row * 1.57;
        const length = (0.9 + random() * 0.26) * r;
        const reach = length * (1 - row * 0.22);
        const end = offset(
          p,
          Math.cos(a) * reach,
          length * (0.27 + row * 0.28 + random() * 0.15),
          Math.sin(a) * reach,
        );
        const bottom = pink ? "#af1549" : "#35445b";
        const tip = pink
          ? ["#ff246e", "#ff5584", "#ff9a80"]
          : ["#5aaab1", "#79cbb1", "#b4cda3", "#dcdf94"];
        const start = positions.length;
        shard(
          p,
          end,
          length * (pink ? 0.148 : 0.22),
          bottom,
          tip[row]!,
          pink ? 0.42 : 0.57,
        );
        // Rotate each petal about its own horizontal hinge at the flower base.
        petals?.push({
          start,
          end: positions.length,
          row,
          axis: new V(-Math.sin(a), 0, Math.cos(a)),
        });
      }
    }
  }
  function column(
    x: number,
    z: number,
    height: number,
    r: number,
    lean: number,
    bloom = 0,
  ) {
    const start = positions.length;
    const ribs = 8,
      steps = ribs * 2;
    const point = (t: number, angle: number, radius: number) =>
      new V(
        x + lean * t + Math.sin(angle) * radius,
        height * t,
        z + Math.cos(angle) * radius,
      );
    const levels = [0, 0.13, 0.27, 0.42, 0.56, 0.69, 0.8, 0.89, 0.955, 0.99, 1];
    const palette = [
      "#20203f",
      "#153353",
      "#104559",
      "#095158",
      "#12705d",
      "#238e6d",
      "#4da660",
      "#93c653",
      "#e3d451",
      "#ffe47a",
      "#fff3a1",
    ];
    let prev: Point[] = [];
    levels.forEach((t, j) => {
      const radius =
        r * [0.74, 0.89, 0.97, 1, 1, 0.99, 0.96, 0.88, 0.7, 0.38, 0][j]!;
      const row = Array.from({ length: steps }, (_, i) =>
        point(
          t,
          (i * tau) / steps + 0.18 + t * 0.14,
          radius * (i % 2 ? 0.86 : 1),
        ),
      );
      row.forEach((a, i) => {
        if (!j) return;
        const k = (i + 1) % steps;
        const tone = color(palette[j]!).multiplyScalar(i % 2 ? 0.7 : 1.15);
        if (j < 9)
          tone.offsetHSL(0.055 * Math.sin(x * 3.7), 0, 0.025 * Math.cos(7 * x));
        face(prev[i]!, prev[k]!, a, tone);
        if (j < levels.length - 1) face(a, prev[k]!, row[k]!, tone);
        if (i % 2 === 0 && j < 10) {
          const angle = (i * tau) / steps + 0.18 + t * 0.14;
          const root = point(t, angle, radius * 0.968);
          shard(
            root,
            offset(
              a,
              Math.sin(angle) * 0.29 * r,
              0.18 * r,
              Math.cos(angle) * 0.29 * r,
            ),
            r * 0.043,
            "#e18c35",
            "#ffdf81",
            0.17,
          );
          shard(
            root,
            offset(
              a,
              Math.sin(angle) * 0.14 * r,
              -0.14 * r,
              Math.cos(angle) * 0.14 * r,
            ),
            r * 0.028,
            "#dc6318",
            "#fed16b",
            0.26,
          );
        }
      });
      prev = row;
    });
    const root = new V(x + lean, height - 0.09, z);
    const petals: Petal[] = [];
    const stemEnd = positions.length;
    if (bloom) rosette(root, bloom, true, petals);
    plants.push({
      start,
      stemEnd,
      root,
      petals,
      growth: 0,
      openness: 0,
      size: 1,
      kept: false,
    });
  }
  function rock(
    x: number,
    y: number,
    z: number,
    r: number,
    hex: string,
    squash = 0.8,
    detail = 1,
  ) {
    const geo = new T.IcosahedronGeometry(1, detail);
    const points = geo.attributes.position!;
    const vertex = (i: number) => {
      const a = new V().fromBufferAttribute(points, i);
      const radius = r * (1 + 0.115 * Math.sin(5 * a.x + 7 * a.y + 4 * a.z));
      return new V(
        x + a.x * radius,
        Math.max(-0.083, y + a.y * radius * squash),
        z + a.z * radius,
      );
    };
    for (let i = 0; i < points.count; i += 3) {
      const a = vertex(i),
        b = vertex(i + 1),
        c = vertex(i + 2);
      const elevation = ((a.y + b.y + c.y) / 3 - y) / (r * squash);
      const tone = color(hex).lerp(
        color("#421531"),
        Math.max(0, -elevation) * 0.94,
      );
      face(a, b, c, tone.multiplyScalar(0.78 + 0.35 * elevation));
    }
    geo.dispose();
  }

  compose({ face, shard, rosette, column, rock, random });
  const geo = new T.BufferGeometry();
  const live = new T.Float32BufferAttribute(positions, 3).setUsage(
    T.DynamicDrawUsage,
  );
  geo.setAttribute("position", live);
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mesh = new T.Mesh(
    geo,
    new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true }),
  );
  const vertex = new V(),
    hinge = new T.Quaternion();
  let initial = true;
  let previousPhase = 0;
  /** Always deforms from the original coordinates to avoid accumulating error. */
  function pose({ start, stemEnd, root, petals, growth, openness, size }: Plant) {
    for (let i = start + 1; i < stemEnd; i += 3)
      live.array[i] = positions[i]! * (1 + growth);
    for (const petal of petals) {
      const delay = petal.row * 0.13;
      const open = T.MathUtils.smoothstep(openness, delay, 0.74 + delay);
      hinge.setFromAxisAngle(
        petal.axis,
        (1 - open) * (1.08 - petal.row * 0.31) - 0.09 * open,
      );
      for (let i = petal.start; i < petal.end; i += 3) {
        vertex
          .fromArray(positions, i)
          .sub(root)
          .applyQuaternion(hinge)
          .multiplyScalar((0.64 + open * 0.54) * size)
          .add(root);
        vertex.y += root.y * growth;
        vertex.toArray(live.array, i);
      }
    }
  }
  function refresh() {
    live.needsUpdate = true;
    geo.computeVertexNormals();
  }
  /** Keeps the tapped plant's flower open, or lets it close again. */
  function toggle(faceIndex: number) {
    // One non-indexed triangle has nine position components.
    const offset = faceIndex * 9;
    const plant = plants.find(
      ({ start, petals }) =>
        petals.length && offset >= start && offset < petals.at(-1)!.end,
    );
    if (!plant) return;
    plant.kept = !plant.kept;
    plant.override = plant.kept ? undefined : 0;
    return plant;
  }
  /** Moves plants straight to their resting shape, for pages without motion. */
  function snap(list: Plant[]) {
    for (const plant of list) {
      plant.openness = plant.kept ? 1 : 0;
      plant.size = plant.kept ? KEPT_SIZE : 1;
      pose(plant);
    }
    refresh();
  }
  function grow(phase: number, dt: number) {
    let settling = false;
    const blend = initial ? 1 : 1 - Math.exp(-dt / 145);
    plants.forEach((plant, index) => {
      const wave = Math.sin(phase + index * 2.6);
      if (phase !== previousPhase) plant.override = undefined;
      // The tallest column stays below its original tip, even at full growth.
      const growth =
        index === 0
          ? -0.105 * (1 - Math.cos(phase))
          : (index === 1 ? 0.13 : 0.19) * wave;
      const openness = plant.kept
        ? 1
        : (plant.override ?? 0.5 - 0.5 * Math.cos(phase * 1.5 + index * 3.04));
      const size = plant.kept ? KEPT_SIZE : 1;
      plant.growth += (growth - plant.growth) * blend;
      plant.openness += (openness - plant.openness) * blend;
      plant.size += (size - plant.size) * blend;
      if (
        Math.abs(plant.growth - growth) > 0.0006 ||
        Math.abs(plant.openness - openness) > 0.002 ||
        Math.abs(plant.size - size) > 0.002
      )
        settling = true;
      pose(plant);
    });
    previousPhase = phase;
    initial = false;
    refresh();
    return settling;
  }
  return { mesh, plants, grow, toggle, snap };
}

type Frame<C extends T.Camera> = {
  camera: C;
  mesh: T.Mesh;
  w: number;
  h: number;
  portrait: boolean;
  /** Page progress, 0–1. Frozen while paused. */
  t: number;
  /** Position along the page's stations. */
  station: number;
  names: string[];
  angle: number;
};

/** Shows a short message. `wish` also sends a shooting star across the sky. */
export type Say = (message: string, wish?: boolean) => void;

type Guest = {
  root: T.Object3D;
  /** What to say when it is tapped. */
  found: string;
  greet: () => void;
  /** Returns the seconds until it next needs a frame, 0 for right away. */
  update: (dt: number, target?: T.Vector3) => number;
  dispose: () => void;
};
/** How long the guest stays interested in a pointer that stopped, in ms. */
const INTEREST = 4500;

/** Flowers a visitor keeps open, saved in their own browser. */
type Memory = {
  /** Change the key when plants are added or reordered. */
  key: string;
  stops: number;
  stopOf: (root: T.Vector3) => number;
};
function recall(key: string): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function remember(key: string, kept: number[]) {
  try {
    localStorage.setItem(key, JSON.stringify(kept));
  } catch {
    // Storage can be blocked. The flowers then last until the page closes.
  }
}

export function mountScene<
  C extends T.OrthographicCamera | T.PerspectiveCamera,
>(
  canvas: HTMLCanvasElement,
  layer: HTMLElement,
  paused: () => boolean,
  options: {
    camera: C;
    compose: (kit: Kit) => void;
    place: (frame: Frame<C>) => void;
    fog?: T.Fog;
    memory?: Memory;
    /** An animal that can be tapped. `place` decides where it sits. */
    guest?: Guest;
    /** How far night has turned to dawn at a station, 0–1. */
    dawn?: (station: number) => number;
  },
  say: Say = () => {},
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    { mesh, plants, grow, toggle, snap } = garden(options.compose);
  const { memory, guest, dawn } = options;
  if (memory)
    for (const i of recall(memory.key))
      if (plants[i]?.petals.length) plants[i].kept = true;
  const key = new T.DirectionalLight(0xfff2da, 2.42);
  key.position.set(-4, 6, 3);
  const rim = new T.DirectionalLight(0xffc584, 3.8);
  rim.position.set(3, 3, -4);
  scene.add(mesh, key, rim, new T.HemisphereLight(0xe2fbff, 0xff99cb, 1.22));
  if (guest) scene.add(guest.root);
  if (options.fog) scene.fog = options.fog;
  const night = { key: key.color.clone(), fog: options.fog?.color.clone() };
  const firstLight = { key: color("#ffb27a"), fog: color("#a04f55") };
  const { camera } = options;

  let angle = 0,
    frame = 0,
    t = 0;
  const page = layer.parentElement!;
  const stations = stationTracker(page);
  let previous = performance.now();
  /** Whether more than the guest needs drawing. */
  let stirred = true;
  let nap = 0;
  const pointer = new T.Vector2(),
    ray = new T.Raycaster(),
    gaze = new V();
  let pointed = -Infinity;
  const draw = () => {
    frame = 0;
    const garden = stirred;
    stirred = false;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const portrait = w <= 800 || (w <= 1024 && w <= h);
    const scroll = Math.max(0, window.scrollY);
    if (!paused())
      t = Math.min(1, scroll / Math.max(1, page.offsetHeight - h));
    const station = stations.read(paused());
    if (dawn) {
      const light = dawn(station);
      key.color.lerpColors(night.key, firstLight.key, light);
      if (night.fog)
        options.fog!.color.lerpColors(night.fog, firstLight.fog, light);
      layer.style.setProperty("--dawn", light.toFixed(3));
    }
    options.place({
      camera,
      mesh,
      w,
      h,
      portrait,
      t,
      station,
      names: stations.names,
      angle,
    });
    const now = performance.now();
    // Even a short drag moves several buds through their opening phase.
    const dt = Math.min(40, now - previous);
    if (garden && !paused() && grow(4 * angle + 15 * t, dt)) requestDraw();
    const before = previous;
    previous = now;
    camera.updateProjectionMatrix();
    if (guest && !paused()) {
      let target: T.Vector3 | undefined;
      if (now - pointed < INTEREST) {
        // A point under the pointer, a little nearer than the guest.
        camera.updateMatrixWorld();
        ray.setFromCamera(pointer, camera);
        const away = camera.position.distanceTo(guest.root.position);
        target = ray.ray.at(away * 0.75, gaze);
      }
      const rest = guest.update((now - before) / 1000, target);
      clearTimeout(nap);
      // Sleep until its next move, so a quiet page costs nothing.
      if (rest > 0) nap = window.setTimeout(wake, rest * 1000);
      else wake();
    }
    renderer.render(scene, camera);
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const requestDraw = () => {
    stirred = true;
    wake();
  };
  const point = (e: PointerEvent) => {
    if (paused()) return;
    const box = canvas.getBoundingClientRect();
    pointer.set(
      ((e.clientX - box.left) / box.width) * 2 - 1,
      1 - ((e.clientY - box.top) / box.height) * 2,
    );
    pointed = performance.now();
    wake();
  };
  const lose = () => {
    pointed = -Infinity;
  };
  if (guest) {
    window.addEventListener("pointermove", point, { passive: true });
    window.addEventListener("pointerdown", point, { passive: true });
    document.documentElement.addEventListener("pointerleave", lose);
  }
  const resize = new ResizeObserver(() => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    requestDraw();
  });
  resize.observe(canvas);
  resize.observe(page);
  const motion = new MutationObserver(requestDraw);
  motion.observe(page, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("scroll", requestDraw, { passive: true });
  if (paused()) {
    const kept = plants.filter((plant) => plant.kept);
    if (kept.length) snap(kept);
  }
  draw();
  const kept = () =>
    plants.flatMap((plant, i) => (plant.kept ? [i] : []));
  return {
    tap(x: number, y: number) {
      ray.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), camera);
      const hit = ray.intersectObjects(guest ? [mesh, guest.root] : [mesh])[0];
      if (hit?.faceIndex == null) return;
      if (guest && hit.object !== mesh) {
        guest.greet();
        if (!paused()) wake();
        return say(guest.found);
      }
      const plant = toggle(hit.faceIndex);
      if (!plant) return;
      if (paused()) snap([plant]);
      requestDraw();
      if (!memory) return;
      const list = kept();
      remember(memory.key, list);
      const stops = new Set(list.map((i) => memory.stopOf(plants[i]!.root)));
      if (stops.size === memory.stops && plant.kept)
        say("Every stop is in bloom. Make a wish.", true);
      else say(`${stops.size} of ${memory.stops} stops in bloom`);
    },
    turn(next: number) {
      angle = next;
      requestDraw();
    },
    dispose() {
      resize.disconnect();
      motion.disconnect();
      window.removeEventListener("scroll", requestDraw);
      window.removeEventListener("pointermove", point);
      window.removeEventListener("pointerdown", point);
      document.documentElement.removeEventListener("pointerleave", lose);
      clearTimeout(nap);
      cancelAnimationFrame(frame);
      mesh.geometry.dispose();
      mesh.material.dispose();
      guest?.dispose();
      renderer.dispose();
    },
  };
}

export function mountDesert(
  canvas: HTMLCanvasElement,
  layer: HTMLElement,
  paused: () => boolean,
  say?: Say,
) {
  return mountScene(canvas, layer, paused, {
    camera: new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 70),
    compose: oasis,
    place({ camera, mesh, w, h, portrait, t, station, names, angle }) {
      // Orbit a single garden, independently of the visitor's manual rotation.
      const travel = t * t * (3 - 2 * t);
      const arc = Math.sin(travel * Math.PI);
      const unit = portrait
        ? Math.min(w * 0.237, h * (h < 740 ? 0.081 : 0.098))
        : Math.min(w * 0.101, h * 0.162);
      const push =
        T.MathUtils.smoothstep(t, 0.14, 0.4) *
        (1 - T.MathUtils.smoothstep(t, 0.65, 0.97));
      const scale = unit * (1 + push * (portrait ? 0.4 : 0.14));
      // Slide to the side the current section names, clear of its copy.
      const side = (i: number) => (names[i] === "left" ? -0.25 : 0.263);
      const from = Math.floor(station),
        to = Math.min(names.length - 1, from + 1);
      const x =
        w *
        (portrait
          ? 0.09 - 0.18 * travel
          : T.MathUtils.lerp(side(from), side(to), station - from));
      const y = -h * (0.59 - 0.07 * travel + push * (portrait ? 0.2 : 0.02));
      camera.left = (-w / 2 - x) / scale;
      camera.right = (w / 2 - x) / scale;
      camera.top = (h / 2 - y) / scale;
      camera.bottom = (-h / 2 - y) / scale;
      camera.position.setFromSphericalCoords(
        14,
        Math.PI / 2 - 0.16 - 0.18 * arc,
        -travel * 1.65,
      );
      camera.lookAt(0, 0, 0);
      mesh.rotation.y = angle;
    },
  }, say);
}
