import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Draw an example session onto the laptop display. All state follows the playhead.
function display(c, i, t) {
  const navy = "#081935",
    blue = "#235bb5",
    mint = "#72f0cc",
    gold = "#ffda79",
    white = "#f5faff",
    light = "#b3d8ff";
  const box = (x, y, w, h, r, color) => {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  const text = (s, x, y, size = 32, color = white) => {
    c.fillStyle = color;
    c.font = "bold " + size + "px Arial,sans-serif";
    c.fillText(s, x, y);
  };
  const line = (pts, width, color) => {
    c.beginPath();
    for (const [x, y] of pts) c.lineTo(x, y);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.stroke();
  };
  const dot = (x, y, r, color) => box(x - r, y - r, r * 2, r * 2, r, color);
  const person = (x, y) => {
    box(x - 65, y + 38, 130, 104, [58, 58, 8, 8], blue);
    dot(x, y, 47, "#ae673f");
    box(x - 47, y - 54, 94, 44, [40, 40, 5, 5], navy);
    dot(x - 16, y, 4, navy);
    dot(x + 16, y, 4, navy);
    line(
      [
        [x - 9, y + 19],
        [x, y + 22],
        [x + 9, y + 19],
      ],
      3,
      white,
    );
  };
  const p = Math.min(1, t * 1.7),
    step = i % 4,
    n = i >> 2;
  box(0, 0, 960, 540, 0, navy);
  box(0, 0, 960, 86, 0, "#163664");
  dot(44, 44, 10, mint);
  text(["DevInterview.AI", "ZTasks", "ZeexAI", "Builder ID"][n], 72, 56, 38);
  text("DEMO   /   0" + (step + 1), 715, 54, 27, gold);
  if (n === 0) {
    text(
      ["Choose a topic", "Listening…", "Code editor", "Voice reconnected"][
        step
      ],
      48,
      160,
      41,
    );
    if (step < 2) {
      for (let a = 0; a < 47; a++) {
        const h =
          10 +
          Math.sin((a / 46) * Math.PI) *
            Math.abs(Math.sin(a * 5 + t * 30)) *
            94;
        box(55 + a * 18, 303 - h, 10, h * 2, 5, a % 4 === 0 ? gold : mint);
      }
      box(48, 425, 858, 80, 18, blue);
      text(
        step
          ? "How do you reverse a list?"
          : "Data structures      /      Start interview   →",
        80,
        478,
        37,
      );
    } else if (step === 2) {
      [
        "function reverse(list) {",
        "    return [...list].reverse()",
        "}",
      ].forEach((s, k) =>
        text(
          s.slice(0, Math.max(0, Math.floor(t * 85 - k * 25))),
          66,
          252 + 76 * k,
          40,
          k === 1 ? mint : gold,
        ),
      );
      text("●   Voice session active", 60, 484, 30, light);
    } else {
      ["Primary service", "Backup service"].forEach((s, k) => {
        box(45, 210 + 150 * k, 865, 122, 20, k ? blue : "#172f52");
        text(s, 80, 286 + 150 * k, 38);
        text(
          k ? (p < 0.6 ? "Linking…" : "Online") : "Offline",
          680,
          286 + 150 * k,
          36,
          k ? mint : gold,
        );
      });
    }
  } else if (n === 1) {
    text(
      ["Assign a task", "Work in progress", "Manager review", "Team overview"][
        step
      ],
      45,
      161,
      44,
    );
    if (step === 3) {
      ["Approved", "In review", "Overdue"].forEach((s, j) => {
        text(s, 54, 255 + j * 104, 34);
        box(288, 222 + j * 104, 605, 38, 16, "#1b385f");
        box(
          288,
          222 + j * 104,
          [565, 315, 112][j] * p + 2,
          38,
          16,
          [mint, light, gold][j],
        );
      });
    } else {
      box(46, 206, 862, 289, 24, white);
      text("Review the new website", 82, 281, 44, navy);
      dot(112, 347, 27, blue);
      text("A", 101, 358, 29);
      text("Asha    /    Due Friday", 160, 361, 34, navy);
      box(83, 407, 775, 20, 10, "#d4e1f9");
      box(
        83,
        407,
        775 * ([0, 0.25, 0.75][step] + p * [0.25, 0.5, 0.25][step]) + 1,
        20,
        10,
        blue,
      );
      text(
        [
          "Assigned",
          "Changes synced",
          p < 0.8 ? "Awaiting review" : "Approved",
        ][step],
        84,
        474,
        30,
        blue,
      );
    }
  } else if (n === 2) {
    box(40, 119, 880, 384, 13, "#3a6080");
    for (let a = 0; a < 7; a++) {
      box(60 + a * 122, 140, 100, 106, 2, "#7799b7");
      box(60 + a * 122, 268, 100, 178, 2, "#244564");
    }
    const x = step ? 390 : 145 + 245 * p;
    person(x, 300);
    if (step) {
      c.strokeStyle = gold;
      c.lineWidth = 6;
      c.strokeRect(x - 87, 220, 174, 240);
      box(487, 224, 398, 66, 8, gold);
      text(
        step === 3 ? "Review footage" : "Helmet missing",
        509,
        268,
        35,
        navy,
      );
    }
    if (step <= 1) box(46, 130 + t * 354, 868, 5, 2, mint);
    box(55, 134, 323, 50, 6, navy);
    text("CAM 02    /    10:42", 75, 169, 29);
    if (step === 2) text("Alert sent", 540, 370, 42);
  } else {
    text(
      ["Choose photo", "Upload queue", "Align portrait", "Badge ready"][step],
      48,
      165,
      39,
    );
    if (step === 1) {
      ["Photo 01", "Photo 02", "Photo 03"].forEach((s, j) => {
        text(s, 60, 250 + j * 100, 34);
        box(258, 217 + j * 100, 618, 38, 10, blue);
        box(
          258,
          217 + j * 100,
          615 * Math.max(0, p - 0.28 * j) + 1,
          38,
          10,
          mint,
        );
      });
    } else {
      c.save();
      c.translate(659, 315);
      c.rotate(step === 2 ? -0.5 * (1 - p) : 0);
      box(-194, -190, 388, 381, 23, step === 3 ? gold : white);
      box(-173, -168, 346, 271, 15, light);
      person(0, -50);
      text(step === 3 ? "EVENT PASS" : "Portrait", -120, 158, 36, navy);
      c.restore();
      text(["Upload", "", "Face found", "ID saved"][step], 58, 292, 46, mint);
      box(46, 354, 342, 75, 18, blue);
      text(
        ["Select frame", "", "Auto rotate", "Preview ID"][step],
        78,
        405,
        36,
      );
      if (step === 2) box(505, 170 + 229 * p, 308, 6, 2, gold);
    }
  }
}

export function studio(el, sources, refresh) {
  const captures = sources.map((src) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = refresh;
    img.src = src;
    return img;
  });
  let lastImage = null;
  function renderScreen(ctx, i, t, photos) {
    const image = photos && captures[i >> 2];
    if (image && image.naturalWidth) {
      if (image === lastImage) return false;
      ctx.drawImage(image, 0, 0, 960, 540);
      lastImage = image;
      el.dataset.screen = image.getAttribute("src");
    } else {
      display(ctx, i, t);
      lastImage = null;
      el.dataset.screen = "animation";
    }
    return true;
  }
  function release() {
    for (const img of captures) img.onload = null;
  }

  const surface = document.createElement("canvas");
  surface.width = 960;
  surface.height = 540;
  const c = surface.getContext("2d");
  if (!el.getContext("webgl2", { alpha: true, antialias: true })) {
    el.width = 960;
    el.height = 540;
    const fallback = el.getContext("2d");
    return {
      draw(i, t, photos) {
        renderScreen(fallback, i, t, photos);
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
  return {
    draw(i, t, photos) {
      if (renderScreen(c, i, t, photos)) texture.needsUpdate = true;
      const a = Math.PI * 2 * t;
      rig.rotation.y = 0.18 * Math.cos(i * 1.57 + t * 1.57);
      rig.position.y = 0.055 * Math.sin(a);
      panel.rotation.x =
        -0.11 - (i % 4 === 0 ? 0.52 * (1 - Math.min(t * 5, 1)) ** 3 : 0);
      rig.scale.setScalar(0.94 + 0.045 * Math.sin(t * Math.PI));
      renderer.render(scene, camera);
    },
    dispose() {
      release();
      scene.traverse((o) => {
        if (o.isMesh) {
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
