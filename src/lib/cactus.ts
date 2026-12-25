import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const tau = Math.PI * 2;
const V = T.Vector3;

function pricklyPear() {
  // A repeatable specimen keeps the poster and the interactive view aligned.
  let seed = 348;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const plant = new T.Group();
  const dots: T.Matrix4[] = [];
  const spines: T.Matrix4[] = [];
  const petals: T.BufferGeometry[] = [];
  const pollen: T.Matrix4[] = [];
  const up = new V(0, 1, 0);
  const matrix = (point: T.Vector3, normal: T.Vector3, w: number, h: number) =>
    new T.Matrix4().compose(
      point,
      new T.Quaternion().setFromUnitVectors(up, normal),
      new V(w, h, w),
    );

  function pad(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    lean: number,
    turn: number,
    green: string,
  ) {
    const rotation = new T.Quaternion().setFromEuler(
      new T.Euler(0, turn, lean, "ZXY"),
    );
    const center = new V(x, y, z);
    const skin = new T.SphereGeometry(1, 80, 56);
    const positions = skin.attributes.position!;
    const colors = [];
    const d = w * 0.32;
    function surface(u: number, v: number, b: number) {
      const ripple =
        1 + 0.018 * Math.sin(12 * v + 3 * u) + 0.012 * Math.sin(17 * u + 9 * v);
      return new V(w * u * (1 + 0.22 * v) * ripple, h * v, d * b * ripple)
        .applyQuaternion(rotation)
        .add(center);
    }
    for (let i = 0; i < positions.count; i++) {
      const u = positions.getX(i),
        v = positions.getY(i),
        b = positions.getZ(i);
      const pt = surface(u, v, b);
      positions.setXYZ(i, pt.x, pt.y, pt.z);
      const c = new T.Color(green).lerp(
        new T.Color("#bfcc52"),
        0.34 * Math.pow((v + 1) / 2, 3),
      );
      c.multiplyScalar(
        (0.75 + 0.38 * v + 0.16 * rand()) *
          (1 + 0.06 * Math.sin(33 * u + 16 * v)),
      );
      colors.push(c.r, c.g, c.b);
    }
    skin.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    skin.computeVertexNormals();
    const mat = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.84,
    });
    mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
        #include <color_fragment>
        vec2 st = vViewPosition.xy * 290.;
        float grit = fract(52.982 * fract(dot(floor(st),vec2(.06711,.005837))));
        diffuseColor.rgb *= .84 + .32 * grit;
      `,
      );
    };
    plant.add(new T.Mesh(skin, mat));

    // Offset rows of areoles run around both faces of each paddle.
    const rows = Math.round(h * 9);
    for (let j = 0; j < rows; j++) {
      const v = ((j + 0.5) / rows) * 2 - 1;
      const r = Math.sqrt(1 - v * v);
      const n = Math.max(4, Math.round(r * w * 21));
      for (let k = 0; k < n; k++) {
        const a = (tau * (k + 0.47 * (j % 2) + 0.18 * rand())) / n;
        const u = r * Math.cos(a),
          b = r * Math.sin(a);
        const pt = surface(u, v, b);
        const axis = new V(u / w, v / h, b / d)
          .normalize()
          .applyQuaternion(rotation);
        const size = 0.021 + 0.017 * rand();
        dots.push(matrix(pt, axis, size, size * 0.8));
        for (let l = 0; l < 9; l++) {
          const ray = new V(rand() - 0.5, rand() - 0.32, rand() - 0.5)
            .addScaledVector(axis, 0.64)
            .normalize();
          const length = (l === 0 ? 0.19 : 0.085) * (0.6 + rand());
          spines.push(
            matrix(
              pt.clone().addScaledVector(ray, length * 0.5),
              ray,
              0.005,
              length,
            ),
          );
        }
      }
    }
  }

  pad(-0.29, 0.34, 0, 1.02, 1.74, 0.13, -0.15, "#416732");
  pad(-1.29, 2.42, -0.23, 0.79, 1.33, 0.71, 0.31, "#628431");
  pad(0.2, 3.13, -0.04, 0.94, 1.59, -0.24, -0.3, "#527932");
  pad(1.27, 1.76, 0.16, 0.86, 1.43, -0.91, 0.49, "#769432");
  pad(-0.6, 1.26, 0.42, 0.56, 1.07, 0.48, -0.62, "#759737");
  pad(1.94, 3.12, 0.09, 0.48, 0.84, -0.24, 0.28, "#8ea13a");

  function flower(
    x: number,
    y: number,
    z: number,
    scale: number,
    angle: number,
  ) {
    const transform = new T.Matrix4().compose(
      new V(x, y, z),
      new T.Quaternion().setFromEuler(new T.Euler(0.66, 0, angle, "ZXY")),
      new V(scale, scale, scale),
    );
    for (let i = 0; i < 34; i++) {
      const petal = new T.PlaneGeometry(1, 1, 8, 12);
      const p = petal.attributes.position!;
      const colors = [];
      const reach = 0.77 + 0.25 * rand();
      const tilt = 0.35 + (0.84 * i) / 34;
      const tip = new T.Color(i % 3 ? "#ff4525" : "#ff6e30");
      for (let j = 0; j < p.count; j++) {
        const t = p.getY(j) + 0.5,
          u = p.getX(j) * 2;
        const c = new T.Color("#9f1505")
          .lerp(tip, t)
          .multiplyScalar(1 - 0.15 * u * u);
        colors.push(c.r, c.g, c.b);
        const width = 0.23 * Math.pow(Math.sin(t * 3.04), 0.54);
        p.setXYZ(
          j,
          u * width,
          reach * t * Math.cos(tilt) + u * u * 0.075,
          0.06 +
            t * t * 0.22 +
            reach * t * Math.sin(tilt) * 0.66 -
            0.045 * u * u,
        );
      }
      petal.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      petal.rotateY(i * 2.4).applyMatrix4(transform);
      petal.computeVertexNormals();
      petals.push(petal);
    }
    for (let i = 0; i < 95; i++) {
      const a = rand() * tau,
        r = 0.22 * Math.sqrt(rand());
      const point = new V(
        Math.cos(a) * r,
        0.58 + rand() * 0.17,
        Math.sin(a) * r,
      );
      pollen.push(transform.clone().multiply(matrix(point, up, 0.024, 0.065)));
    }
  }
  flower(0.62, 4.52, 0, 1.04, -0.28);
  flower(-2.04, 3.27, -0.2, 0.76, 0.85);
  flower(2.11, 3.82, 0.1, 0.48, -0.44);
  plant.add(
    new T.Mesh(
      mergeGeometries(petals),
      new T.MeshStandardMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        emissive: 0x630900,
      }),
    ),
  );
  function scatter(
    geometry: T.BufferGeometry,
    color: string,
    list: T.Matrix4[],
  ) {
    const mesh = new T.InstancedMesh(
      geometry,
      new T.MeshLambertMaterial({ color }),
      list.length,
    );
    list.forEach((m, i) => mesh.setMatrixAt(i, m));
    plant.add(mesh);
  }
  scatter(new T.IcosahedronGeometry(1, 0), "#fff1bd", dots);
  scatter(new T.ConeGeometry(1, 1, 4), "#ffe196", spines);
  scatter(new T.SphereGeometry(1, 6, 4), "#ffbe13", pollen);
  return plant;
}

export function mountCactus(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  const scene = new T.Scene();
  const plant = pricklyPear();
  scene.add(plant, new T.HemisphereLight(0xfffce7, 0xffdfc3, 1.3));
  const sun = new T.DirectionalLight(0xfff5d8, 2.65);
  sun.position.set(-4, 6, 4);
  const edge = new T.DirectionalLight(0xffefa4, 3);
  edge.position.set(3, 4, -3);
  scene.add(sun, edge);
  const camera = new T.OrthographicCamera(-3, 3, 5.94, 0, 0.1, 30);
  camera.position.z = 12;
  const draw = () => renderer.render(scene, camera);
  const resize = new ResizeObserver(() => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    draw();
  });
  resize.observe(canvas);
  draw();
  return {
    turn(angle: number) {
      plant.rotation.y = angle;
      draw();
    },
    dispose() {
      resize.disconnect();
      plant.traverse((mesh) => {
        if (mesh instanceof T.Mesh) {
          mesh.geometry.dispose();
          mesh.material.dispose();
          if (mesh instanceof T.InstancedMesh) mesh.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
