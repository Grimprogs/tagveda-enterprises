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
  renderer.setSize(420, 600, false);
  const camera = new T.OrthographicCamera(-0.63, 0.63, 0.9, -0.9, 0.01, 5);
  camera.position.set(-0.22, 0.85, 2);
  // Pose in world space so the mirrored arm rigs can share target directions.
  const bone = (name) => scene.getObjectByName("Bip01_" + name);
  const joints = [
    "R_UpperArm",
    "R_Forearm",
    "R_Hand",
    "L_UpperArm",
    "L_Forearm",
    "L_Hand",
  ].map(bone);
  const bind = joints.map((j) => j.quaternion.clone());
  const origin = new T.Vector3(),
    direction = new T.Vector3(),
    goal = new T.Vector3();
  const turn = new T.Quaternion(),
    parent = new T.Quaternion();
  function aim(j, tip, x, y, z) {
    j.getWorldPosition(origin);
    tip.getWorldPosition(direction).sub(origin).normalize();
    turn.setFromUnitVectors(direction, goal.set(x, y, z).normalize());
    j.parent.getWorldQuaternion(parent);
    j.quaternion.premultiply(
      parent.clone().invert().multiply(turn).multiply(parent),
    );
  }
  const right = bone("R_Finger2"),
    left = bone("L_Finger2");
  function pose(t, talking) {
    const raise = talking ? 0.65 + 0.35 * Math.sin(t * 2.7) : 0.3;
    const [arm, fore, hand, other, elbow, wrist] = joints;
    joints.forEach((joint, i) => joint.quaternion.copy(bind[i]));
    aim(arm, fore, -0.57, -0.91 + 0.55 * raise, 0.19);
    aim(fore, hand, -0.86, 0.15 + 0.78 * raise, 0.42);
    aim(hand, right, -1, 0.18 + 0.52 * raise, 0.12);
    aim(other, elbow, 0.13, -1, 0.04);
    aim(elbow, wrist, -0.09, -1, 0.24);
    aim(wrist, left, -0.14, -1, 0.1);
  }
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
      scene.rotation.y = -0.26 + 0.06 * Math.sin(t * 2);
      pose(t, talking);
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
