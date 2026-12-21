// Bronze figures on the map: the people behind the page at Salem, and the teams at PSG.
// A pose is a set of points (hips, hands, feet). The arms and legs bend by themselves to reach them.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;
const ease = (k) => k * k * (3 - 2 * k);
const metal = (color, roughness, more) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.95, ...more });
const BRONZE = metal("#a8744a", 0.5, { metalness: 0.45 });
const DARK = metal("#1a1718", 0.55, { metalness: 0.2 });
const silk = (color, roughness = 0.75) => metal(color, roughness, { metalness: 0.08, side: THREE.DoubleSide });
const CLOTHES = { dance: silk("#6d1526", 0.42), play: silk("#c9c3b6"), suit: silk("#2b3a66"), plain: silk("#b3a68f"), lead: silk("#5c2434") };
const GOLD = metal("#e2b566", 0.24);
const STONE = metal("#2a3044", 0.45, { metalness: 0.6 });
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
// The middle joint of a limb that goes from a to b and bends towards the pole
function bend(a, b, l1, l2, pole) {
  const d = b.clone().sub(a);
  const l = clamp(d.length(), 0.05, (l1 + l2) * 0.998);
  d.normalize();
  b.copy(a).addScaledVector(d, l);
  const along = (l1 * l1 - l2 * l2 + l * l) / (2 * l);
  const out = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
  return a.clone().addScaledVector(d, along).addScaledVector(out, Math.sqrt(Math.max(0, l1 * l1 - along * along)));
}

const STAND = {
  hip: [0, 0.925, 0], lean: [0, 0], head: [0, 0, 0], turn: [0],
  ha: [-0.25, 0.84, 0.05], hb: [0.25, 0.84, 0.05], ea: [-0.4, 0, -1], eb: [0.4, 0, -1],
  fa: [-0.09, 0.06, 0], fb: [0.09, 0.06, 0], ka: [-0.1, 0, 1], kb: [0.1, 0, 1], racket: [0.3, 1, 0.3],
};
const swap = { ha: "hb", hb: "ha", ea: "eb", eb: "ea", fa: "fb", fb: "fa", ka: "kb", kb: "ka" };
const mirror = (p) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [swap[k] || k, k === "head" || k === "turn" ? v.map((n, i) => (i === 1 ? n : -n)) : v.map((n, i) => (i === 0 ? -n : n))]));
// keys: [seconds, pose]. The last key is the first pose again.
function sample(keys, t) {
  const end = keys[keys.length - 1][0];
  t %= end;
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1][0] <= t) i++;
  const k = ease(clamp((t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]), 0, 1));
  const out = {};
  for (const n in STAND) out[n] = (keys[i][1][n] || STAND[n]).map((x, j) => x + ((keys[i + 1][1][n] || STAND[n])[j] - x) * k);
  return out;
}

// ---------- the moves ----------
// Aramandi: the half-sitting position of Bharatanatyam, with the knees out and the arms held wide
const ARA = {
  ...STAND, hip: [0, 0.65, 0],
  ha: [-0.68, 1.07, 0.2], hb: [0.68, 1.07, 0.2], ea: [-0.2, 0.7, -1], eb: [0.2, 0.7, -1],
  fa: [-0.14, 0.06, 0.02], fb: [0.14, 0.06, 0.02], ka: [-1, 0, 0.45], kb: [1, 0, 0.45],
};
const stampA = { ...ARA, fa: [-0.17, 0.26, 0.02], head: [-0.25, 0, 0.08] };
const stampB = mirror(stampA);
const reach = { ...ARA, hip: [-0.1, 0.61, 0], lean: [0.05, 0], fa: [-0.2, 0.06, 0.02], fb: [0.64, 0.06, 0.12], kb: [0.6, 0.4, 1], hb: [0.74, 0.8, 0.22], ha: [-0.08, 1.0, 0.3], ea: [-1, 0.3, 0], head: [0.5, 0.12, -0.08] };
const reach2 = mirror(reach);
const heart = { ...ARA, ha: [-0.06, 1.0, 0.26], hb: [0.06, 1.0, 0.26], ea: [-1, 0.2, 0], eb: [1, 0.2, 0] };
const open = { ...ARA, ha: [-0.48, 1.36, 0.22], hb: [0.48, 1.36, 0.22] };
const crown = { ...ARA, ha: [-0.05, 1.6, 0.04], hb: [0.05, 1.6, 0.04], ea: [-1, 0, 0], eb: [1, 0, 0], head: [0, -0.1, 0] };
const shiva = { ...ARA, hip: [0.02, 0.73, 0], lean: [-0.03, 0], fa: [0.02, 0.06, 0], fb: [-0.22, 0.62, 0.42], kb: [1, 0.7, 0.5], hb: [-0.32, 0.98, 0.34], eb: [0.6, 0.6, 0.5], ha: [-0.5, 1.34, 0.16], ea: [-0.8, -0.8, 0], head: [-0.15, 0, 0.1] };
const beats = (list, gap) => {
  let t = 0;
  return [...list, [list[0][0], 1]].map(([p, n = 1, hold = 0]) => {
    const key = [t, p];
    t += n * gap;
    return hold ? [key, [(t += hold) - n * gap, p]] : [key];
  }).flat();
};
const DANCE = beats([[shiva, 1.4, 1], [ARA], [stampA], [ARA], [stampB], [ARA], [reach, 1.4, 0.2], [ARA], [reach2, 1.4, 0.2], [heart], [open, 0.8], [crown, 1.4, 0.4], [open, 1], [heart, 1.2]], 0.5);

const READY = { ...STAND, hip: [0, 0.76, 0], lean: [0, 0.08], turn: [-0.75], fa: [-0.24, 0.06, 0.05], fb: [0.24, 0.06, -0.05], ka: [-0.4, 0, 1], kb: [0.4, 0, 1], ha: [-0.28, 0.98, 0.3], hb: [0.3, 0.98, 0.32], racket: [-0.2, 1, 0.4] };
const back = { ...READY, turn: [-0.15], hip: [0.08, 0.74, 0], hb: [0.52, 1.24, -0.16], eb: [1, -0.4, -0.4], ha: [-0.4, 1.06, 0.25], racket: [0.5, 1, -0.5], head: [-0.3, 0, 0] };
const hit = { ...READY, turn: [-0.85], hip: [-0.08, 0.65, 0.12], lean: [-0.04, 0.14], fa: [-0.38, 0.06, 0.28], fb: [0.3, 0.1, -0.26], hb: [0.32, 0.8, 0.46], ha: [-0.48, 1.06, -0.08], racket: [0.9, -0.05, 0.6] };
const after = { ...hit, turn: [-1.25], hb: [-0.2, 1.26, 0.38], eb: [0.6, 0.5, 0.6], racket: [-0.7, 0.8, 0.1] };
const LAP = 1.7;
const SQUASH = [[0, READY], [0.42, back], [0.7, hit], [0.98, after], [1.4, READY], [LAP, READY]];

const SPEAK = { ...STAND, lean: [0, 0.03], ha: [-0.24, 0.98, 0.36], hb: [0.24, 0.98, 0.36] };
const raise = { ...SPEAK, hb: [0.34, 1.56, 0.14], eb: [1, -0.5, 0.2], head: [0.1, -0.08, 0] };
const point1 = { ...SPEAK, ha: [-0.44, 1.16, 0.4], ea: [-0.6, -1, 0], head: [-0.4, 0, 0.04] };
const point2 = { ...SPEAK, ha: [-0.2, 1.18, 0.48], ea: [-0.8, -1, 0], head: [0.3, 0.04, 0] };
const TALK = [[0, raise], [1.6, raise], [2.4, SPEAK], [3, point1], [3.8, point2], [4.6, point1], [5.4, SPEAK], [6.2, raise]];

const calm1 = { ...STAND, ha: [-0.2, 0.96, 0.26], hb: [0.2, 0.96, 0.26], ea: [-1, -0.4, -0.3], eb: [1, -0.4, -0.3] };
const wide1 = { ...STAND, ha: [-0.46, 1.04, 0.28], hb: [0.46, 1.04, 0.28], ea: [-0.6, -1, -0.3], eb: [0.6, -1, -0.3], head: [0.25, -0.05, 0] };
const one1 = { ...calm1, hb: [0.42, 1.2, 0.34], eb: [0.7, -1, 0], head: [-0.25, 0, 0] };
const LEAD = [[0, calm1], [1.2, wide1], [2.6, one1], [3.8, wide1], [5, calm1]];

const hold = { ...STAND, head: [0, 0.16, 0], ha: [-0.5, 1.06, 0.3], hb: [0.5, 1.06, 0.3], ea: [-0.6, -1, -0.2], eb: [0.6, -1, -0.2] };
const HOLD = [[0, hold], [2, { ...hold, head: [0.2, 0.1, 0.04], ha: [-0.52, 1.12, 0.26] }], [4, hold]];
const look = { ...STAND, head: [-0.3, 0.3, 0], ha: [-0.12, 0.94, 0.24], hb: [0.12, 0.94, 0.24], ea: [-1, -0.3, 0], eb: [1, -0.3, 0] };
const LOOK = [[0, look], [2.4, { ...look, head: [0.3, 0.3, 0] }], [4.8, look]];
const wonder = { ...STAND, head: [0, -0.34, 0], ha: [-0.4, 1.1, 0.26], hb: [0.4, 1.1, 0.26], ea: [-0.6, -1, -0.2], eb: [0.6, -1, -0.2] };
const WONDER = [[0, wonder], [2, { ...wonder, head: [0.12, -0.38, 0.03], ha: [-0.44, 1.18, 0.24], hb: [0.44, 1.18, 0.24] }], [4, wonder]];

// ---------- one figure ----------
// A turned shape: pairs of height and radius
const turned = (list, seg) => {
  const curve = new THREE.CatmullRomCurve3(list.map(([y, r]) => V(r, y, 0)));
  return new THREE.LatheGeometry(curve.getPoints(seg > 12 ? 26 : 8).map((p) => new THREE.Vector2(Math.max(0.0005, p.x), p.y)), seg);
};
function figure(kind, seg = 28, tint = kind) {
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);
  const torso = new THREE.Group();
  const head = new THREE.Group();
  body.add(torso, head);
  const ball = new THREE.SphereGeometry(1, seg, Math.max(6, seg / 2));
  const rod = new THREE.CylinderGeometry(1, 1, 1, Math.max(6, seg / 2));
  const hoop = (r, w) => new THREE.TorusGeometry(r, w, 8, seg * 2);
  const suit = kind === "suit";
  const cloth = CLOTHES[tint];
  const legging = kind === "plain" || tint === "lead" ? silk("#33343f") : cloth;
  const skirted = kind === "dance";

  // From the hips (0) to the neck
  const trunk = suit
    ? [[-0.04, 0.15], [0, 0.15], [0.14, 0.13], [0.28, 0.15], [0.4, 0.168], [0.46, 0.15], [0.5, 0.075], [0.52, 0.045]]
    : kind === "plain"
    ? [[-0.04, 0.15], [0, 0.15], [0.14, 0.128], [0.27, 0.136], [0.36, 0.15], [0.43, 0.146], [0.48, 0.09], [0.52, 0.046]]
    : [[-0.12, 0.09], [-0.06, 0.148], [0, 0.156], [0.08, 0.135], [0.17, 0.112], [0.27, 0.132], [0.36, 0.15], [0.43, 0.148], [0.48, 0.09], [0.52, 0.044]];
  add(torso, turned(trunk, seg), cloth, [0, 0, 0], [1, 1, 0.66]);
  add(torso, turned([[0.47, 0.06], [0.51, 0.043], [0.56, 0.039], [0.62, 0.042]], seg), BRONZE);
  if (suit) {
    // An open collar
    const v = add(torso, new THREE.ConeGeometry(0.05, 0.17, 3), BRONZE, [0, 0.405, 0.081], [1, 1, 0.34]);
    v.rotation.x = Math.PI + 0.16;
  }

  // The hem of the jacket or the kurta hangs free of the legs
  if (suit) add(torso, turned([[-0.2, 0.188], [-0.1, 0.178], [0.02, 0.158], [0.1, 0.138]], seg), cloth, [0, 0, 0], [1, 1, 0.82]);
  if (kind === "plain") add(torso, turned([[-0.42, 0.222], [-0.26, 0.2], [-0.1, 0.178], [0.02, 0.156], [0.1, 0.136]], seg), cloth, [0, 0, 0], [1, 1, 0.86]);
  if (kind === "plain") add(torso, new THREE.BoxGeometry(0.012, 0.16, 0.004), GOLD, [0, 0.36, 0.094]).rotation.x = -0.1;
  // The head has no drawn face, like a sculpture
  add(head, ball, BRONZE, [0, -0.008, 0.002], [0.071, 0.104, 0.083]);
  const cap = add(head, new THREE.SphereGeometry(1, seg, 12, 0, Math.PI * 2, 0, 1.7), DARK, [0, 0.024, -0.012], [0.086, 0.1, 0.098]);
  cap.rotation.x = -0.62;
  if (kind === "dance") {
    add(head, ball, DARK, [0, 0.02, -0.1], [0.05, 0.05, 0.042]);
    add(head, hoop(0.05, 0.013), GOLD, [0, 0.035, -0.095]);
    const band = add(head, hoop(0.084, 0.0055), GOLD, [0, 0.062, -0.006], [1, 1.08, 1]);
    band.rotation.x = Math.PI / 2 - 0.35;
    add(head, ball, GOLD, [0, 0.062, 0.086], [0.009, 0.015, 0.006]);
    for (const s of [-1, 1]) add(head, ball, GOLD, [s * 0.08, -0.036, 0.004], [0.009, 0.016, 0.009]);
    for (const [r, y, z] of [[0.052, 0.487, 0.012], [0.078, 0.455, 0.022]]) add(torso, hoop(r, 0.006), GOLD, [0, y, z], [1, 0.85, 1]).rotation.x = 1.2;
    add(torso, hoop(0.116, 0.011), GOLD, [0, 0.165, 0], [1, 0.68, 1]).rotation.x = Math.PI / 2;
  } else if (kind === "play") add(head, ball, DARK, [0, -0.03, -0.1], [0.03, 0.09, 0.034]);
  else {
    // Hair to the shoulders
    add(head, ball, DARK, [0, -0.04, -0.045], [0.093, 0.135, 0.07]);
    for (const x of [-1, 1]) add(head, ball, DARK, [x * 0.066, -0.05, -0.006], [0.026, 0.12, 0.05]).rotation.z = x * 0.08;
  }
  if (kind === "play") add(torso, ball, silk("#24325c"), [0, -0.02, 0], [0.158, 0.1, 0.112]);
  const plait = kind === "dance" ? Array.from({ length: seg > 12 ? 26 : 6 }, (_, i) => add(body, ball, DARK, [0, 0, 0], 0.026 - i * 0.0005)) : [];

  // Arms and legs, from the body outwards
  const limb = (a, b, m1, m2, r1, r2, end) => {
    const o = { up: add(body, turned(a, seg), m1), down: add(body, turned(b, seg), m2), joint: add(body, ball, m2, [0, 0, 0], r2), start: add(body, ball, m1, [0, 0, 0], r1), end };
    body.add(end);
    return o;
  };
  const hand = () => {
    const h = new THREE.Group();
    add(h, ball, BRONZE, [0, 0.036, 0], [0.026, 0.046, 0.015]);
    add(h, ball, BRONZE, [0, 0.088, 0.002], [0.02, 0.046, 0.011]);
    const thumb = add(h, ball, BRONZE, [0.022, 0.045, 0.008], [0.009, 0.03, 0.009]);
    thumb.rotation.z = -0.5;
    return h;
  };
  const foot = () => {
    const f = new THREE.Group();
    const m = kind === "dance" ? BRONZE : DARK;
    add(f, ball, m, [0, -0.012, 0], [0.036, 0.044, 0.046]);
    add(f, ball, m, [0, -0.026, 0.066], [0.04, 0.026, 0.092]);
    return f;
  };
  const sleeve = kind === "play" || kind === "dance" ? BRONZE : cloth;
  const leg = kind === "play" ? BRONZE : legging;
  const upper = [[-0.5, 0.05], [-0.3, 0.051], [0.1, 0.044], [0.5, 0.037]];
  const fore = [[-0.5, 0.037], [-0.28, 0.04], [0.1, 0.034], [0.5, suit ? 0.031 : 0.023]];
  const thigh = skirted ? [[-0.5, 0.1], [-0.1, 0.105], [0.3, 0.088], [0.5, 0.08]] : kind === "play" ? [[-0.5, 0.086], [-0.2, 0.085], [0.2, 0.068], [0.5, 0.054]] : [[-0.5, 0.074], [0, 0.072], [0.5, 0.058]];
  const shin = skirted ? [[-0.5, 0.08], [-0.1, 0.074], [0.3, 0.06], [0.44, 0.05]] : suit || kind === "plain" ? [[-0.5, 0.058], [-0.2, 0.06], [0.2, 0.058], [0.46, 0.06]] : [[-0.5, 0.052], [-0.24, 0.057], [0.15, 0.04], [0.5, 0.032]];
  const arms = [0, 1].map(() => limb(upper, fore, cloth, sleeve, 0.052, 0.0375, hand()));
  const legs = [0, 1].map(() => limb(thigh, shin, leg, leg, skirted ? 0.1 : kind === "play" ? 0.086 : 0.074, skirted ? 0.08 : 0.0545, foot()));
  if (kind === "play") for (const l of legs) add(l.up, turned([[-0.52, 0.098], [-0.3, 0.102], [0.02, 0.098]], seg), silk("#24325c"));
  const rings = kind === "dance" ? [0, 1, 2, 3].map((i) => add(body, rod, GOLD, [0, 0, 0], i < 2 ? [0.029, 0.04, 0.029] : [0.046, 0.05, 0.046])) : [];

  // The pleated fan of the costume opens between the knees
  let fan = null;
  const PLEATS = 26;
  if (skirted) {
    const geo = new THREE.BufferGeometry();
    const color = [];
    const index = [];
    const red = new THREE.Color("#9c2436");
    const gold = new THREE.Color("#e2b566");
    for (let i = 0; i <= PLEATS; i++) for (const c of [red, red, gold, gold]) color.push(c.r, c.g, c.b);
    for (let i = 0; i < PLEATS; i++)
      for (let j = 0; j < 3; j++) {
        const a = i * 4 + j;
        index.push(a, a + 1, a + 4, a + 1, a + 5, a + 4);
      }
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((PLEATS + 1) * 12), 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
    geo.setIndex(index);
    fan = new THREE.Mesh(geo, metal("#ffffff", 0.42, { metalness: 0.35, vertexColors: true, side: THREE.DoubleSide, flatShading: true }));
    fan.frustumCulled = false;
    body.add(fan);
  }

  let racket = null;
  if (kind === "play") {
    racket = new THREE.Group();
    add(racket, rod, DARK, [0, 0.03, 0], [0.013, 0.2, 0.013]);
    add(racket, rod, GOLD, [0, 0.22, 0], [0.006, 0.2, 0.006]);
    add(racket, hoop(0.1, 0.007), GOLD, [0, 0.44, 0], [0.86, 1.25, 1]);
    for (let i = -4; i <= 4; i++) {
      const s = Math.sqrt(1 - (i / 5) ** 2);
      add(racket, rod, GOLD, [i * 0.0172, 0.44, 0], [0.0011, 0.245 * s, 0.0011]);
      add(racket, rod, GOLD, [0, 0.44 + i * 0.025, 0], [0.0011, 0.168 * s, 0.0011]).rotation.z = Math.PI / 2;
    }
    body.add(racket);
  }

  const p = (n) => V(n[0], n[1], n[2]);
  const q = V(0, 0, 0);
  function pose(s, t = 0) {
    body.rotation.y = s.turn[0];
    torso.position.copy(p(s.hip));
    torso.rotation.set(s.lean[1] * 2, 0, -s.lean[0] * 2);
    torso.updateMatrix();
    const on = (x, y, z) => V(x, y, z).applyMatrix4(torso.matrix);
    head.position.copy(on(0, 0.668, 0.012));
    head.rotation.set(s.head[1], s.head[0], s.head[2]);
    head.updateMatrix();
    const knees = [];
    [["ha", "ea", "fa", "ka", -1], ["hb", "eb", "fb", "kb", 1]].forEach(([h, e, f, k, side], i) => {
      const arm = arms[i];
      const sh = on(side * 0.162, 0.425, 0);
      const wrist = p(s[h]);
      const elbow = bend(sh, wrist, 0.29, 0.26, p(s[e]));
      stretch(arm.up, sh, elbow);
      stretch(arm.down, elbow, wrist);
      arm.start.position.copy(sh);
      arm.joint.position.copy(elbow);
      arm.end.position.copy(wrist);
      arm.end.quaternion.copy(arm.down.quaternion);
      const l = legs[i];
      const top = on(side * 0.078, -0.03, 0);
      const ankle = p(s[f]);
      const knee = bend(top, ankle, 0.42, 0.42, p(s[k]));
      stretch(l.up, top, knee);
      stretch(l.down, knee, ankle);
      l.start.position.copy(top);
      l.joint.position.copy(knee);
      l.end.position.copy(ankle);
      l.end.rotation.y = Math.atan2(s[k][0], s[k][2]) * 0.8;
      knees.push(knee);
      if (rings.length) {
        rings[i].position.lerpVectors(elbow, wrist, 0.88);
        rings[i].quaternion.copy(arm.down.quaternion);
        rings[i + 2].position.lerpVectors(knee, ankle, 0.92);
        rings[i + 2].quaternion.copy(l.down.quaternion);
      }
    });
    if (fan) {
      const a = fan.geometry.attributes.position;
      const from = on(0, 0.08, 0.085);
      const [l, r] = knees;
      const drop = V((l.x + r.x) / 2, Math.min(l.y, r.y) - 0.2, Math.max(l.z, r.z) + 0.05);
      for (let i = 0; i <= PLEATS; i++) {
        const k = i / PLEATS;
        q.copy(l).multiplyScalar((1 - k) ** 2).addScaledVector(drop, 2 * k * (1 - k)).addScaledVector(r, k * k);
        const fold = (i % 2 ? 0.022 : -0.01) + 0.06;
        [0, 0.86, 0.87, 1].forEach((m, j) => a.setXYZ(i * 4 + j, from.x + (q.x - from.x) * m, from.y + (q.y - from.y) * m, from.z + (q.z - from.z) * m + fold * m));
      }
      a.needsUpdate = true;
      fan.geometry.computeVertexNormals();
    }
    plait.forEach((o, i) => {
      const k = i / plait.length;
      const start = V(0, 0.0, -0.12).applyMatrix4(head.matrix);
      o.position.set(start.x + Math.sin(t * 3 - k * 2) * 0.03 * k - s.head[0] * 0.08 * k, start.y - 0.56 * k, start.z - Math.sin(k * 3) * 0.03);
    });
    if (racket) {
      racket.position.copy(arms[1].end.position);
      racket.quaternion.setFromUnitVectors(UP, p(s.racket).normalize());
    }
  }
  return { g, pose, hand: arms[1].end };
}
// One still figure as a single shape, for the people in a crowd
function still(kind, s) {
  const f = figure(kind, 8);
  f.pose(s);
  f.g.updateMatrixWorld(true);
  const parts = [];
  f.g.traverse((o) => {
    if (!o.isMesh) return;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const n of Object.keys(geo.attributes)) if (n !== "position" && n !== "normal") geo.deleteAttribute(n);
    parts.push(geo.applyMatrix4(o.matrixWorld));
  });
  return mergeGeometries(parts);
}

// ---------- the stage ----------
export function makePeople(scene, renderer, calm) {
  const room3 = new THREE.PMREMGenerator(renderer);
  const env = room3.fromScene(new RoomEnvironment(), 0.03).texture;
  room3.dispose();
  const stage = new THREE.Group();
  stage.visible = false;
  scene.add(stage);
  const sun = new THREE.DirectionalLight("#ffe2b8", 2.4);
  sun.position.set(-3, 4, 4);
  const edge = new THREE.DirectionalLight("#7fb2ff", 3);
  edge.position.set(3, 3, -4);
  stage.add(sun, sun.target, edge, edge.target);

  const base = new THREE.CylinderGeometry(0.5, 0.52, 0.05, 72);
  const lip = new THREE.TorusGeometry(0.5, 0.004, 8, 96);
  const actor = (kind, moves, tint) => {
    const f = figure(kind, 28, tint);
    const g = new THREE.Group();
    g.add(f.g);
    add(g, base, STONE, [0, -0.025, 0]);
    add(g, lip, GOLD).rotation.x = Math.PI / 2;
    stage.add(g);
    return { ...f, moves, box: g, want: 0, pop: 0, x: 0, goX: 0, t: 0 };
  };
  const cast = { dance: actor("dance", DANCE), play: actor("play", SQUASH), speak: actor("suit", TALK), lead: actor("suit", LEAD, "lead"), me: actor("plain", HOLD) };
  const all = Object.values(cast);

  // Behind the dancer: the arch of light of a Nataraja bronze
  const arch = add(cast.dance.box, new THREE.TorusGeometry(0.98, 0.0045, 8, 140), glow("#e2b566", 0.8), [0, 0.92, -0.35]);

  // Squash: the front wall of a glass court, its lines and the ball
  const court = new THREE.Group();
  const wall = add(court, new THREE.PlaneGeometry(1.7, 1.7), glow("#9db7e8", 0.012), [-1.3, 0.85, 0.1]);
  wall.rotation.y = 0.95;
  const line = new THREE.CylinderGeometry(1, 1, 1, 8);
  for (const y of [0.42, 0.98, 1.7, 0]) add(wall, line, glow("#cdd9f5", y === 0.42 || y === 0.98 ? 0.75 : 0.35), [0, y - 0.85, 0], [0.003, 1.7, 0.003]).rotation.z = Math.PI / 2;
  for (const x of [-0.85, 0.85]) add(wall, line, glow("#cdd9f5", 0.35), [x, 0, 0], [0.003, 1.7, 0.003]);
  cast.play.box.add(court);
  const dot = new THREE.SphereGeometry(1, 16, 12);
  const shot = add(court, dot, glow("#ffffff"), [0, 0, 0], 0.022);
  const tail = Array.from({ length: 12 }, (_, i) => add(court, dot, glow("#e2b566", 0.4 - i * 0.03), [0, 0, 0], 0.018 - i * 0.001));
  const A = V(0.42, 0.8, 0.66);
  const B = V(-1.25, 1.12, 0.12);
  const C = V(-0.35, 0.02, 0.6);
  const path = (t, out) => {
    const k = (((t - 0.7) % LAP) + LAP) % LAP;
    const [a, b, s, lift] = k < 0.32 ? [A, B, k / 0.32, 0.06] : k < 0.85 ? [B, C, (k - 0.32) / 0.53, 0.24] : [C, A, (k - 0.85) / (LAP - 0.85), 0.42];
    out.lerpVectors(a, b, s);
    out.y += Math.sin(s * Math.PI) * lift;
  };

  // The lectern, a microphone and a placard
  const desk = new THREE.Group();
  add(desk, new THREE.CylinderGeometry(0.2, 0.15, 0.84, 4, 1), STONE, [0, 0.42, 0.4], [1.35, 1, 0.8]).rotation.y = 0;
  desk.children[0].geometry.rotateY(Math.PI / 4);
  const slab = add(desk, new THREE.BoxGeometry(0.6, 0.022, 0.34), DARK, [0, 0.87, 0.41]);
  slab.rotation.x = 0.16;
  add(desk, new THREE.BoxGeometry(0.6, 0.004, 0.006), GOLD, [0, 0.852, 0.58]);
  add(desk, new THREE.TorusGeometry(0.075, 0.003, 8, 48), GOLD, [0, 0.58, 0.53]);
  add(desk, new THREE.TorusGeometry(0.075, 0.002, 8, 48), GOLD, [0, 0.58, 0.53], [0.45, 1, 1]);
  add(desk, line, GOLD, [0, 0.58, 0.53], [0.002, 0.15, 0.002]).rotation.z = Math.PI / 2;
  const stalk = add(desk, line, DARK, [0, 0, 0]);
  stretch(stalk, V(0.1, 0.88, 0.5), V(0.05, 1.08, 0.36), 0.004);
  add(desk, dot, DARK, [0.05, 1.09, 0.355], [0.011, 0.011, 0.02]);
  cast.speak.box.add(desk);
  const card = add(cast.speak.hand.parent, new THREE.BoxGeometry(0.3, 0.1, 0.008), GOLD);

  // The people behind the student leader: a school, seven teams of a club, and an event hall
  const crowd = new THREE.InstancedMesh(still("plain", STAND), metal("#1c2643", 0.8, { metalness: 0.1 }), 96);
  crowd.frustumCulled = false;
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
    crowd.count = Math.min(96, list.length);
    for (let i = 0; i < crowd.count; i++) {
      const [x, z] = list[i];
      const k = ease(clamp(grown * 2 - (Math.hypot(x, z) / 3.4), 0, 1));
      const s = Math.max(0.001, k * (0.82 + ((i * 37) % 11) * 0.011));
      m4.compose(V(x, 0, z), turnQ.setFromAxisAngle(UP, -x * 0.12 + (((i * 53) % 7) - 3) * 0.05), V(s, s, s));
      crowd.setMatrixAt(i, m4);
    }
    crowd.instanceMatrix.needsUpdate = true;
  }

  // The story, part one: a model of the solar system
  const orrery = new THREE.Group();
  orrery.position.set(0, 1.08, 0.36);
  orrery.rotation.x = 0.3;
  stage.add(orrery);
  add(orrery, dot, new THREE.MeshBasicMaterial({ color: "#ffd48a" }), [0, 0, 0], 0.05);
  const planets = [[0.12, 0.009, 4.1, "#9a8f84"], [0.18, 0.015, 3.0, "#d9b27a"], [0.25, 0.016, 2.5, "#5f8fc9"], [0.32, 0.012, 2.0, "#b8623f"], [0.45, 0.036, 1.1, "#c9a27a"], [0.58, 0.03, 0.8, "#dcc08a"], [0.7, 0.021, 0.56, "#9cc3cc"], [0.82, 0.02, 0.45, "#5a79c4"]].map(([r, s, v, c], i) => {
    add(orrery, new THREE.TorusGeometry(r, 0.0014, 6, 120), glow("#e2b566", 0.55)).rotation.x = Math.PI / 2;
    const o = add(orrery, dot, new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.35 }), [r, 0, 0], s);
    if (i === 5) add(o, new THREE.RingGeometry(1.4, 2.1, 48), new THREE.MeshBasicMaterial({ color: "#c9ab74", side: THREE.DoubleSide })).rotation.x = 1.2;
    return { o, r, v, a: i * 2.1 };
  });
  // Part two: small savings
  const coins = [];
  const coin = new THREE.CylinderGeometry(0.058, 0.058, 0.017, 36);
  [2, 4, 3, 6, 5, 8, 11].forEach((n, i) => {
    const a = (i / 6 - 0.5) * 2.3;
    for (let j = 0; j < n; j++) coins.push({ o: add(stage, coin, GOLD, [Math.sin(a) * 0.95 + Math.sin(j * 5 + i) * 0.004, 0, Math.cos(a) * 0.62 + 0.12]), y: 0.01 + j * 0.0185, at: i * 0.12 + j * 0.13 });
  });
  // Part three: a network
  const web = new THREE.Group();
  const layers = [4, 6, 6, 3].map((n, j) => Array.from({ length: n }, (_, i) => V((i - (n - 1) / 2) * 0.29, 1.86 + j * 0.2, Math.sin(i * 2 + j) * 0.1 - 0.05)));
  const nodes = layers.flatMap((row, j) => row.map((n) => ({ j, o: add(web, dot, GOLD, n.toArray(), 0.001) })));
  const links = [];
  for (let j = 0; j < 3; j++) for (const a of layers[j]) for (const b of layers[j + 1]) {
    const l = add(web, line, glow("#aebfe6", 0));
    stretch(l, a, b, 0.0014);
    links.push({ l, a, b, j, dot: (links.length % 4 === 0) && add(web, dot, glow("#ffe2a8", 0), [0, 0, 0], 0.008), off: (links.length * 0.37) % 1 });
  }
  stage.add(web);
  const show = { orrery: [0, 0], coins: [0, 0], web: [0, 0] }; // [now, goal]

  for (const o of [stage]) o.traverse((n) => { for (const m of [n.material].flat()) if (m?.isMeshStandardMaterial) { m.envMap = env; m.envMapIntensity = m === crowd.material ? 0.35 : 0.7; } });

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
      [6, () => (put(["play"], 0, 3), say("Squash", "Read the shot, then move."))],
      [7, () => (put(["speak"], 0, 1.9), say("Model United Nations", "35+ conferences. Secretary General of VVMUN 2022, with 250 delegates."))],
      [7.4, () => (put(["lead"], 0, 4.4, 2.1), gather("school"), say("Student Body President", "Emerald Valley Public School, Salem. Elected from 2,000+ students."))],
      [0, () => (gather(), put(["dance", "play", "speak", "lead"], 1.2, 5.7))],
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
      c.pose(sample(c.moves, c.t), clock);
    }
    arch.visible = court.visible = act.alone;
    court.visible = act.alone && !calm;
    if (court.visible) {
      path(cast.play.t, shot.position);
      tail.forEach((o, i) => path(cast.play.t - (i + 1) * 0.012, o.position));
    }
    card.position.copy(cast.speak.hand.position);
    card.position.y += 0.14;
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
      for (const { j, o } of nodes) o.scale.setScalar(Math.max(0.001, 0.021 * ease(clamp(net * 2.2 - j * 0.35, 0, 1))));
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
