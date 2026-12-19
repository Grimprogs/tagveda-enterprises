import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function createModel(canvas, variant = "stack") {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.set(0, 0, 12);
  // Studio light panels reflected in the polished edges
  const env = document.createElement("canvas");
  env.width = 1024;
  env.height = 512;
  const ctx = env.getContext("2d");
  ctx.fillStyle = "#253973";
  ctx.fillRect(0, 0, 1024, 512);
  for (const [x, y, w, h, color] of [
    [0, 0, 1024, 185, "#ecfaff"],
    [0, 360, 1024, 90, "#769aff"],
    [90, 10, 100, 400, "white"],
    [235, 80, 24, 380, "white"],
    [490, 160, 165, 180, "white"],
    [820, 100, 85, 390, "#ffffff"],
    [930, 160, 25, 300, "white"],
  ]) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  const texture = new T.CanvasTexture(env);
  texture.mapping = T.EquirectangularReflectionMapping;
  texture.colorSpace = T.SRGBColorSpace;
  scene.environment = texture;
  const group = new T.Group();
  scene.add(group);
  function box(parent, w, h, d, r, mat, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const material = (color, metalness = 0.5, roughness = 0.16) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const blue = material(0x125295, 0.52, 0.18),
    gold = material(0xffc653, 0.88, 0.13),
    white = material(0xffffff, 0.14, 0.25),
    dark = material(0x081a37, 0.69, 0.13);
  const glow = new T.MeshBasicMaterial({ color: 0xffdf8b });
  const layers = [];
  if (variant === "services") {
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (let k = -1; k <= 1; k++) {
          const m = box(
            group,
            1,
            1,
            1,
            0.13,
            (i + j + k) % 3 === 0 ? gold : i === j ? white : blue,
            i,
            j,
            k,
          );
          m.userData.base = m.position.clone();
          layers.push(m);
        }
  } else if (variant === "about") {
    for (const dir of [-1, 1]) {
      const ring = new T.Mesh(
        new T.TorusGeometry(1.41, 0.34, 32, 100),
        dir === 1 ? blue : gold,
      );
      ring.position.x = dir * 0.84;
      ring.rotation.x = dir * 0.76;
      group.add(ring);
    }
  } else if (variant === "contact") {
    box(group, 4.3, 2.86, 0.55, 0.22, blue);
    for (const dir of [-1, 1]) {
      box(group, 2.45, 0.14, 0.18, 0.06, gold, dir * 1, 0.52, 0.28).rotation.z =
        dir * 0.6;
      box(
        group,
        1.97,
        0.09,
        0.1,
        0.04,
        white,
        dir * 1.23,
        -0.69,
        0.28,
      ).rotation.z = -dir * 0.67;
    }
    box(group, 0.53, 0.53, 0.22, 0.12, gold, 0, -0.13, 0.33).rotation.z =
      Math.PI / 4;
  } else {
    [blue, gold, blue].forEach((mat, i) => {
      const layer = new T.Group();
      group.add(layer);
      box(layer, 3.48, 0.46, 3.48, 0.22, mat);
      box(layer, 3.29, 0.16, 3.29, 0.08, dark, 0, -0.19);
      box(layer, 3.17, 0.07, 3.17, 0.035, glow, 0, -0.277);
      if (i) box(layer, 3.05, 0.1, 3.05, 0.05, i === 1 ? white : blue, 0, 0.22);
      for (let j = 0; j < 3; j++)
        box(layer, 0.085, 0.055, 0.03, 0.014, glow, -1.32 + j * 0.16, 0, 1.74);
      layers.push(layer);
    });
    const symbol = new T.Group();
    layers[0].add(symbol);
    symbol.rotation.y = -0.58;
    function stroke(x, z, len, angle) {
      box(symbol, len, 0.12, 0.205, 0.05, white, x, 0.274, z).rotation.y =
        angle;
    }
    for (let s of [-1, 1])
      for (let t of [-1, 1]) stroke(0.815 * s, 0.215 * t, 0.755, 0.72 * s * t);
    stroke(0, 0, 1.62, 1.26);
  }
  const light = new T.DirectionalLight(0xffffff, 2.2);
  light.position.set(-4, 6, 4);
  scene.add(light);
  const cubes = [
    [-2.47, 1.63, 0.44],
    [2.57, -0.91, 0.55],
    [1.86, 1.98, 0.26],
    [-1.96, -1.95, 0.23],
  ].map(([x, y, w], i) =>
    box(scene, w, w, w, w * 0.16, i % 2 ? blue : gold, x, y, 0),
  );
  let size = 0;
  function draw(p, x = 0, y = 0) {
    if (size !== canvas.clientWidth) {
      size = canvas.clientWidth;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25, 760 / size));
      renderer.setSize(size, size, false);
    }
    group.rotation.set(
      0.51 + y * 0.31 + 0.24 * Math.sin(p * 4),
      0.61 + x * 0.65 + p * 2.15,
      -0.09 + 0.16 * Math.sin(p * 3),
    );
    if (variant !== "stack") {
      group.rotation.set(
        (variant === "services" ? 0.52 : 0.15) + y * 0.38 + p * 0.45,
        (variant === "services" ? 0.65 : -0.29) + x * 0.6 + p * 1.7,
        -0.14 + p * 0.36,
      );
      layers.forEach((m) =>
        m.position.copy(m.userData.base).multiplyScalar(1.13 + p * 0.38),
      );
    } else
      layers.forEach((m, i) => {
        m.position.y = (1 - i) * (1 + 0.38 * Math.sin(p * 5));
        m.rotation.y = (i - 1) * 0.6 * Math.sin(p * 4);
      });
    cubes.forEach((m, i) => {
      m.rotation.set(0.4 + i + p, 0.55 + p * 2 + i, 0.3 + i + p);
      m.position.z = Math.sin(i + p * 4) * 0.64;
    });
    renderer.render(scene, camera);
  }
  function dispose() {
    scene.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
        object.material.dispose();
      }
    });
    texture.dispose();
    renderer.dispose();
  }
  return { draw, dispose };
}
