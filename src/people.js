// Brick figures on the map: the person behind the page at Salem, and the teams at PSG.
// The face, the hair and the shirt follow my GitHub picture. A pose is a set of angles, as on a toy.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const clamp = THREE.MathUtils.clamp;
const ease = (k) => k * k * (3 - 2 * k);
const plastic = (color, more) => new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0, ...more });
const SKIN = plastic("#dc9c6c");
const HAIR = plastic("#15131f");
const BLUE = plastic("#3d50d8");
const PINK = plastic("#c23a8e");
const GREY = plastic("#59627f");
const YELLOW = plastic("#d9a531");
const PLATE = plastic("#34457a");
// Shirt and trousers
const CLOTHES = { dance: ["#a32036", "#a32036"], sing: ["#6a48a8", "#3a4266"], play: ["#c9ccd2", "#2b4a94"], speak: ["#27346a", "#27346a"], lead: ["#1f7a74", "#3a4266"], me: ["#333a70", "#4a6cae"] };
const glow = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false });

const add = (to, geo, m, pos = [0, 0, 0], size = 1) => {
  const o = new THREE.Mesh(geo, m);
  o.position.set(...pos);
  if (Array.isArray(size)) o.scale.set(...size);
  else o.scale.setScalar(size);
  to.add(o);
  return o;
};
const dir = V(0, 0, 0);
function stretch(o, a, b, r = 1) {
  dir.subVectors(b, a);
  const l = dir.length();
  o.position.addVectors(a, b).multiplyScalar(0.5);
  o.quaternion.setFromUnitVectors(UP, dir.divideScalar(l || 1));
  o.scale.set(r, l, r);
}

// ---------- the moves ----------
// turn, lean and tip move the body. head: turn, nod, tilt. arms (a, b) and legs (l, r): [forward, out]
const STAND = { turn: [0], lean: [0], tip: [0], head: [0, 0, 0], a: [0.1, 0.12], b: [0.1, 0.12], l: [0, 0], r: [0, 0] };
const pose = (p, from = STAND) => ({ ...from, ...p });
const mirror = (p) => ({ turn: [-p.turn[0]], lean: [-p.lean[0]], tip: p.tip, head: [-p.head[0], p.head[1], -p.head[2]], a: p.b, b: p.a, l: p.r, r: p.l });
// keys: [seconds, pose]. The last key is the first pose again.
function sample(keys, t) {
  t %= keys[keys.length - 1][0];
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1][0] <= t) i++;
  const k = ease(clamp((t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]), 0, 1));
  const out = {};
  for (const n in STAND) out[n] = keys[i][1][n].map((x, j) => x + (keys[i + 1][1][n][j] - x) * k);
  return out;
}
const beats = (list, gap) => {
  let t = 0;
  return [...list, [list[0][0], 1]].flatMap(([p, n = 1, hold = 0]) => {
    const keys = hold ? [[t, p], [t + hold, p]] : [[t, p]];
    t += hold + n * gap;
    return keys;
  });
};

// Bharatanatyam: the wide half-sit, stamps, side stretches and a pose on one leg
const ARA = pose({ a: [0.5, 1.5], b: [0.5, 1.5], l: [0, 0.42], r: [0, 0.42] });
const stampA = pose({ l: [0.75, 0.42], head: [-0.4, 0, 0.1] }, ARA);
const reach = pose({ lean: [0.2], r: [0, 0.62], l: [0, 0.2], b: [0.3, 1.25], a: [0.5, 2.3], head: [0.6, 0, -0.1] }, ARA);
const heart = pose({ a: [1.35, -0.3], b: [1.35, -0.3] }, ARA);
const crown = pose({ a: [0.2, 2.75], b: [0.2, 2.75], head: [0, -0.08, 0] }, ARA);
const shiva = pose({ l: [0, 0.1], r: [1.15, -0.25], a: [1.2, 1.9], b: [1.3, -0.15], lean: [-0.08], head: [-0.3, 0, 0.1] });
const DANCE = beats([[shiva, 1.4, 1], [ARA], [stampA], [ARA], [mirror(stampA)], [ARA], [reach, 1.3, 0.2], [ARA], [mirror(reach), 1.3, 0.2], [heart], [crown, 1.4, 0.4], [heart, 1.2]], 0.5);

const sing1 = pose({ a: [1.0, 0.1], b: [1.0, 0.1], head: [0, -0.06, 0.06] });
const SING = beats([[sing1, 1, 0.3], [pose({ b: [1.1, 1.0], lean: [0.06], head: [0.25, -0.1, -0.08] }, sing1), 1, 0.4], [sing1], [pose({ a: [1.1, 1.0], lean: [-0.06], head: [-0.25, -0.1, 0.08] }, sing1), 1, 0.4], [pose({ a: [0.9, 1.9], b: [0.9, 1.9], head: [0, -0.2, 0] }), 1.2, 0.7]], 0.75);

const READY = pose({ turn: [-0.6], tip: [0.1], a: [0.8, 0.25], b: [0.9, 0.2], l: [0.12, 0.2], r: [-0.12, 0.2] });
const back = pose({ turn: [0.1], b: [-0.4, 1.5], a: [0.9, 0.5], tip: [0], head: [-0.5, 0, 0] }, READY);
const hit = pose({ turn: [-0.75], b: [1.0, 0.7], a: [0.2, 0.9], l: [0.6, 0.1], r: [-0.5, 0.1], tip: [0.2] }, READY);
const after = pose({ turn: [-1.05], b: [2.0, -0.2] }, hit);
const LAP = 1.7;
const SQUASH = [[0, READY], [0.42, back], [0.7, hit], [0.98, after], [1.4, READY], [LAP, READY]];

const SPEAK = pose({ a: [0.75, 0.05], b: [0.75, 0.05] });
const raise = pose({ b: [2.4, 0.75], head: [0.1, -0.08, 0] }, SPEAK);
const point = pose({ a: [1.4, 0.35], b: [0.9, 0.1], head: [-0.4, 0, 0.04] }, SPEAK);
const TALK = beats([[raise, 1, 1.6], [SPEAK], [point, 1, 0.5], [pose({ a: [1.5, -0.1], head: [0.35, 0, 0] }, point), 1, 0.4], [SPEAK]], 0.7);

const LEAD = beats([[pose({ b: [2.5, 0.35], head: [0.1, -0.05, 0] }), 0.5], [pose({ b: [2.5, 0.75], head: [0.1, -0.05, 0] }), 0.5], [pose({ b: [2.5, 0.35] }), 0.9], [pose({ a: [0.9, 0.5], b: [0.9, 0.5], head: [-0.3, 0, 0] }), 1.2, 0.8], [pose({ a: [0.4, 0.2], b: [1.2, 0.4], head: [0.3, 0, 0] }), 1.2, 0.8]], 0.7);

const hold = pose({ a: [1.0, 0.5], b: [1.0, 0.5], head: [0, 0.1, 0] });
const HOLD = beats([[hold, 2], [pose({ a: [1.15, 0.6], head: [0.25, 0.08, 0.05] }, hold), 2]], 1);
const LOOK = beats([[pose({ head: [-0.45, 0.16, 0], a: [0.5, 0.15] }), 2.4], [pose({ head: [0.45, 0.16, 0], b: [0.5, 0.15] }), 2.4]], 1);
const WONDER = beats([[pose({ a: [1.7, 0.6], b: [1.7, 0.6], head: [0, -0.16, 0] }), 2], [pose({ a: [2.0, 0.7], b: [2.0, 0.7], head: [0.15, -0.18, 0.04] }), 2]], 1);

// ---------- one figure ----------
const print = (w, h, draw) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"));
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return plastic("#ffffff", { map, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 });
};
const face = (singing) =>
  print(512, 448, (x) => {
    x.lineCap = "round";
    for (const s of [-1, 1]) {
      const cx = 256 + s * 92;
      x.fillStyle = "#24130f";
      x.beginPath();
      x.ellipse(cx, 196, 27, 33, 0, 0, 7);
      x.fill();
      x.fillStyle = "#6b3a26";
      x.beginPath();
      x.ellipse(cx, 204, 17, 19, 0, 0, 7);
      x.fill();
      x.fillStyle = "#ffffff";
      x.beginPath();
      x.arc(cx + 9, 183, 9, 0, 7);
      x.fill();
      x.strokeStyle = "#17131f";
      x.lineWidth = 11;
      x.beginPath();
      x.moveTo(cx - s * 30, 178);
      x.quadraticCurveTo(cx, 146, cx + s * 44, 168);
      x.stroke();
      x.lineWidth = 12;
      x.beginPath();
      x.moveTo(cx - s * 34, 122);
      x.quadraticCurveTo(cx + s * 8, 96, cx + s * 46, 120);
      x.stroke();
    }
    if (singing) {
      x.fillStyle = "#5a1626";
      x.strokeStyle = "#b8365a";
      x.lineWidth = 12;
      x.beginPath();
      x.ellipse(256, 322, 34, 40, 0, 0, 7);
      x.fill();
      x.stroke();
    } else {
      x.strokeStyle = "#b8365a";
      x.lineWidth = 16;
      x.beginPath();
      x.moveTo(190, 302);
      x.quadraticCurveTo(256, 362, 322, 302);
      x.stroke();
    }
  });
// The front of the shirt, 256 wide and 256 high. The shoulders are narrower than the waist.
const shapes = (x, color, list) => {
  x.fillStyle = color;
  for (const pts of list) {
    x.beginPath();
    pts.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"](a, b));
    x.fill();
  }
};
const flip = (pts) => [pts, pts.map(([a, b]) => [256 - a, b])];
const neck = (x) => shapes(x, "#dc9c6c", [[[96, 0], [160, 0], [128, 56]]]);
const SHIRTS = {
  me: (x) => { neck(x); shapes(x, "#525a9c", flip([[88, 0], [100, 0], [130, 60], [98, 84], [74, 22]])); shapes(x, "#1d2148", [[[126, 60], [130, 60], [130, 256], [126, 256]]]); for (const y of [104, 158, 212]) shapes(x, "#8f98d8", [[[136, y], [146, y], [146, y + 10], [136, y + 10]]]); },
  dance: (x) => { neck(x); shapes(x, "#d9a531", [[[84, 0], [96, 0], [128, 56], [160, 0], [172, 0], [128, 76]], [[60, 0], [84, 0], [232, 226], [222, 246]], [[14, 226], [242, 226], [243, 246], [13, 246]]]); },
  sing: (x) => { neck(x); shapes(x, "#9477cc", [[[84, 0], [96, 0], [128, 56], [160, 0], [172, 0], [128, 76]]]); },
  play: (x) => { neck(x); shapes(x, "#2b4a94", [...flip([[84, 0], [98, 0], [128, 54], [128, 78]]), [[24, 150], [232, 150], [234, 172], [22, 172]]]); },
  speak: (x) => { shapes(x, "#d3d6de", [[[88, 0], [168, 0], [128, 150]]]); neck(x); shapes(x, "#3c4d92", flip([[70, 0], [92, 0], [128, 150], [96, 120], [60, 70]])); shapes(x, "#141b3c", [[[126, 150], [130, 150], [130, 256], [126, 256]]]); },
  lead: (x) => { shapes(x, "#d3d6de", [[[88, 0], [168, 0], [128, 130]]]); neck(x); shapes(x, "#2f9a92", flip([[70, 0], [92, 0], [128, 130], [96, 104], [60, 60]])); shapes(x, "#12504c", [[[126, 130], [130, 130], [130, 256], [126, 256]]]); shapes(x, "#d9a531", [[[176, 96], [198, 96], [198, 118], [187, 128], [176, 118]]]); },
};
const LEG = 0.5; // from the hip joint to the ground
const trapezoid = (() => {
  const s = new THREE.Shape([[-0.285, 0.015], [0.285, 0.015], [0.215, 0.485], [-0.215, 0.485]].map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(s, { depth: 0.24, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3 }).translate(0, 0, -0.12);
})();
const lathe = (list, seg, from = 0, size = Math.PI * 2) => new THREE.LatheGeometry(list.map(([r, y]) => new THREE.Vector2(r, y)), seg, from, size);

// look: which clothes. person: false for the plain people in a crowd
function figure(look, { person = true, long = true } = {}) {
  const seg = person ? 40 : 12;
  const [shirt, trousers] = CLOTHES[look].map((c) => plastic(c));
  const g = new THREE.Group();
  const body = new THREE.Group();
  const top = new THREE.Group();
  const head = new THREE.Group();
  g.add(body);
  body.add(top);
  const box = (w, h, d, r) => (person ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d));
  const ball = new THREE.SphereGeometry(1, seg / 2, seg / 3);
  const rod = new THREE.CylinderGeometry(1, 1, 1, seg);

  // The block at the hips, the shirt and the head
  add(top, box(0.6, 0.1, 0.27, 0.015), trousers, [0, 0.05, 0]);
  add(top, trapezoid, shirt, [0, 0.1, 0]);
  if (person) add(top, new THREE.PlaneGeometry(0.6, 0.48), print(256, 256, SHIRTS[look]), [0, 0.35, 0.1365]);
  add(top, rod, SKIN, [0, 0.615, 0], [0.1, 0.05, 0.1]);
  head.position.y = 0.63;
  top.add(head);
  add(head, lathe([[0.001, 0], [0.15, 0], [0.178, 0.012], [0.19, 0.045], [0.19, 0.285], [0.178, 0.318], [0.15, 0.33], [0.001, 0.33]], seg), SKIN);
  if (person) add(head, new THREE.CylinderGeometry(0.1915, 0.1915, 0.3, 40, 1, true, -0.9, 1.8), face(look === "sing"), [0, 0.165, 0]);
  else {
    for (const s of [-1, 1]) add(head, ball, HAIR, [s * 0.065, 0.185, 0.178], [0.018, 0.022, 0.012]);
    add(head, new THREE.TorusGeometry(0.06, 0.008, 4, 8, 2), HAIR, [0, 0.15, 0.18]).rotation.z = Math.PI + 0.57;
  }

  // Hair, with the blue and the pink streak
  const tied = look === "dance" || look === "play";
  const open = 0.86;
  const cap = add(head, new THREE.SphereGeometry(1, seg, 16, 0, Math.PI * 2, 0, 1.62), HAIR, [0, 0.235, -0.012], [0.222, 0.182, 0.222]);
  cap.rotation.x = -0.2;
  const low = tied || !long ? 0.09 : -0.045;
  add(head, lathe([[0.194, low], [tied || !long ? 0.21 : 0.258, low], [0.224, 0.12], [0.221, 0.26], [0.194, 0.26]], seg, open, Math.PI * 2 - open * 2), HAIR);
  if (person)
    for (const [s, m] of [[-1, BLUE], [1, PINK]]) {
      const streak = add(head, new THREE.SphereGeometry(1, 10, 16, Math.PI / 2 + s * 0.78 - 0.17, 0.34, 0, 1.62), m, cap.position.toArray(), [0.2245, 0.1845, 0.2245]);
      streak.rotation.copy(cap.rotation);
      if (!tied) add(head, new THREE.CapsuleGeometry(0.021, 0.24, 6, 12), m, [s * 0.173, 0.115, 0.142]).rotation.z = s * 0.07;
    }
  else if (long) for (const s of [-1, 1]) add(head, ball, HAIR, [s * 0.18, 0.1, 0.14], [0.024, 0.14, 0.024]);
  if (look === "dance") {
    add(head, ball, HAIR, [0, 0.25, -0.24], 0.085);
    add(head, new THREE.TorusGeometry(0.07, 0.018, 10, 32), YELLOW, [0, 0.25, -0.215]);
    add(head, ball, YELLOW, [0, 0.292, 0.187], [0.013, 0.02, 0.01]);
  }
  if (look === "dance") for (const s of [-1, 1]) add(head, ball, YELLOW, [s * 0.196, 0.1, 0.05], [0.014, 0.03, 0.02]);
  if (look === "play") add(head, new THREE.CapsuleGeometry(0.05, 0.16, 6, 14), HAIR, [0, 0.13, -0.26]).rotation.x = 0.25;

  // Arms with a fixed bend, and hands like a clip
  const arm = (s) => {
    const o = new THREE.Group();
    o.position.set(s * 0.272, 0.505, 0);
    const from = V(0, 0, 0);
    const elbow = V(s * 0.045, -0.17, 0.01);
    const wrist = V(s * 0.05, -0.29, 0.125);
    add(o, ball, shirt, [0, 0, 0], 0.078);
    stretch(add(o, rod, shirt), from, elbow, 0.076);
    add(o, ball, shirt, elbow.toArray(), 0.076);
    stretch(add(o, new THREE.CylinderGeometry(0.88, 1, 1, seg), look === "play" ? SKIN : shirt), elbow, wrist, 0.072);
    const h = new THREE.Group();
    h.position.copy(wrist);
    h.rotation.x = Math.PI / 4;
    add(h, rod, SKIN, [0, 0, 0.02], [0.04, 0.05, 0.04]).rotation.x = Math.PI / 2;
    add(h, new THREE.TorusGeometry(0.052, 0.024, person ? 12 : 5, person ? 28 : 8, Math.PI * 2 - 1.5).rotateZ(Math.PI / 2 + 0.75).rotateX(Math.PI / 2).scale(1, 1.7, 1), SKIN, [0, 0, 0.088]);
    o.add(h);
    top.add(o);
    return { o, h };
  };
  const leg = (s) => {
    const o = new THREE.Group();
    o.position.x = s * 0.151;
    add(o, rod, trousers, [0, 0, 0], [0.132, 0.288, 0.132]).rotation.z = Math.PI / 2;
    add(o, box(0.29, 0.42, 0.264, 0.015), trousers, [0, -0.21, 0]);
    add(o, box(0.29, 0.11, 0.36, 0.015), look === "dance" ? YELLOW : person ? GREY : trousers, [0, -0.445, 0.048]);
    body.add(o);
    return o;
  };
  const arms = [arm(-1), arm(1)];
  const legs = [leg(-1), leg(1)];

  if (look === "play") {
    const racket = new THREE.Group();
    racket.position.set(0, 0, 0.088);
    racket.rotation.set(1.0, 0, -0.35);
    racket.rotateY(0.9);
    add(racket, rod, GREY, [0, 0.06, 0], [0.024, 0.26, 0.024]);
    add(racket, rod, YELLOW, [0, 0.25, 0], [0.013, 0.14, 0.013]);
    add(racket, new THREE.TorusGeometry(0.115, 0.016, 10, 40), YELLOW, [0, 0.44, 0], [0.9, 1.15, 1]);
    for (let i = -2; i <= 2; i++) {
      const c = Math.sqrt(1 - (i / 3.1) ** 2);
      add(racket, rod, PLATE, [i * 0.034, 0.44, 0], [0.004, 0.25 * c, 0.004]);
      add(racket, rod, PLATE, [0, 0.44 + i * 0.043, 0], [0.004, 0.2 * c, 0.004]).rotation.z = Math.PI / 2;
    }
    arms[1].h.add(racket);
  }

  function pose(s) {
    body.rotation.y = s.turn[0];
    top.rotation.set(s.tip[0], 0, -s.lean[0]);
    head.rotation.set(s.head[1], s.head[0], s.head[2]);
    [s.a, s.b].forEach(([f, out], i) => arms[i].o.rotation.set(-f, 0, (i ? 1 : -1) * out));
    let high = 0;
    [s.l, s.r].forEach(([f, out], i) => {
      legs[i].rotation.set(-f, 0, (i ? 1 : -1) * out);
      high = Math.max(high, LEG * Math.cos(f) * Math.cos(out) + 0.13 * Math.sin(Math.abs(out)) + 0.12 * Math.sin(Math.abs(f)));
    });
    body.position.y = high;
  }
  return { g, pose, hand: arms[1].h, shirt };
}
// A person in a crowd as two shapes: the shirt, which gets its own colour, and everything else
function still(long) {
  const f = figure("me", { person: false, long });
  f.pose(pose({ a: [-0.55, 0.05], b: [-0.55, 0.05] }));
  f.g.updateMatrixWorld(true);
  const parts = [[], []];
  f.g.traverse((o) => {
    if (!o.isMesh) return;
    const geo = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
    for (const n of Object.keys(geo.attributes)) if (n !== "position" && n !== "normal") geo.deleteAttribute(n);
    const c = o.material === f.shirt ? new THREE.Color("#ffffff") : o.material.color;
    geo.setAttribute("color", new THREE.Float32BufferAttribute(Array.from({ length: geo.attributes.position.count }, () => [c.r, c.g, c.b]).flat(), 3));
    parts[+(o.material !== f.shirt)].push(geo);
  });
  return parts.map((p) => mergeGeometries(p));
}

// ---------- the stage ----------
export function makePeople(scene, renderer, calm) {
  const room3 = new THREE.PMREMGenerator(renderer);
  const env = room3.fromScene(new RoomEnvironment(), 0.03).texture;
  room3.dispose();
  const stage = new THREE.Group();
  stage.visible = false;
  scene.add(stage);
  const sun = new THREE.DirectionalLight("#fff1de", 1.5);
  sun.position.set(-3, 4, 5);
  const edge = new THREE.DirectionalLight("#8fb4ff", 1);
  edge.position.set(3, 3, -4);
  stage.add(sun, sun.target, edge, edge.target);

  // Everyone stands on a studded plate
  const studs = [new RoundedBoxGeometry(1.06, 0.07, 0.8, 3, 0.012).toNonIndexed().translate(0, -0.06, 0)];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) studs.push(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 20).toNonIndexed().translate((i - 3.5) * 0.13, -0.015, (j - 2.5) * 0.13));
  const plate = mergeGeometries(studs);
  const actor = (look, moves) => {
    const f = figure(look);
    const g = new THREE.Group();
    g.add(f.g);
    add(g, plate, PLATE);
    stage.add(g);
    return { ...f, moves, box: g, want: 0, pop: 0, x: 0, goX: 0, t: 0 };
  };
  const cast = { dance: actor("dance", DANCE), sing: actor("sing", SING), play: actor("play", SQUASH), speak: actor("speak", TALK), lead: actor("lead", LEAD), me: actor("me", HOLD) };
  const all = Object.values(cast);
  const line = new THREE.CylinderGeometry(1, 1, 1, 12);
  const dot = new THREE.SphereGeometry(1, 20, 14);

  // Singing: a microphone on a stand, and notes that float up
  add(cast.sing.box, line, GREY, [0, 0.02, 0.36], [0.13, 0.03, 0.13]);
  add(cast.sing.box, line, GREY, [0, 0.5, 0.36], [0.013, 0.96, 0.013]);
  const mic = add(cast.sing.box, line, HAIR, [0, 1.0, 0.33], [0.028, 0.13, 0.028]);
  mic.rotation.x = -0.6;
  add(cast.sing.box, dot, GREY, [0, 1.065, 0.285], 0.045);
  const notes = ["#6f86e8", "#d9a531", "#cf5aa4", "#6f86e8", "#d9a531", "#cf5aa4"].map((c, i) => {
    const n = new THREE.Group();
    const m = plastic(c);
    add(n, dot, m, [0, 0, 0], [0.05, 0.038, 0.03]).rotation.z = 0.4;
    add(n, line, m, [0.042, 0.1, 0], [0.009, 0.2, 0.009]);
    if (i % 2) add(n, new RoundedBoxGeometry(0.075, 0.03, 0.018, 2, 0.006), m, [0.076, 0.185, 0]).rotation.z = -0.5;
    else {
      add(n, dot, m, [0.15, 0, 0], [0.05, 0.038, 0.03]).rotation.z = 0.4;
      add(n, line, m, [0.192, 0.1, 0], [0.009, 0.2, 0.009]);
      add(n, new RoundedBoxGeometry(0.168, 0.034, 0.02, 2, 0.006), m, [0.117, 0.195, 0]);
    }
    cast.sing.box.add(n);
    return n;
  });

  // Squash: the front wall of the court and the ball
  const court = new THREE.Group();
  const wall = add(court, new THREE.PlaneGeometry(1.7, 1.7), glow("#9db7e8", 0.03), [-1.3, 0.85, 0.1]);
  wall.rotation.y = 0.95;
  for (const y of [0.42, 0.98, 1.7, 0]) add(wall, line, glow("#cdd9f5", 0.5), [0, y - 0.85, 0], [0.005, 1.7, 0.005]).rotation.z = Math.PI / 2;
  for (const x of [-0.85, 0.85]) add(wall, line, glow("#cdd9f5", 0.5), [x, 0, 0], [0.005, 1.7, 0.005]);
  cast.play.box.add(court);
  const shot = add(court, dot, YELLOW, [0, 0, 0], 0.035);
  const A = V(0.3, 0.75, 0.75);
  const B = V(-1.25, 1.12, 0.12);
  const C = V(-0.35, 0.03, 0.7);
  const path = (t, out) => {
    const k = (((t - 0.7) % LAP) + LAP) % LAP;
    const [a, b, s, lift] = k < 0.32 ? [A, B, k / 0.32, 0.06] : k < 0.85 ? [B, C, (k - 0.32) / 0.53, 0.24] : [C, A, (k - 0.85) / (LAP - 0.85), 0.42];
    out.lerpVectors(a, b, s);
    out.y += Math.sin(s * Math.PI) * lift;
  };

  // A lectern made of bricks, and a placard
  const desk = new THREE.Group();
  [["#8a93ad", 0.09], ["#5b77b8", 0.27], ["#5b77b8", 0.45]].forEach(([c, y]) => add(desk, new RoundedBoxGeometry(0.5, 0.176, 0.24, 3, 0.01), plastic(c), [0, y, 0.5]));
  add(desk, new RoundedBoxGeometry(0.62, 0.05, 0.32, 3, 0.012), plastic("#8a93ad"), [0, 0.57, 0.49]).rotation.x = 0.14;
  cast.speak.box.add(desk);
  const card = new THREE.Group();
  add(card, line, GREY, [0, 0.06, 0], [0.012, 0.24, 0.012]);
  add(card, new RoundedBoxGeometry(0.4, 0.17, 0.025, 3, 0.01), plastic("#c9ccd2"), [0, 0.25, 0]);
  add(card, new THREE.PlaneGeometry(0.38, 0.15), print(380, 150, (x) => { x.fillStyle = "#27346a"; x.font = "700 104px 'Segoe UI', Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MUN", 190, 80); }), [0, 0.25, 0.014]);
  cast.speak.box.add(card);

  // The people behind the student leader: a school, seven teams of a club, and an event hall
  const SHADES = ["#6d3540", "#2f556f", "#48633f", "#7a6136", "#4f4372", "#676b78"].map((c) => new THREE.Color(c));
  const crowd = new THREE.Group();
  const crowds = [still(true), still(false)].map((pair) => pair.map((geo, i) => {
    const m = new THREE.InstancedMesh(geo, plastic("#e6e6ea", { vertexColors: true, roughness: 0.7 }), 48);
    m.frustumCulled = false;
    if (!i) for (let j = 0; j < 48; j++) m.setColorAt(j, SHADES[(j * 5 + (j >> 2)) % 6]);
    crowd.add(m);
    return m;
  }));
  stage.add(crowd);
  const rows = (list) => list.flatMap(([n, r, z, w]) => Array.from({ length: n }, (_, i) => { const a = (n > 1 ? i / (n - 1) - 0.5 : 0) * w; return [Math.sin(a) * r, z - Math.cos(a) * 0.35 * r + 0.35 * r - Math.abs(a) * -0.2]; }));
  const PLACES = {
    school: rows([[9, 2.1, -0.75, 1.9], [11, 2.3, -1.15, 1.95], [13, 2.5, -1.55, 2], [15, 2.7, -1.95, 2.05], [17, 2.9, -2.35, 2.1]]),
    // 40 people in 7 teams
    teams: Array.from({ length: 7 }, (_, i) => { const a = (i / 6 - 0.5) * 2.5; const c = [Math.sin(a) * 1.75, -1.55 + (1 - Math.cos(a)) * 1.3]; const n = i % 7 < 5 ? 6 : 5; return Array.from({ length: n }, (_, j) => { const b = (j / n) * 6.283 + i; return [c[0] + Math.sin(b) * 0.2, c[1] + Math.cos(b) * 0.2]; }); }).flat(),
    hall: rows([[13, 2.3, -0.75, 2], [15, 2.4, -1.05, 2.05], [17, 2.5, -1.35, 2.1], [17, 2.6, -1.65, 2.1], [17, 2.7, -1.95, 2.1], [17, 2.8, -2.25, 2.1]]),
  };
  let people = null;
  let grown = 0;
  const m4 = new THREE.Matrix4();
  const turnQ = new THREE.Quaternion();
  function gather(name) {
    if (name) {
      if (name !== people) grown = 0;
      people = name;
    }
    crowd.userData.want = !!name;
  }
  function drawCrowd(dt) {
    grown = calm ? +!!crowd.userData.want : clamp(grown + (crowd.userData.want ? dt / 2 : -dt / 0.5), 0, 1);
    crowd.visible = grown > 0 && !!people;
    if (!crowd.visible) return;
    const list = PLACES[people];
    const total = Math.min(96, list.length);
    crowds.forEach((pair, n) => pair.forEach((m) => (m.count = (total + 1 - n) >> 1)));
    for (let i = 0; i < total; i++) {
      const [x, z] = list[i];
      const k = ease(clamp(grown * 2 - (Math.hypot(x, z) / 3.4), 0, 1));
      const s = Math.max(0.001, k * (0.82 + ((i * 37) % 11) * 0.011));
      m4.compose(V(x, 0, z), turnQ.setFromAxisAngle(UP, -x * 0.12 + (((i * 53) % 7) - 3) * 0.05), V(s, s, s));
      for (const m of crowds[i % 2]) m.setMatrixAt(i >> 1, m4);
    }
    for (const m of crowds.flat()) m.instanceMatrix.needsUpdate = true;
  }

  // The story, part one: a model of the solar system
  const orrery = new THREE.Group();
  orrery.position.set(0, 0.84, 0.5);
  orrery.rotation.x = 0.3;
  stage.add(orrery);
  add(orrery, dot, new THREE.MeshBasicMaterial({ color: "#ffd48a" }), [0, 0, 0], 0.085);
  const planets = [[0.12, 0.009, 4.1, "#9a8f84"], [0.18, 0.015, 3.0, "#d9b27a"], [0.25, 0.016, 2.5, "#5f8fc9"], [0.32, 0.012, 2.0, "#b8623f"], [0.45, 0.036, 1.1, "#c9a27a"], [0.58, 0.03, 0.8, "#dcc08a"], [0.7, 0.021, 0.56, "#9cc3cc"], [0.82, 0.02, 0.45, "#5a79c4"]].map(([r, s, v, c], i) => {
    add(orrery, new THREE.TorusGeometry(r, 0.003, 6, 120), glow("#e2b566", 0.55)).rotation.x = Math.PI / 2;
    const o = add(orrery, dot, new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.35 }), [r, 0, 0], s * 1.7);
    if (i === 5) add(o, new THREE.RingGeometry(1.4, 2.1, 48), new THREE.MeshBasicMaterial({ color: "#c9ab74", side: THREE.DoubleSide })).rotation.x = 1.2;
    return { o, r, v, a: i * 2.1 };
  });
  // Part two: small savings
  const coins = [];
  const coin = new THREE.CylinderGeometry(0.085, 0.085, 0.032, 36);
  [2, 4, 3, 6, 5, 8, 11].forEach((n, i) => {
    const a = (i / 6 - 0.5) * 2.3;
    for (let j = 0; j < n; j++) coins.push({ o: add(stage, coin, YELLOW, [(i - 3) * 0.3 + Math.sin(j * 5 + i) * 0.006, 0, 0.62]), y: -0.07 + j * 0.036, at: i * 0.12 + j * 0.13 });
  });
  // Part three: a network
  const web = new THREE.Group();
  const layers = [4, 6, 6, 3].map((n, j) => Array.from({ length: n }, (_, i) => V((i - (n - 1) / 2) * 0.29, 1.86 + j * 0.2, Math.sin(i * 2 + j) * 0.1 - 0.05)));
  const nodes = layers.flatMap((row, j) => row.map((n) => ({ j, o: add(web, dot, YELLOW, n.toArray(), 0.001) })));
  const links = [];
  for (let j = 0; j < 3; j++) for (const a of layers[j]) for (const b of layers[j + 1]) {
    const l = add(web, line, glow("#aebfe6", 0));
    stretch(l, a, b, 0.0022);
    links.push({ l, a, b, j, dot: (links.length % 4 === 0) && add(web, dot, glow("#ffe2a8", 0), [0, 0, 0], 0.008), off: (links.length * 0.37) % 1 });
  }
  stage.add(web);
  const show = { orrery: [0, 0], coins: [0, 0], web: [0, 0] }; // [now, goal]

  for (const o of [stage]) o.traverse((n) => { for (const m of [n.material].flat()) if (m?.isMeshStandardMaterial) { m.envMap = env; m.envMapIntensity = 0.55; } });

  // ---------- the sequences ----------
  let act = null;
  let clock = 0;
  function put(names, gap = 0, width = 1.9, height = 1.95) {
    all.forEach((c) => (c.want = 0));
    names.forEach((n, i) => {
      const c = cast[n];
      c.want = 1;
      c.goX = (i - (names.length - 1) / 2) * gap;
      if (c.pop === 0) {
        c.x = c.goX;
        c.t = 0;
      }
    });
    act.width = width;
    act.height = height;
    act.alone = names.length === 1;
  }
  const only = (name) => { for (const n in show) show[n][1] = n === name ? 1 : 0; };
  const mine = (moves) => { cast.me.moves = moves; cast.me.t = 0; };
  // Each entry: how long it lasts, and what happens
  const LISTS = {
    home: (say) => [
      [8.6, () => (put(["dance"], 0, 2.1), say("Bharatanatyam", "I started at five. 17 years later, I am a professional dancer."))],
      [6.4, () => (put(["sing"], 0, 2.1), say("Singing", "I sing, too."))],
      [6, () => (put(["play"], 0, 3), say("Squash", "Read the shot, then move."))],
      [7, () => (put(["speak"], 0, 1.9), say("Model United Nations", "35+ conferences. Secretary General of VVMUN 2022, with 250 delegates."))],
      [7.4, () => (put(["lead"], 0, 4.4, 2.1), gather("school"), say("Student Body President", "Emerald Valley Public School, Salem. Elected from 2,000+ students."))],
      [0, () => (gather(), put(["dance", "sing", "play", "speak", "lead"], 1.22, 6.4))],
    ],
    story: (say) => [
      [5.4, () => (put(["me"], 0, 2.4, 2.2), mine(HOLD), only("orrery"), say("In sixth grade, we were asked to draw the solar system. I built one."))],
      [5.6, () => say("My teacher said, “You think beyond conventional boundaries; you will be a leader one day.”")],
      [6.4, () => (mine(LOOK), only("coins"), say("At my parents' office, I saw how small money decisions change people's lives."))],
      [5.6, () => (put(["me"], 0, 2.4, 2.95), mine(WONDER), only("web"), say("I wanted solutions that could reach everyone. That is what drew me to AI."))],
      [0, () => {}],
    ],
    lead: (say) => [
      [6.6, () => (put(["lead"], 0, 4.4, 2.1), gather("teams"), say("The Eye, cybersecurity club", "Co-Director. 7 teams, 40 people."))],
      [6.6, () => (gather("hall"), say("Entrepreneur Club", "Event Head of e-Nxt, a three-day event with 600+ participants."))],
      [0, () => {}],
    ],
  };
  function run() {
    const [time, start] = act.list[act.i++];
    act.left = time;
    start();
    if (act.i === act.list.length) {
      act.over = true;
      act.say("");
      act.done();
    }
  }
  function play(id, say, done) {
    const keep = act && act.id === "home" && id === "story";
    act = { id, i: 0, left: 0, width: 2, height: 2, say, done, list: LISTS[id](say) };
    if (!keep) {
      all.forEach((c) => (c.pop = c.want = 0));
      grown = 0;
    }
    gather();
    for (const n in show) show[n][0] = show[n][1] = 0;
    unit = 0;
    stage.visible = true;
    if (calm) while (!act.over) run();
    else run();
  }
  // Next goes to the next part of a running sequence
  function skip() {
    if (!act || act.over || act.gone) return false;
    run();
    return true;
  }
  function stop() {
    if (!act) return;
    act.gone = true;
    all.forEach((c) => (c.want = 0));
    gather();
    only();
  }

  const spot = V(0, 0, 0);
  let unit = 0;
  // ground: the point on the map. room: the free width and height on the screen, as shares of the height
  function frame(dt, camera, ground, room) {
    if (!act) return;
    if (!calm) clock += dt;
    if (!act.over && !act.gone && (act.left -= dt) <= 0) run();
    if (act.gone && all.every((c) => c.pop === 0) && !crowd.visible) {
      act = null;
      stage.visible = false;
      return;
    }
    // Stand in front of the map and face the camera
    spot.subVectors(ground, camera.position).multiplyScalar(0.5);
    const far = spot.length();
    stage.position.copy(camera.position).add(spot);
    stage.quaternion.copy(camera.quaternion);
    stage.rotateX(0.15);
    const goal = Math.min(room.h / act.height, room.w / act.width) * 2 * far * Math.tan((16 * Math.PI) / 180);
    unit = unit && !calm ? unit + (goal - unit) * Math.min(1, dt * 3.5) : goal;
    stage.scale.setScalar(unit);

    for (const c of all) {
      c.pop = calm ? c.want : clamp(c.pop + (c.want ? dt / 0.9 : -dt / 0.4), 0, 1);
      c.box.visible = c.pop > 0.01;
      if (!c.box.visible) continue;
      c.x = calm ? c.goX : c.x + (c.goX - c.x) * Math.min(1, dt * 4);
      const k = ease(c.pop);
      c.box.position.set(c.x, 0, 0);
      c.box.scale.setScalar(Math.max(0.01, 0.8 + 0.2 * k) * (c.pop < 0.15 ? c.pop / 0.15 : 1));
      c.box.rotation.y = (1 - k) * -1.1;
      if (!calm) c.t += dt;
      c.pose(sample(c.moves, c.t));
    }
    court.visible = act.alone && !calm;
    if (court.visible) path(cast.play.t, shot.position);
    notes.forEach((n, i) => {
      const k = calm ? 0.3 + (i % 3) * 0.2 : (cast.sing.t * 0.22 + i / notes.length) % 1;
      const s = i % 2 ? 1 : -1;
      n.position.set(s * (0.36 + k * 0.3 + Math.sin(k * 7 + i) * 0.05), 1.0 + k * 0.75, 0.15);
      n.scale.setScalar(Math.max(0.001, Math.min(1, k * 6, (1 - k) * 5)));
      n.visible = !calm || i < 3;
    });
    cast.speak.box.updateMatrixWorld(true);
    card.position.setFromMatrixPosition(cast.speak.hand.matrixWorld);
    cast.speak.box.worldToLocal(card.position);
    card.position.z += 0.06;
    card.position.x += 0.02;
    drawCrowd(dt);

    for (const n in show) show[n][0] = calm ? show[n][1] : clamp(show[n][0] + (show[n][1] ? dt / 1.6 : -dt / 0.5), 0, 1);
    orrery.visible = show.orrery[0] > 0;
    if (orrery.visible) {
      orrery.scale.setScalar(Math.max(0.01, ease(show.orrery[0])));
      for (const { o, r, v, a } of planets) o.position.set(Math.cos(a + clock * v * 0.5) * r, 0, Math.sin(a + clock * v * 0.5) * r);
    }
    act.coin = show.coins[1] ? (act.coin || 0) + dt : act.coin || 0;
    for (const { o, y, at } of coins) {
      const k = clamp((act.coin - at) / 0.35, 0, 1);
      o.visible = k > 0 && show.coins[0] > 0;
      o.position.y = y + (1 - k) ** 2 * 0.5;
      o.scale.setScalar(Math.max(0.01, show.coins[1] ? 1 : show.coins[0]));
    }
    const net = show.web[0];
    web.visible = net > 0;
    if (web.visible) {
      for (const { j, o } of nodes) o.scale.setScalar(Math.max(0.001, 0.034 * ease(clamp(net * 2.2 - j * 0.35, 0, 1))));
      for (const { l, a, b, j, dot: d, off } of links) {
        l.material.opacity = 0.32 * clamp(net * 2.2 - j * 0.35 - 0.2, 0, 1);
        if (!d) continue;
        const k = (clock * 0.4 + off) % 1;
        d.position.lerpVectors(a, b, k);
        d.material.opacity = calm ? 0 : net * Math.sin(k * Math.PI);
      }
    }
  }
  return { play, stop, skip, frame };
}
