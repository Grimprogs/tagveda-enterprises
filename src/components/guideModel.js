import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function makeGuide(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(220, 220, false);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(33, 1, 0.1, 30);
  camera.position.set(0, 0.07, 7.7);
  const porcelain = new T.MeshStandardMaterial({
    color: 0xf2f7ff,
    roughness: 0.32,
  });
  const gold = new T.MeshStandardMaterial({
    color: 0xffba31,
    metalness: 0.36,
    roughness: 0.29,
  });
  const navy = new T.MeshStandardMaterial({ color: 0x081b32, roughness: 0.28 });
  const glow = new T.MeshBasicMaterial({ color: 0x62eeff });
  const body = new T.Group(),
    head = new T.Group();
  scene.add(body);
  body.add(head);
  head.position.y = 0.47;
  function mesh(parent, geo, mat, x, y, z) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function oval(parent, mat, x, y, z, w, h, d) {
    const m = mesh(parent, new T.SphereGeometry(1, 32, 20), mat, x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  function box(parent, mat, x, y, z, w, h, d, r) {
    return mesh(parent, new RoundedBoxGeometry(w, h, d, 4, r), mat, x, y, z);
  }
  box(head, porcelain, 0, 0, 0, 2.68, 1.85, 1.58, 0.64);
  box(head, navy, 0, -0.025, 0.59, 2.38, 1.44, 0.72, 0.35);
  mesh(head, new T.CylinderGeometry(0.036, 0.05, 0.48), gold, 0, 1.09, 0);
  oval(head, gold, 0, 1.39, 0, 0.155, 0.155, 0.155);
  const eyes = [],
    arms = [];
  for (const side of [-1, 1]) {
    oval(head, gold, 1.34 * side, 0, 0, 0.23, 0.52, 0.46);
    eyes.push(oval(head, glow, side * 0.51, 0.045, 0.96, 0.116, 0.235, 0.036));
    oval(head, gold, side * 0.81, -0.26, 0.946, 0.095, 0.04, 0.025);
    const arm = new T.Group();
    body.add(arm);
    arms.push(arm);
    arm.position.set(side * 0.77, -0.78, 0);
    oval(arm, porcelain, 0, -0.3, 0, 0.25, 0.5, 0.28);
    oval(arm, gold, 0, -0.64, 0, 0.2, 0.19, 0.22);
  }
  const mouth = mesh(
    head,
    new T.TubeGeometry(
      new T.QuadraticBezierCurve3(
        new T.Vector3(-0.19, 0, 0),
        new T.Vector3(0, -0.19, 0),
        new T.Vector3(0.19, 0, 0),
      ),
      16,
      0.035,
      8,
      false,
    ),
    glow,
    0,
    -0.24,
    0.969,
  );
  oval(body, navy, 0, -0.56, 0, 0.52, 0.28, 0.49);
  oval(body, porcelain, 0, -1.19, 0, 0.8, 0.74, 0.65);
  oval(body, gold, 0, -1.21, 0.59, 0.27, 0.27, 0.1);
  box(body, navy, 0, -1.23, 0.695, 0.08, 0.26, 0.04, 0.016);
  box(body, navy, 0, -1.1, 0.695, 0.3, 0.065, 0.04, 0.016);
  scene.add(new T.HemisphereLight(0xf8fcff, 0x86a5ca, 1.65));
  const key = new T.DirectionalLight(0xfff3db, 2.4);
  key.position.set(-4, 5, 4);
  scene.add(key);
  const rim = new T.DirectionalLight(0x9eeaff, 3);
  rim.position.set(2, 2, -2);
  scene.add(rim);
  return {
    draw(time, talking) {
      body.rotation.y = -0.22;
      body.position.y = 0.05 * Math.sin(time * 3);
      head.rotation.z = 0.065 + 0.085 * Math.sin(time * 2.6);
      head.rotation.y = 0.12 * Math.sin(time * 2);
      eyes.forEach((eye) => (eye.scale.y = time % 3.1 > 3 ? 0.034 : 0.235));
      mouth.scale.y = talking ? 1.2 + 0.85 * Math.sin(time * 17) : 1;
      arms[0].rotation.z = -0.46;
      arms[1].rotation.z = talking ? 2.15 + 0.38 * Math.sin(time * 8) : 0.58;
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((obj) => {
        if (obj.isMesh) obj.geometry.dispose();
      });
      for (const mat of [porcelain, gold, glow, navy]) mat.dispose();
      renderer.dispose();
    },
  };
}
