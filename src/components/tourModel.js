import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Four physical stations share a timeline with the captions and narration.
function architecture(scene, part, metal, dark, gold) {
  const camera = new T.OrthographicCamera(-4.5, 4.5, 3, -3, 0.1, 40);
  camera.position.z = 12;
  const root = new T.Group();
  scene.add(root);
  const white = new T.MeshStandardMaterial({ color: 0xe4f5ff });
  const blue = new T.MeshStandardMaterial({ color: 0x216dd2 });
  const glow = new T.MeshBasicMaterial({ color: 0x6ffcef });
  const sun = new T.MeshBasicMaterial({ color: 0xffda70 });
  const positions = [
    [-2.25, 1.86],
    [2.25, 1.86],
    [2.25, -1.14],
    [-2.25, -1.14],
  ];
  const nodes = positions.map(([x, y], n) => {
    const station = new T.Group();
    root.add(station);
    station.position.set(x, y, 0);
    const platform = new T.Group();
    station.add(platform);
    platform.rotation.set(0.37, -0.42, 0);
    part(platform, 1.93, 0.2, 1.1, 0.09, dark, 0, -0.53, 0);
    const stripe = part(platform, 1.92, 0.065, 1.09, 0.03, metal, 0, -0.415, 0);
    part(platform, 1.87, 0.09, 1.06, 0.04, blue, 0, -0.35, 0);
    const designs = [3, 1, 2, 0].map((ch) => {
      const model = new T.Group();
      platform.add(model);
      const box = (m, x, y, z, w, h, d, r = 0.04) =>
        part(model, w, h, d, r, m, x, y, z);
      function cyl(m, x, y, z, r, h, front = false) {
        const mesh = new T.Mesh(new T.CylinderGeometry(r, r, h, 28), m);
        mesh.position.set(x, y, z);
        if (front) mesh.rotation.x = Math.PI / 2;
        model.add(mesh);
        return mesh;
      }
      const kind = ch * 4 + n;
      if (kind === 12) {
        box(dark, 0, 0.32, 0, 0.9, 1.48, 0.23, 0.1);
        box(blue, 0, 0.33, 0.13, 0.75, 1.24, 0.04);
        for (let j = 0; j < 3; j++) {
          box(
            j === 0 ? gold : white,
            0,
            0.68 - j * 0.34,
            0.17,
            0.58,
            0.22,
            0.04,
          );
        }
      } else if (kind === 13) {
        box(white, 0, 0.3, 0, 1.62, 1.04, 0.3, 0.1);
        for (const side of [-1, 1])
          box(blue, 0.34 * side, 0.47, 0.19, 0.91, 0.09, 0.07).rotation.z =
            0.62 * side;
        cyl(gold, 0.68, 0.8, 0.23, 0.23, 0.14, true);
      } else if (kind === 14) {
        const loop = new T.Mesh(new T.TorusGeometry(0.38, 0.09, 8, 32), metal);
        loop.position.y = 0.57;
        model.add(loop);
        box(gold, 0, 0.07, 0, 1.15, 0.82, 0.48, 0.11);
        cyl(dark, 0, 0.17, 0.26, 0.12, 0.08, true);
        box(dark, 0, 0.02, 0.26, 0.09, 0.24, 0.05);
      } else if (kind === 15) {
        box(metal, 0, 0.33, 0, 1.88, 1.19, 0.18);
        box(dark, 0, 0.33, 0.11, 1.73, 1.06, 0.08);
        for (let j = 0; j < 5; j++) {
          let height = [0.32, 0.51, 0.42, 0.76, 0.91][j];
          box(
            j === 4 ? gold : glow,
            -0.64 + j * 0.32,
            -0.16 + height / 2,
            0.18,
            0.21,
            height,
            0.08,
          );
        }
      } else if (kind === 0) {
        box(white, 0, 0.2, 0, 1.55, 0.9, 0.57, 0.12);
        box(metal, -0.42, 0.7, 0, 0.55, 0.16, 0.34);
        cyl(dark, 0.12, 0.21, 0.38, 0.4, 0.27, true);
        cyl(blue, 0.12, 0.21, 0.55, 0.3, 0.1, true);
        cyl(glow, 0.12, 0.21, 0.62, 0.16, 0.05, true);
        cyl(gold, -0.55, 0.45, 0.31, 0.07, 0.06, true);
      } else if (kind === 1) {
        for (let u = -1; u <= 1; u++)
          for (let v = -1; v <= 1; v++)
            box(
              [gold, metal, white][v + 1],
              u * 0.42,
              0.3 + v * 0.4,
              0,
              0.355,
              0.345,
              0.27,
            );
      } else if (kind === 2) {
        box(blue, 0, 0.3, 0, 1.28, 1.17, 0.28);
        box(dark, 0, 0.3, 0.16, 0.92, 0.83, 0.12);
        box(gold, 0, 0.3, 0.24, 0.58, 0.5, 0.09);
        for (let a = -2; a <= 2; a++)
          for (const side of [-1, 1]) {
            box(white, side * 0.72, 0.3 + a * 0.2, 0, 0.23, 0.08, 0.09);
            box(white, a * 0.22, 0.3 + side * 0.66, 0, 0.09, 0.22, 0.09);
          }
      } else if (kind === 3 || kind === 11) {
        box(metal, 0, 0.29, 0, 1.86, 1.15, 0.16);
        box(dark, 0, 0.29, 0.1, 1.72, 1.01, 0.06);
        if (kind === 3) {
          for (const x of [-0.4, 0.35]) {
            box(gold, x, 0.28, 0.16, 0.38, 0.38, 0.1);
            box(white, x, 0.28, 0.22, 0.08, 0.38, 0.02);
            for (const side of [-1, 1]) {
              box(glow, x + side * 0.27, 0.29, 0.22, 0.035, 0.81, 0.035);
              box(glow, x, 0.29 + side * 0.4, 0.22, 0.57, 0.035, 0.035);
            }
          }
        } else
          for (let k = 0; k < 3; k++) {
            cyl(
              [gold, white, blue][k],
              -0.61,
              0.57 - k * 0.28,
              0.17,
              0.09,
              0.05,
              true,
            );
            box(
              [gold, white, blue][k],
              0.15 - k * 0.12,
              0.57 - k * 0.28,
              0.17,
              1.13 - k * 0.24,
              0.13,
              0.06,
            );
          }
      } else if (kind === 4) {
        box(white, 0, 0.45, 0, 0.62, 1, 0.58, 0.28);
        for (let k = 0; k < 4; k++)
          box(dark, 0, 0.29 + k * 0.14, 0.29, 0.42, 0.054, 0.05);
        const arc = new T.Mesh(
          new T.TorusGeometry(0.48, 0.055, 8, 32, Math.PI),
          gold,
        );
        arc.rotation.z = Math.PI;
        arc.position.y = 0.35;
        model.add(arc);
        cyl(metal, 0, -0.19, 0, 0.08, 0.34);
      } else if (kind === 5) {
        const gem = new T.Mesh(new T.OctahedronGeometry(0.7), gold);
        gem.position.y = 0.39;
        model.add(gem);
        const halo = new T.Mesh(new T.TorusGeometry(0.96, 0.033, 8, 44), glow);
        halo.rotation.x = 1.3;
        halo.rotation.y = 0.42;
        halo.position.y = 0.34;
        model.add(halo);
      } else if (kind === 6) {
        for (let k = 0; k < 11; k++)
          box(k % 2 ? glow : gold, (k - 5) * 0.16, 0.23, 0, 0.1, 0.94, 0.23);
      } else if (kind === 7) {
        box(white, 0, 0.38, 0, 1.32, 1.05, 0.77, 0.22);
        box(dark, 0, 0.4, 0.36, 1.12, 0.75, 0.2, 0.12);
        for (const x of [-0.23, 0.23])
          box(glow, x, 0.52, 0.48, 0.1, 0.21, 0.05);
        box(gold, 0, 0.23, 0.48, 0.4, 0.08, 0.05);
      } else if (kind === 8) {
        box(blue, 0, 0.36, 0, 1.69, 1.05, 0.46, 0.18);
        box(blue, -0.42, -0.1, 0, 0.32, 0.32, 0.32).rotation.z = 0.6;
        for (let j = -1; j <= 1; j++)
          cyl(white, 0.41 * j, 0.38, 0.25, 0.117, 0.1, true);
      } else if (kind === 9) {
        box(white, 0, 0.32, 0, 1.22, 1.23, 0.23, 0.1);
        box(blue, 0, 0.86, 0.1, 0.7, 0.22, 0.12);
        box(blue, -0.23, 0.2, 0.2, 0.45, 0.14, 0.14).rotation.z = -0.81;
        box(blue, 0.15, 0.31, 0.2, 0.81, 0.14, 0.14).rotation.z = 0.81;
      } else {
        for (let k = 0; k < 3; k++) {
          cyl(k === 1 ? metal : blue, 0, -0.12 + k * 0.4, 0, 0.68, 0.33);
          cyl(k === 2 ? gold : white, 0, 0.05 + k * 0.4, 0, 0.68, 0.038);
        }
      }
      return model;
    });
    return { station, platform, stripe, designs, n };
  });
  const routes = positions.slice(1).map(([x, y], k) => {
    const start = new T.Vector3(...positions[k], -0.5),
      end = new T.Vector3(x, y, -0.5);
    const dir = end.clone().sub(start).normalize();
    if (k === 1) {
      // Route around the label under the top-right station.
      start.x += 1.45;
      end.x += 1.45;
    }
    start.addScaledVector(dir, k === 1 ? 0.2 : 1.18);
    end.addScaledVector(dir, k === 1 ? -0.2 : -1.18);
    const path = new T.Line(
      new T.BufferGeometry().setFromPoints([start, end]),
      new T.LineBasicMaterial({ color: 0x6dbdec }),
    );
    const tip = new T.Mesh(new T.ConeGeometry(0.1, 0.24, 10), glow);
    tip.position.copy(end);
    tip.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir);
    const dot = new T.Mesh(new T.SphereGeometry(0.09, 12, 8), sun);
    root.add(path, tip, dot);
    return { start, end, dot };
  });
  return {
    root,
    camera,
    animate(ch, step, t, x, y, ease) {
      const wave = Math.sin(t * Math.PI * 7);
      nodes.forEach(({ station, platform, stripe, designs, n }) => {
        const active = n === step;
        const scale = station.scale.x;
        station.scale.setScalar(scale + ((active ? 1.1 : 0.91) - scale) * ease);
        platform.rotation.y = -0.35 + (active ? 0.19 * wave : 0) + x * 0.85;
        platform.rotation.x = 0.37 + y * 0.45;
        station.position.y = positions[n][1] + (active ? 0.04 * wave : 0);
        stripe.material = active ? sun : metal;
        designs.forEach((m, index) => {
          m.visible = index === ch;
        });
        const m = designs[ch];
        const pulse = active ? 0.5 + 0.5 * wave : 0;
        const parts = m.children;
        m.position.y = 0.06 * pulse;
        if (ch === 0) {
          if (n === 0) parts[2].position.z = 0.17 + 0.18 * pulse;
          if (n === 1) parts[3].scale.setScalar(1 + 0.24 * pulse);
          if (n === 2) parts[0].position.y = 0.57 + 0.25 * pulse;
        }
        if (ch === 1 && n === 3) parts[4].scale.y = 1 + pulse * 2;
        if (ch === 2) {
          if (n === 0)
            for (let k = 2; k < 5; k++)
              parts[k].position.y =
                0.38 + (active ? 0.14 * Math.sin(t * 30 - k * 1.6) : 0);
          if (n === 1) m.rotation.z = 0.12 * pulse;
          if (n === 2)
            parts.forEach((part, k) => {
              part.position.y =
                (k % 2 ? 0.05 : -0.12) +
                Math.floor(k / 2) * (0.4 + 0.09 * pulse);
            });
          if (n === 3)
            parts.forEach((bar, k) => {
              if (k > 2 && k % 2)
                bar.scale.x = active ? 0.86 + 0.14 * Math.cos(t * 19 + k) : 1;
            });
        }
        if (ch === 3) {
          if (n === 0) parts[4].scale.setScalar(1 + 0.32 * pulse);
          if (n === 1) m.scale.setScalar(1 - 0.25 * pulse);
          if (n === 2) parts[2].position.z = 0.24 + 0.2 * pulse;
          if (n === 3)
            parts.forEach((part, k) => {
              if (k < 2) return;
              part.userData.home ??= part.position.x;
              part.position.x = part.userData.home + (active ? 0.1 * wave : 0);
            });
        }
        if (ch === 0 && n === 3)
          m.children.slice(2).forEach((bar, j) => {
            const h = [0.32, 0.51, 0.42, 0.76, 0.91][j];
            bar.scale.y = 0.8 + 0.2 * Math.sin(j + t * 21);
            bar.position.y = -0.16 + (h * bar.scale.y) / 2;
          });
        if (ch === 1 && n === 2)
          m.children.forEach(
            (bar, k) =>
              (bar.scale.y = active
                ? 0.63 + 0.4 * Math.sin(k * 2 + t * 34)
                : 0.6),
          );
        if (ch === 1 && n === 1) m.children[0].rotation.y = t * Math.PI * 2;
      });
      routes.forEach(({ start, end, dot }, k) => {
        dot.visible = k === Math.min(2, step);
        dot.position.lerpVectors(start, end, (t * 8) % 1);
      });
    },
  };
}

// An original animated example with synthetic counts, independent of client systems.
function packages(ctx, t) {
  ctx.fillStyle = "#06162b";
  ctx.fillRect(0, 0, 960, 540);
  ctx.font = "bold 37px sans-serif";
  ctx.fillStyle = "#ffe198";
  ctx.fillText("PACKAGE COUNTER", 36, 70);
  ctx.fillStyle = "#c0ddff";
  ctx.font = "bold 26px sans-serif";
  ctx.fillText("SIMULATION", 720, 68);
  ctx.fillStyle = "#204065";
  ctx.fillRect(0, 139, 960, 245);
  for (let n = 0; n < 20; n++) {
    ctx.fillStyle = "#33557c";
    ctx.fillRect(n * 54 + ((t * 1080) % 54) - 54, 150, 40, 224);
  }
  const travel = t * 1080;
  for (let n = -3; n < 4; n++) {
    const x = travel + n * 360 - 95;
    ctx.fillStyle = "#dd9d4e";
    ctx.fillRect(x - 78, 189, 156, 145);
    ctx.fillStyle = "#fbd394";
    ctx.fillRect(x - 78, 245, 156, 32);
    ctx.strokeStyle = x < 480 ? "#ffe082" : "#5deed5";
    ctx.lineWidth = 5;
    ctx.strokeRect(x - 92, 175, 184, 173);
  }
  ctx.fillStyle = "#64f8e0";
  ctx.fillRect(477, 106, 6, 312);
  ctx.font = "bold 41px sans-serif";
  ctx.fillText(
    "Counted   " + Math.max(0, Math.floor((travel + 145) / 360)),
    36,
    488,
  );
}
export function studio(el, sources, refresh, display) {
  let targetX = 0,
    targetY = 0,
    last = 0;
  let x = 0,
    y = 0;
  function aim(dx, dy) {
    targetX = dx;
    targetY = dy;
  }
  const captures = sources.map((src) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = refresh;
    img.dataset.src = src;
    return img;
  });
  let lastImage = null;
  function renderScreen(ctx, i, t) {
    if (i === 15) {
      packages(ctx, t);
      lastImage = null;
      el.dataset.screen = "simulation";
      return true;
    }
    const image = captures[Math.floor(i / 5)];
    if (image && !image.src) image.src = image.dataset.src;
    if (image && image.naturalWidth) {
      if (image === lastImage) return false;
      ctx.drawImage(image, 0, 0, 960, 540);
      lastImage = image;
      el.dataset.screen = image.getAttribute("src");
    } else {
      ctx.fillStyle = "#0a2040";
      ctx.fillRect(0, 0, 960, 540);
      lastImage = null;
      el.dataset.screen = "loading";
    }
    return true;
  }
  function release() {
    for (const img of captures) img.onload = null;
  }

  let width = 0,
    height = 0,
    screenWidth = 0;
  function measure() {
    width = el.clientWidth;
    height = el.parentElement.clientHeight;
    screenWidth = width < 480 ? 480 : 1024;
    display.style.width = screenWidth + "px";
    display.style.height = (screenWidth * 9) / 16 + "px";
  }
  measure();
  const surface = document.createElement("canvas");
  surface.width = 960;
  surface.height = 540;
  const c = surface.getContext("2d");
  if (!el.getContext("webgl2", { alpha: true, antialias: true })) {
    el.width = 960;
    el.height = 540;
    const fallback = el.getContext("2d");
    return {
      aim,
      measure,
      draw(i, t) {
        display.style.visibility = i % 5 === 0 && i < 15 ? "visible" : "hidden";
        display.style.transform =
          "translateY(" +
          (height * 0.49 - (width * 9) / 32) +
          "px) scale(" +
          width / screenWidth +
          ")";
        if (i % 5 === 0) renderScreen(fallback, i, t);
        else {
          fallback.clearRect(0, 0, 960, 540);
          lastImage = null;
          fallback.font = "bold 92px sans-serif";
          fallback.textAlign = "center";
          for (let k = 0; k < 4; k++) {
            fallback.fillStyle = k === (i % 5) - 1 ? "#ffda81" : "#87c6ff";
            fallback.fillText(
              String(k + 1),
              [240, 720, 720, 240][k],
              k < 2 ? 154 : 424,
            );
          }
        }
      },
      dispose: release,
    };
  }
  const renderer = new T.WebGLRenderer({
    canvas: el,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(
    innerWidth < 700 ? 720 : 1200,
    innerWidth < 700 ? 480 : 800,
    false,
  );
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1.5, 0.1, 40);
  camera.position.set(0, 1.35, 10.3);
  camera.lookAt(0, 0, 0);
  const rig = new T.Group();
  scene.add(rig);
  const panel = new T.Group();
  rig.add(panel);
  panel.position.set(0, -1.86, -0.6);
  const metal = new T.MeshStandardMaterial({
      color: 0x80b4ff,
      metalness: 0.38,
      roughness: 0.25,
    }),
    dark = new T.MeshStandardMaterial({ color: 0x101e3c }),
    gold = new T.MeshStandardMaterial({ color: 0xfcbc4c, metalness: 0.28 });
  function part(parent, w, h, d, r, material, x, y, z) {
    const mesh = new T.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), material);
    parent.add(mesh);
    mesh.position.set(x, y, z);
    return mesh;
  }
  part(panel, 7.22, 4.23, 0.22, 0.11, metal, 0, 2.12, 0);
  part(panel, 7.14, 4.15, 0.09, 0.04, dark, 0, 2.12, 0.1);
  const texture = new T.CanvasTexture(surface);
  texture.colorSpace = T.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = T.LinearFilter;
  const screen = new T.Mesh(
    new T.PlaneGeometry(6.9, 3.88),
    new T.MeshBasicMaterial({ map: texture }),
  );
  screen.position.set(0, 2.1, 0.155);
  panel.add(screen);
  part(rig, 7.26, 0.19, 3.05, 0.09, metal, 0, -1.94, 0.8);
  part(rig, 6.42, 0.04, 1.48, 0.02, dark, 0, -1.83, 0.45);
  part(rig, 2, 0.04, 0.78, 0.02, dark, 0, -1.84, 1.72);
  const keys = new T.InstancedMesh(
      new RoundedBoxGeometry(0.4, 0.06, 0.27, 1, 0.025),
      metal,
      56,
    ),
    matrix = new T.Matrix4();
  for (let k = 0; k < 56; k++)
    keys.setMatrixAt(
      k,
      matrix.makeTranslation(
        ((k % 14) - 6.5) * 0.45,
        -1.786,
        Math.floor(k / 14) * 0.35 - 0.09,
      ),
    );
  rig.add(keys);
  part(rig, 0.92, 0.055, 0.04, 0.02, gold, 0, -1.94, 2.33);
  const light = new T.DirectionalLight(0xffffff, 3.1);
  light.position.set(-3, 6, 4);
  scene.add(light, new T.HemisphereLight(0xe6f6ff, 0x3c64be, 2));
  const rim = new T.DirectionalLight(0xffd794, 3);
  rim.position.set(5, 2, -2);
  scene.add(rim);
  // Map CSS pixels through the actual screen mesh and camera, including the hinge.
  const projection = new T.Matrix4(),
    local = new T.Matrix4();
  function alignDisplay() {
    local.set(
      6.9 / screenWidth,
      0,
      0,
      -3.45,
      0,
      -3.88 / ((screenWidth * 9) / 16),
      0,
      1.94,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
    );
    projection
      .set(
        width / 2,
        0,
        0,
        width / 2,
        0,
        -width / 3,
        0,
        height * 0.49,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
      )
      .multiply(camera.projectionMatrix)
      .multiply(camera.matrixWorldInverse)
      .multiply(screen.matrixWorld)
      .multiply(local);
    const m = projection.elements;
    // Flatten depth into the page while retaining perspective division.
    m[2] = m[6] = m[14] = 0;
    projection.multiplyScalar(1 / m[15]);
    display.style.transform = "matrix3d(" + m.join(",") + ")";
  }
  const graph = architecture(scene, part, metal, dark, gold);
  function smooth(x) {
    const u = Math.min(1, Math.max(0, x));
    return u * u * (3 - 2 * u);
  }
  return {
    aim,
    measure,
    draw(i, t, still) {
      if (still) aim(0, 0);
      const now = performance.now(),
        ease = still ? 1 : 1 - Math.exp(-(now - last) / 68);
      last = now;
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      const step = i % 5,
        ch = Math.floor(i / 5);
      rig.visible = step === 0;
      graph.root.visible = !rig.visible;
      if (step === 0) {
        if (renderScreen(c, i, t)) texture.needsUpdate = true;
        el.dataset.phase = "screenshot";
        const close = still ? 0 : smooth((t - 0.825) / 0.115);
        const drop = still ? 0 : smooth((t - 0.94) / 0.06);
        const opening = still || ch === 0 ? 1 : smooth(t / 0.075);
        // The hinge rotates toward the keyboard. Match the base depth to the lid as it folds.
        panel.rotation.x = -0.1 + 1.67 * close;
        panel.position.y = -1.86 + 0.32 * close;
        panel.scale.y = 1 - 0.279 * close;
        rig.rotation.y = 0.22 * Math.cos(t * Math.PI * 2.5) + x * 0.62;
        rig.rotation.x = 0.1 * close + y * 0.32;
        rig.position.y =
          0.09 * Math.sin(t * Math.PI * 4) +
          0.68 * close -
          3.6 * drop -
          0.25 * (1 - opening);
        rig.scale.setScalar(0.94 + 0.045 * Math.sin(t * Math.PI) - 0.14 * drop);
        if (close > 0) el.dataset.phase = "closing";
        renderer.render(scene, camera);
        display.style.visibility =
          ch !== 3 && close < 0.12 ? "visible" : "hidden";
        if (ch !== 3 && close < 0.12) alignDisplay();
      } else {
        display.style.visibility = "hidden";
        el.dataset.phase = "architecture";
        el.dataset.screen = "stage-" + step;
        graph.root.scale.setScalar(
          still || step !== 1 ? 1 : 0.85 + 0.15 * smooth(t / 0.07),
        );
        graph.animate(ch, step - 1, t, x, y, ease);
        renderer.render(scene, graph.camera);
      }
    },
    dispose() {
      release();
      scene.traverse((o) => {
        if (o.isMesh || o.isLine) {
          o.geometry.dispose();
          o.material.dispose();
          o.dispose?.();
        }
      });
      texture.dispose();
      renderer.dispose();
    },
  };
}
