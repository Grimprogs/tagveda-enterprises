import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Microsoft Rocketbox Business Male 01, converted by InterviewFlowAI.
// The model and its MIT notice are served locally under /guide/.
export async function makeGuide(canvas) {
  const { scene } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync("/guide/presenter.glb");
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(300, 300, false);
  const camera = new T.OrthographicCamera(
    -0.166,
    0.166,
    0.166,
    -0.166,
    0.01,
    5,
  );
  camera.position.set(0, 1.548, 2);
  const faces = [];
  scene.traverse((m) => {
    if (!m.isMesh) return;
    m.frustumCulled = false;
    if (m.morphTargetDictionary) faces.push(m);
    m.material.roughness = 0.82;
    m.material.metalness = 0;
  });
  scene.add(new T.HemisphereLight(0xfff8ed, 0xc2d7ff, 1.45));
  const key = new T.DirectionalLight(0xfff0e0, 1.8);
  key.position.set(-2, 3, 4);
  scene.add(key);
  const rim = new T.DirectionalLight(0xbfdfff, 2.5);
  rim.position.set(2, 2, -2);
  scene.add(rim);
  const shapes = [
    "viseme_aa",
    "viseme_PP",
    "viseme_O",
    "viseme_E",
    "viseme_FF",
    "viseme_CH",
  ];
  return {
    draw(time, talking, letter) {
      const t = talking ? time : 0;
      scene.rotation.y = -0.09 + 0.04 * Math.sin(t * 3);
      const blink = Math.pow(Math.max(0, Math.cos(t * 2.2 + 3)), 75);
      const sound = /[bmp]/i.test(letter)
        ? 1
        : /[ouw]/i.test(letter)
          ? 2
          : /[ei]/i.test(letter)
            ? 3
            : /[fv]/i.test(letter)
              ? 4
              : /[sjz]/i.test(letter)
                ? 5
                : 0;
      const open =
        talking && !/[.,!?]/.test(letter) ? 0.58 + 0.36 * Math.sin(t * 22) : 0;
      for (const face of faces) {
        function set(name, value, blend = 1) {
          const i = face.morphTargetDictionary[name];
          if (i !== undefined)
            face.morphTargetInfluences[i] +=
              (value - face.morphTargetInfluences[i]) * blend;
        }
        for (const side of ["Left", "Right"]) {
          set("eyeBlink" + side, blink);
          set("mouthSmile" + side, talking ? 0.13 : 0.28);
        }
        shapes.forEach((name, i) =>
          set(name, i === sound ? open : 0, talking ? 0.46 : 1),
        );
        set("jawOpen", sound === 1 ? 0 : open * 0.18);
      }
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((node) => {
        if (node.isMesh) {
          node.geometry.dispose();
          node.material.map?.dispose();
          node.material.dispose();
          node.skeleton?.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
