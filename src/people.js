// The small figurines at Salem: a dancer, a squash player and a delegate, one by one, and then the story.
// A pose is a set of points (hips, hands, feet). The arms and legs bend by themselves to reach them.
import * as THREE from "three";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const clamp = THREE.MathUtils.clamp;
const ease = (k) => k * k * (3 - 2 * k);
const spring = (p) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
const mat = (color, more) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...more });
const SKIN = mat("#a8683f");
const HAIR = mat("#17100f", { roughness: 0.45 });
const GOLD = mat("#f0b53c", { roughness: 0.3, metalness: 0.35, emissive: "#6b4200", emissiveIntensity: 0.5 });
const WHITE = mat("#c9c4ba");
const DARK = new THREE.MeshBasicMaterial({ color: "#120b0b" });
const RED = mat("#c8203a");
const glow = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false });

const ball = new THREE.SphereGeometry(1, 20, 14);
const rod = new THREE.CylinderGeometry(1, 1, 1, 14);
const cone = (top, low) => new THREE.CylinderGeometry(top, low, 1, 18);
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
  hip: [0, 0.86, 0], lean: [0, 0], head: [0, 0, 0], turn: [0],
  ha: [-0.27, 0.86, 0.08], hb: [0.27, 0.86, 0.08], ea: [-0.4, 0, -1], eb: [0.4, 0, -1],
  fa: [-0.11, 0.05, 0], fb: [0.11, 0.05, 0], ka: [-0.1, 0, 1], kb: [0.1, 0, 1], racket: [0.3, 1, 0.3],
};
const swap = { ha: "hb", hb: "ha", ea: "eb", eb: "ea", fa: "fb", fb: "fa", ka: "kb", kb: "ka" };
const mirror = (p) =>
  Object.fromEntries(Object.entries(p).map(([k, v]) => [swap[k] || k, k === "head" || k === "turn" ? v.map((n, i) => (i === 1 ? n : -n)) : v.map((n, i) => (i === 0 ? -n : n))]));

// keys: [seconds, pose]. The last key is the first pose again.
function sample(keys, base, t) {
  const end = keys[keys.length - 1][0];
  t %= end;
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1][0] <= t) i++;
  const k = ease(clamp((t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]), 0, 1));
  const out = {};
  for (const n in base) {
    const a = keys[i][1][n] || base[n];
    const b = keys[i + 1][1][n] || base[n];
    out[n] = a.map((x, j) => x + (b[j] - x) * k);
  }
  return out;
}

// ---------- the moves ----------
// Aramandi: the half-sitting position of Bharatanatyam, with the knees out and the arms held wide
const ARA = {
  ...STAND, hip: [0, 0.64, 0],
  ha: [-0.66, 1.08, 0.2], hb: [0.66, 1.08, 0.2], ea: [-0.2, 0.7, -1], eb: [0.2, 0.7, -1],
  fa: [-0.15, 0.05, 0.02], fb: [0.15, 0.05, 0.02], ka: [-1, 0, 0.45], kb: [1, 0, 0.45],
};
const stampA = { ...ARA, fa: [-0.17, 0.27, 0.02], head: [-0.25, 0, 0.1] };
const stampB = mirror(stampA);
const reach = { ...ARA, hip: [-0.1, 0.6, 0], lean: [0.05, 0], fa: [-0.2, 0.05, 0.02], fb: [0.62, 0.05, 0.12], kb: [0.6, 0.4, 1], hb: [0.72, 0.8, 0.22], ha: [-0.08, 1.04, 0.3], ea: [-1, 0.3, 0], head: [0.5, 0.12, -0.1] };
const reach2 = mirror(reach);
const crown = { ...ARA, ha: [-0.09, 1.62, 0.06], hb: [0.09, 1.62, 0.06], ea: [-1, 0, 0], eb: [1, 0, 0], head: [0, -0.1, 0] };
const heart = { ...ARA, ha: [-0.06, 1.02, 0.28], hb: [0.06, 1.02, 0.28], ea: [-1, 0.2, 0], eb: [1, 0.2, 0] };
// The arms open on the way up and down, so that the hands go around the face
const open = { ...ARA, ha: [-0.46, 1.36, 0.24], hb: [0.46, 1.36, 0.24] };
const shiva = { ...ARA, hip: [0.02, 0.72, 0], lean: [-0.03, 0], fa: [0.02, 0.05, 0], fb: [-0.2, 0.62, 0.42], kb: [1, 0.7, 0.5], hb: [-0.3, 0.98, 0.36], eb: [0.6, 0.6, 0.5], ha: [-0.5, 1.36, 0.16], ea: [-0.8, -0.8, 0], head: [-0.15, 0, 0.12] };
const beats = (list, gap) => {
  let t = 0;
  return [...list, [list[0][0], 1]].map(([p, n = 1]) => {
    const key = [t, p];
    t += n * gap;
    return key;
  });
};
const DANCE = beats([[ARA], [stampA], [ARA], [stampB], [ARA], [reach, 1.4], [ARA], [reach2, 1.4], [heart, 0.8], [open, 0.7], [crown, 1.3], [open, 0.7], [shiva, 0.01], [shiva, 1.2], [ARA]], 0.42);
// Hold the last pose for three beats
{
  const i = DANCE.findIndex(([, p]) => p === shiva);
  for (let n = i; n < DANCE.length; n++) DANCE[n][0] += 0.3;
  for (let n = i + 1; n < DANCE.length; n++) DANCE[n][0] += 1.3;
}

const READY = { ...STAND, hip: [0, 0.74, 0], lean: [0, 0.08], turn: [-0.75], fa: [-0.24, 0.05, 0.05], fb: [0.24, 0.05, -0.05], ka: [-0.4, 0, 1], kb: [0.4, 0, 1], ha: [-0.28, 1, 0.3], hb: [0.3, 1, 0.32], racket: [-0.2, 1, 0.4] };
const back = { ...READY, turn: [-0.15], hip: [0.08, 0.72, 0], hb: [0.52, 1.28, -0.16], eb: [1, -0.4, -0.4], ha: [-0.4, 1.1, 0.25], racket: [0.5, 1, -0.5], head: [-0.3, 0, 0] };
const hit = { ...READY, turn: [-0.85], hip: [-0.08, 0.64, 0.12], lean: [-0.04, 0.14], fa: [-0.36, 0.05, 0.28], fb: [0.28, 0.09, -0.24], hb: [0.32, 0.82, 0.46], ha: [-0.48, 1.1, -0.08], racket: [0.9, -0.05, 0.6] };
const after = { ...hit, turn: [-1.25], hb: [-0.2, 1.3, 0.38], eb: [0.6, 0.5, 0.6], racket: [-0.7, 0.8, 0.1] };
const LAP = 1.7;
const SQUASH = [[0, READY], [0.42, back], [0.7, hit], [0.98, after], [1.4, READY], [LAP, READY]];

const SPEAK = { ...STAND, lean: [0, 0.03], ha: [-0.3, 0.98, 0.36], hb: [0.3, 0.98, 0.36] };
const raise = { ...SPEAK, hb: [0.36, 1.62, 0.14], eb: [1, -0.5, 0.2], head: [0.1, -0.08, 0] };
const point1 = { ...SPEAK, ha: [-0.5, 1.22, 0.4], ea: [-0.6, -1, 0], head: [-0.4, 0, 0.05] };
const point2 = { ...SPEAK, ha: [-0.22, 1.24, 0.5], ea: [-0.8, -1, 0], head: [0.35, 0.04, 0] };
const TALK = [[0, SPEAK], [0.5, raise], [1.7, raise], [2.2, SPEAK], [2.6, point1], [3.2, point2], [3.7, point1], [4.2, point2], [4.7, SPEAK]];

const wonder = { ...STAND, head: [0, -0.38, 0], ha: [-0.42, 1.12, 0.26], hb: [0.42, 1.12, 0.26], ea: [-0.6, -1, -0.2], eb: [0.6, -1, -0.2] };
const wonder2 = { ...wonder, hip: [0, 0.85, 0], head: [0.12, -0.42, 0.05], ha: [-0.46, 1.2, 0.24], hb: [0.46, 1.2, 0.24] };
const LOOK = [[0, wonder], [1.4, wonder2], [2.8, wonder]];

// ---------- one figurine ----------
function figure(look) {
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);
  const torso = new THREE.Group();
  const head = new THREE.Group();
  body.add(torso, head);
  const top = mat(look.top);
  const low = mat(look.low);

  // From the hips (0) to the neck (0.54)
  add(torso, cone(0.165, 0.115), top, [0, 0.33, 0], [1, 0.26, 0.68]);
  add(torso, ball, top, [0, 0.45, 0], [0.168, 0.07, 0.112]);
  add(torso, cone(0.115, 0.16), look.kind === "dance" ? low : top, [0, 0.1, 0], [1, 0.22, 0.74]);
  add(torso, ball, low, [0, 0, 0], [0.165, 0.11, 0.125]);
  add(torso, rod, SKIN, [0, 0.54, 0], [0.05, 0.12, 0.05]);

  // Head
  add(head, ball, SKIN, [0, 0, 0], [0.158, 0.178, 0.158]);
  const cap = new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, 1.75);
  const hair = add(head, cap, HAIR, [0, 0.018, -0.018], [0.172, 0.182, 0.17]);
  hair.rotation.x = -0.62;
  for (const s of [-1, 1]) {
    add(head, ball, WHITE, [s * 0.058, 0.005, 0.14], [0.03, 0.022, 0.014]);
    add(head, ball, DARK, [s * 0.058, 0.005, 0.15], [0.016, 0.02, 0.01]);
    const brow = add(head, rod, HAIR, [s * 0.06, 0.05, 0.146], [0.006, 0.052, 0.006]);
    brow.rotation.z = Math.PI / 2 - s * 0.16;
    add(head, ball, SKIN, [s * 0.158, -0.01, 0], [0.02, 0.036, 0.024]);
  }
  add(head, ball, SKIN, [0, -0.03, 0.158], [0.016, 0.02, 0.016]);
  const mouth = add(head, new THREE.TorusGeometry(0.034, 0.008, 8, 16, 2.4), RED, [0, -0.062, 0.143]);
  mouth.rotation.z = -Math.PI / 2 - 1.2;
  // A long plait for the dancer, a ponytail for the player, and loose hair for the others
  const plait = [];
  if (look.kind === "dance" || look.kind === "squash") {
    const n = look.kind === "dance" ? 11 : 5;
    for (let i = 0; i < n; i++) plait.push(add(body, ball, i % 3 === 2 && look.kind === "dance" ? GOLD : HAIR, [0, 0, 0], look.kind === "dance" ? 0.05 - i * 0.002 : 0.062 - i * 0.008));
  } else add(head, ball, HAIR, [0, -0.12, -0.085], [0.165, 0.2, 0.095]);

  if (look.kind === "dance") {
    // Temple jewellery, flowers and a red mark
    for (let i = -4; i <= 4; i++) add(head, ball, GOLD, [Math.sin(i * 0.29) * 0.17, 0.092 + Math.cos(i * 0.29) * 0.03, Math.cos(i * 0.29) * 0.135], 0.015);
    add(head, ball, GOLD, [0, 0.082, 0.156], [0.018, 0.026, 0.01]);
    add(head, ball, RED, [0, 0.045, 0.16], [0.011, 0.014, 0.007]);
    for (let i = 0; i < 13; i++) {
      const a = (i / 12) * Math.PI;
      add(head, ball, i % 4 === 3 ? mat("#ff8a2a") : WHITE, [Math.cos(a) * 0.16, 0.06 + Math.sin(a) * 0.13, -0.09], 0.028);
    }
    for (const s of [-1, 1]) add(head, ball, GOLD, [s * 0.166, -0.06, 0.015], [0.022, 0.034, 0.022]);
    for (const [r, y] of [[0.075, 0.475], [0.1, 0.44]]) {
      const ring = add(torso, new THREE.TorusGeometry(r, 0.012, 8, 24), GOLD, [0, y, 0.028]);
      ring.rotation.x = 1.15;
    }
    const belt = add(torso, new THREE.TorusGeometry(0.135, 0.02, 8, 28), GOLD, [0, 0.185, 0], [1, 0.76, 1]);
    belt.rotation.x = Math.PI / 2;
    // The sash across the chest
    const sash = add(torso, new THREE.BoxGeometry(0.075, 0.33, 0.012), mat(look.fan), [0.01, 0.335, 0.108]);
    sash.rotation.set(-0.12, 0, 0.62);
  }
  if (look.kind === "mun") {
    const shirt = add(torso, new THREE.ConeGeometry(0.06, 0.2, 3), WHITE, [0, 0.38, 0.098], [1, 1, 0.3]);
    shirt.rotation.x = Math.PI;
    add(torso, new THREE.BoxGeometry(0.022, 0.15, 0.01), RED, [0, 0.385, 0.122]);
  }
  if (look.kind === "squash") add(torso, new THREE.CylinderGeometry(0.15, 0.255, 0.2, 18, 1, true), mat(look.skirt, { side: THREE.DoubleSide }), [0, 0.0, 0], [1, 1, 0.85]);

  // Arms and legs
  const limb = (r1, r2, r3, m1, m2, end) => {
    const o = { up: add(body, cone(r2, r1), m1), down: add(body, cone(r3, r2), m2), joint: add(body, ball, m1, [0, 0, 0], r2 * 1.02), start: add(body, ball, m1, [0, 0, 0], r1 * 1.02) };
    o.end = end;
    body.add(end);
    return o;
  };
  const hand = () => {
    const h = new THREE.Group();
    add(h, ball, SKIN, [0, 0.03, 0], [0.036, 0.055, 0.024]);
    if (look.kind === "dance") add(h, ball, RED, [0, 0.076, 0], [0.026, 0.026, 0.018]);
    return h;
  };
  const foot = () => {
    const f = new THREE.Group();
    add(f, ball, look.shoe ? mat(look.shoe) : SKIN, [0, 0, 0.055], [0.052, 0.045, 0.115]);
    if (!look.shoe) add(f, ball, RED, [0, -0.004, 0.13], [0.04, 0.03, 0.045]);
    return f;
  };
  const wide = look.kind === "dance" ? 1.25 : 1;
  const sleeve = look.kind === "mun" || look.kind === "casual" ? top : SKIN;
  const arms = [0, 1].map(() => limb(0.056, 0.044, 0.034, top, sleeve, hand()));
  const legs = [0, 1].map(() => limb(0.088 * wide, 0.07 * wide, look.kind === "dance" ? 0.075 : 0.045, look.kind === "squash" ? SKIN : low, look.kind === "squash" ? SKIN : low, foot()));
  const rings = look.kind === "dance" ? [0, 1, 2, 3].map((i) => add(body, rod, GOLD, [0, 0, 0], i < 2 ? [0.042, 0.05, 0.042] : [0.075, 0.07, 0.075])) : [];

  // The pleated fan of the costume opens between the knees
  let fan = null;
  const PLEATS = 22;
  if (look.kind === "dance") {
    const geo = new THREE.BufferGeometry();
    const color = [];
    const index = [];
    const silk = new THREE.Color(look.fan);
    const gold = new THREE.Color("#f0b53c");
    for (let i = 0; i <= PLEATS; i++) for (const c of [silk, silk, gold, gold]) color.push(c.r, c.g, c.b);
    for (let i = 0; i < PLEATS; i++) for (let j = 0; j < 3; j++) {
      const a = i * 4 + j;
      index.push(a, a + 1, a + 4, a + 1, a + 5, a + 4);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((PLEATS + 1) * 12), 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
    geo.setIndex(index);
    fan = new THREE.Mesh(geo, mat("#ffffff", { vertexColors: true, side: THREE.DoubleSide, flatShading: true }));
    fan.frustumCulled = false;
    body.add(fan);
  }

  // Things in the hand
  let racket = null;
  if (look.kind === "squash") {
    racket = new THREE.Group();
    const frame = mat("#ff5fb4", { emissive: "#7a1550" });
    add(racket, rod, mat("#22262f"), [0, 0.04, 0], [0.018, 0.2, 0.018]);
    add(racket, rod, frame, [0, 0.23, 0], [0.01, 0.2, 0.01]);
    add(racket, new THREE.TorusGeometry(0.115, 0.012, 8, 28), frame, [0, 0.47, 0], [0.86, 1.22, 1]);
    for (let i = -3; i <= 3; i++) {
      const s = Math.sqrt(1 - (i / 4) ** 2);
      add(racket, rod, WHITE, [i * 0.026, 0.47, 0], [0.002, 0.27 * s, 0.002]);
      add(racket, rod, WHITE, [0, 0.47 + i * 0.036, 0], [0.002, 0.19 * s, 0.002]).rotation.z = Math.PI / 2;
    }
    body.add(racket);
  }
  let card = null;
  if (look.kind === "mun") {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 192;
    const x = c.getContext("2d");
    x.fillStyle = "#f7f5ee";
    x.fillRect(0, 0, 512, 192);
    x.fillStyle = "#1c5fa8";
    x.fillRect(0, 0, 512, 22);
    x.fillRect(0, 170, 512, 22);
    x.font = "700 104px Arial, sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("AMITHA", 256, 100);
    const face = new THREE.CanvasTexture(c);
    face.colorSpace = THREE.SRGBColorSpace;
    card = new THREE.Group();
    add(card, new THREE.BoxGeometry(0.5, 0.19, 0.015), [WHITE, WHITE, WHITE, WHITE, new THREE.MeshBasicMaterial({ map: face, color: "#d8d8d8" }), WHITE], [0, 0.17, 0.02]);
    body.add(card);
  }

  const p = (n) => V(n[0], n[1], n[2]);
  const q = V(0, 0, 0);
  function pose(s, t) {
    body.rotation.y = s.turn[0];
    const hip = p(s.hip);
    torso.position.copy(hip);
    torso.rotation.set(s.lean[1] * 2, 0, -s.lean[0] * 2);
    torso.updateMatrix();
    const on = (x, y, z) => V(x, y, z).applyMatrix4(torso.matrix);
    head.position.copy(on(0, 0.73, 0.015));
    head.rotation.set(s.head[1], s.head[0], s.head[2]);
    head.updateMatrix();
    const knees = [];
    [["ha", "ea", "fa", "ka", -1], ["hb", "eb", "fb", "kb", 1]].forEach(([h, e, f, k, side], i) => {
      const sh = on(side * 0.178, 0.445, 0);
      const wrist = p(s[h]);
      const elbow = bend(sh, wrist, 0.27, 0.26, p(s[e]));
      const arm = arms[i];
      stretch(arm.up, sh, elbow);
      stretch(arm.down, elbow, wrist);
      arm.start.position.copy(sh);
      arm.joint.position.copy(elbow);
      arm.end.position.copy(wrist);
      arm.end.quaternion.copy(arm.down.quaternion);

      const top = on(side * 0.085, -0.02, 0);
      const ankle = p(s[f]);
      const knee = bend(top, ankle, 0.42, 0.42, p(s[k]));
      const leg = legs[i];
      stretch(leg.up, top, knee);
      stretch(leg.down, knee, ankle);
      leg.start.position.copy(top);
      leg.joint.position.copy(knee);
      leg.end.position.copy(ankle);
      leg.end.rotation.y = Math.atan2(s[k][0], s[k][2]) * 0.8;
      knees.push(knee);
      if (rings.length) {
        rings[i].position.lerpVectors(elbow, wrist, 0.86);
        rings[i].quaternion.copy(arm.down.quaternion);
        rings[i + 2].position.lerpVectors(knee, ankle, 0.86);
        rings[i + 2].quaternion.copy(leg.down.quaternion);
      }
    });
    if (fan) {
      const a = fan.geometry.attributes.position;
      const from = on(0, 0.04, 0.12);
      const [l, r] = knees;
      const drop = V((l.x + r.x) / 2, Math.min(l.y, r.y) - 0.24, Math.max(l.z, r.z) + 0.06);
      for (let i = 0; i <= PLEATS; i++) {
        const k = i / PLEATS;
        q.copy(l).multiplyScalar((1 - k) ** 2).addScaledVector(drop, 2 * k * (1 - k)).addScaledVector(r, k * k);
        const fold = (i % 2 ? 0.03 : -0.012) + 0.05;
        [0, 0.8, 0.82, 1].forEach((m, j) => a.setXYZ(i * 4 + j, from.x + (q.x - from.x) * m, from.y + (q.y - from.y) * m, from.z + (q.z - from.z) * m + fold * m));
      }
      a.needsUpdate = true;
      fan.geometry.computeVertexNormals();
    }
    plait.forEach((o, i) => {
      const k = i / plait.length;
      const start = V(0, look.kind === "dance" ? -0.04 : 0.06, -0.18).applyMatrix4(head.matrix);
      const len = look.kind === "dance" ? 0.72 : 0.26;
      o.position.set(start.x + Math.sin(t * 4 - k * 2) * 0.05 * k - s.head[0] * 0.1 * k, start.y - len * k, start.z - Math.sin(k * 3) * 0.04);
    });
    if (racket) {
      racket.position.copy(arms[1].end.position);
      racket.quaternion.setFromUnitVectors(UP, p(s.racket).normalize());
    }
    if (card) {
      card.position.copy(arms[1].end.position);
      card.rotation.y = -s.turn[0];
    }
  }
  return { g, pose, mouth };
}

// ---------- the scene ----------
export function makePeople(scene, calm) {
  const stage = new THREE.Group();
  stage.visible = false;
  scene.add(stage);
  stage.add(new THREE.HemisphereLight("#dfe6ff", "#3a2a4a", 1.7));
  const sun = new THREE.DirectionalLight("#fff0d8", 2.1);
  sun.position.set(-2, 4, 5);
  const rimLight = new THREE.DirectionalLight("#5fb4ff", 2.2);
  rimLight.position.set(3, 3, -4);
  stage.add(sun, sun.target, rimLight, rimLight.target);

  const cast = [
    { look: { kind: "dance", top: "#0f8f6b", low: "#c2185b", fan: "#e0326e" }, moves: DANCE, light: "#ffbf47" },
    { look: { kind: "squash", top: "#19a7c4", low: "#a8683f", skirt: "#b9b6b0", shoe: "#b9b6b0" }, moves: SQUASH, light: "#5dffa8" },
    { look: { kind: "mun", top: "#24407c", low: "#1b2645", shoe: "#14161f" }, moves: TALK, light: "#5fe7ff" },
    { look: { kind: "casual", top: "#f2a93b", low: "#34517f", shoe: "#b9b6b0" }, moves: LOOK, light: "#ff5fb4" },
  ].map((c) => {
    const f = figure(c.look);
    const g = new THREE.Group();
    g.add(f.g);
    // A small lit base, like a figurine
    add(g, new THREE.CylinderGeometry(0.62, 0.68, 0.07, 48), mat("#141b38"), [0, -0.035, 0]);
    const ring = add(g, new THREE.TorusGeometry(0.63, 0.014, 8, 64), glow(c.light), [0, 0.002, 0]);
    ring.rotation.x = Math.PI / 2;
    stage.add(g);
    return { ...f, moves: c.moves, light: c.light, box: g, want: 0, pop: 0, x: 0, goX: 0, size: 1, goSize: 1, t: 0, solo: 0, goSolo: 0 };
  });
  const [dancer, player, delegate, me] = cast;

  // Behind the dancer: a ring of light
  const halo = new THREE.Group();
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    add(halo, ball, glow("#ffb03a", 0.95), [Math.cos(a) * 0.98, Math.sin(a) * 0.98, 0], [0.022, 0.05, 0.022]).rotation.z = a - Math.PI / 2;
  }
  halo.position.set(0, 0.95, -0.35);
  dancer.box.add(halo);

  // The squash wall and the ball
  const court = new THREE.Group();
  const wall = add(court, new THREE.PlaneGeometry(1.5, 1.6), glow("#5dffa8", 0.025), [-1.3, 0.8, 0.1]);
  wall.rotation.y = 0.95;
  wall.material.side = THREE.DoubleSide;
  for (const [y, c] of [[0.42, "#ff5f6e"], [0.95, "#ff5f6e"], [1.6, "#5dffa8"], [0, "#5dffa8"]]) {
    const l = add(wall, rod, glow(c, 0.85), [0, y - 0.8, 0], [0.007, 1.5, 0.007]);
    l.rotation.z = Math.PI / 2;
  }
  player.box.add(court);
  const shot = add(court, ball, glow("#ffe45c"), [0, 0, 0], 0.04);
  const tail = Array.from({ length: 7 }, (_, i) => add(court, ball, glow("#ffe45c", 0.4 - i * 0.05), [0, 0, 0], 0.034 - i * 0.004));
  const flash = add(wall, new THREE.RingGeometry(0.8, 1, 32), glow("#ffe45c", 0), [0, 0, 0.01], 0.1);
  const A = V(0.42, 0.8, 0.66);
  const B = V(-1.25, 1.12, 0.12);
  const C = V(-0.35, 0.04, 0.6);
  const path = (t, out) => {
    const k = (((t - 0.7) % LAP) + LAP) % LAP;
    const [a, b, s, lift] = k < 0.32 ? [A, B, k / 0.32, 0.06] : k < 0.85 ? [B, C, (k - 0.32) / 0.53, 0.24] : [C, A, (k - 0.85) / (LAP - 0.85), 0.42];
    out.lerpVectors(a, b, s);
    out.y += Math.sin(s * Math.PI) * lift;
    return k;
  };

  // The lectern, a microphone and sound waves
  const desk = new THREE.Group();
  add(desk, new THREE.BoxGeometry(0.72, 0.86, 0.3), mat("#6b4226"), [0, 0.43, 0.42]);
  add(desk, new THREE.BoxGeometry(0.82, 0.05, 0.4), mat("#8a5a36"), [0, 0.88, 0.42]);
  const seal = add(desk, new THREE.TorusGeometry(0.15, 0.01, 8, 40), glow("#8fd0ff"), [0, 0.5, 0.575]);
  add(seal, new THREE.TorusGeometry(0.075, 0.006, 8, 32), glow("#8fd0ff"), [0, 0, 0], [0.9, 2, 1]);
  add(seal, rod, glow("#8fd0ff"), [0, 0, 0], [0.006, 0.3, 0.006]);
  add(seal, rod, glow("#8fd0ff"), [0, 0, 0], [0.006, 0.3, 0.006]).rotation.z = Math.PI / 2;
  add(desk, rod, DARK, [-0.12, 0.98, 0.5], [0.008, 0.2, 0.008]);
  add(desk, ball, mat("#2b2f3a"), [-0.12, 1.09, 0.5], 0.03);
  const waves = [0, 1, 2].map(() => add(desk, new THREE.TorusGeometry(1, 0.03, 6, 28, 1.3), glow("#5fe7ff", 0), [0.1, 1.55, 0.2]));
  delegate.box.add(desk);

  // The story: three lights rise from the three figurines and become one small network
  const web = new THREE.Group();
  const layers = [[-0.62, 0, 0.62], [-0.78, -0.26, 0.26, 0.78], [0]];
  const nodes = layers.map((row, j) => row.map((x) => V(x, 1.98 + j * 0.3, 0)));
  const nodeMesh = nodes.map((row, j) => row.map((n, i) => add(web, ball, glow(j ? (j === 2 ? "#ff5fb4" : "#a88bff") : cast[i].light), n.toArray(), 0.001)));
  const links = [];
  for (let j = 0; j < 2; j++) for (const a of nodes[j]) for (const b of nodes[j + 1]) {
    const l = add(web, rod, glow("#8fa8ff", 0));
    stretch(l, a, b, 0.005);
    links.push({ l, a, b, j, dot: add(web, ball, glow("#ffffff", 0), [0, 0, 0], 0.016), off: Math.random() });
  }
  stage.add(web);

  let act = null; // the running sequence
  let t = 0;
  let clock = 0;
  let spread = 0;
  let net = 0;
  let netGo = 0;
  const risen = [0, 0, 0];

  function layout(ids, gap = 0) {
    cast.forEach((c, i) => {
      const n = ids.indexOf(i);
      c.want = n < 0 ? 0 : 1;
      if (n < 0) return;
      c.goX = (n - (ids.length - 1) / 2) * gap;
      if (c.pop === 0) {
        c.x = c.goX;
        c.t = 0;
      }
    });
    act.width = ids.length > 1 ? (ids.length - 1) * gap + 2 : ids[0] === 1 ? 3 : 2.1;
  }
  const lit = (i) => cast.forEach((c, n) => (c.goSolo = i === undefined ? 0 : n === i ? 1 : -1));

  // Each entry: the second it starts, and what happens
  const home = (say, done) => [
    [0, () => (layout([0]), say("Bharatanatyam", "17 years"))],
    [8.6, () => (layout([1]), say("Squash"))],
    [14.9, () => (layout([2]), say("Model United Nations", "Secretary General, VVMUN 2022"))],
    [20.7, () => (say(""), layout([0, 1, 2], 1.5), done())],
  ];
  const story = (say, done) => [
    [0, () => (layout([0, 1, 2], 1.5), lit(0), say("Dance taught me to see patterns."))],
    [3.6, () => (lit(1), say("Squash taught me to read the next move."))],
    [7.2, () => (lit(2), say("MUN taught me to ask better questions."))],
    [10.8, () => (lit(), layout([3]), (netGo = 1), say("Then I found AI, where I need all three."))],
    [15.6, () => (say(""), done())],
  ];

  function play(id, say, done) {
    const again = act?.id === "home" && id === "story";
    act = { id, i: 0, width: 2.1, spread: 1 };
    t = 0;
    netGo = net = 0;
    risen.fill(0);
    lit();
    stage.visible = true;
    if (!again) cast.forEach((c) => (c.pop = c.want = 0));
    act.list = (id === "home" ? home : story)(say, done);
    if (calm) {
      act.i = act.list.length;
      layout(id === "home" ? [0, 1, 2] : [3], 1.5);
      cast.forEach((c) => ((c.pop = c.want), (c.x = c.goX)));
      net = netGo = id === "home" ? 0 : 1;
      risen.fill(netGo);
      done();
    }
  }
  function stop() {
    if (!act) return;
    act.list = [];
    act.gone = true;
    cast.forEach((c) => (c.want = 0));
    netGo = 0;
  }

  const spot = V(0, 0, 0);
  const ORBS = 0.0165;
  let unit = 0;
  // ground: the point on the map. room: the free width and height on the screen, as shares of the height
  function frame(dt, camera, ground, room) {
    if (!act) return;
    t += dt;
    if (!calm) clock += dt;
    while (act.list[act.i] && t >= act.list[act.i][0]) act.list[act.i++][1]();
    if (act.gone && cast.every((c) => c.pop === 0)) {
      act = null;
      stage.visible = false;
      return;
    }
    // Stand on the map, in front of it, and face the camera
    spot.subVectors(ground, camera.position).multiplyScalar(0.8);
    const far = spot.length();
    stage.position.copy(camera.position).add(spot);
    stage.quaternion.copy(camera.quaternion);
    stage.rotateX(0.17);
    const tall = act.id === "home" ? 1.95 : 2.75;
    const goal = Math.min(room.h / tall, room.w / act.width) * 2 * far * Math.tan((16 * Math.PI) / 180);
    unit = unit && stage.visible && !calm ? unit + (goal - unit) * Math.min(1, dt * 4) : goal;
    stage.scale.setScalar(unit);
    const several = act.width > 4;
    spread += ((several ? 1 : 0) - spread) * Math.min(1, dt * 6);

    cast.forEach((c, i) => {
      c.pop = clamp(c.pop + (c.want ? dt / 0.7 : -dt / 0.35), 0, 1);
      if (calm) c.pop = c.want;
      c.box.visible = c.pop > 0.01;
      if (!c.box.visible) return;
      c.x += (c.goX - c.x) * Math.min(1, dt * 5);
      c.solo += (c.goSolo - c.solo) * Math.min(1, dt * 5);
      const k = c.want ? spring(c.pop) : c.pop * c.pop;
      c.box.position.set(c.x, 0, c.solo * 0.12);
      c.box.scale.setScalar(Math.max(0.01, k * (1 + c.solo * 0.09)));
      c.box.rotation.y = (1 - ease(c.pop)) * -3;
      if (!calm) c.t += dt * (c.solo < -0.5 ? 0.35 : 1);
      const still = i === 0 ? 0 : i === 1 ? 0.5 : i === 2 ? 1 : 0;
      c.pose(sample(c.moves, STAND, calm ? still : c.t), clock);
    });
    halo.scale.setScalar(1 - 0.12 * spread);
    halo.rotation.z = clock * 0.35;
    halo.children.forEach((o, i) => (o.material.opacity = 0.55 + 0.4 * Math.sin(clock * 5 + i * 1.7)));
    halo.visible = !several;
    court.visible = !several && !calm;
    if (court.visible) {
      const k = path(player.t, shot.position);
      tail.forEach((o, i) => path(player.t - (i + 1) * ORBS, o.position));
      const f = clamp((k - 0.32) / 0.4, 0, 1);
      flash.material.opacity = k > 0.32 ? (1 - f) * 0.9 : 0;
      flash.scale.setScalar(0.06 + f * 0.24);
      flash.position.set(0, 0.32, 0.01);
    }
    const talking = delegate.t % 4.7 > 2.4;
    delegate.mouth.scale.y = talking ? 1 + Math.abs(Math.sin(clock * 11)) * 0.9 : 1;
    waves.forEach((w, i) => {
      const k = (clock * 0.9 + i / 3) % 1;
      w.scale.setScalar(0.14 + k * 0.36);
      w.rotation.z = -0.65;
      w.position.set(0.12, 1.57, 0.2);
      w.material.opacity = talking && !calm ? Math.sin(k * Math.PI) * 0.8 : 0;
    });

    // The lights and the network
    net += (netGo - net) * Math.min(1, dt * 2.2);
    web.visible = act.id === "story";
    if (!web.visible) return;
    const steps = act.i - 1;
    for (let i = 0; i < 3; i++) {
      if (steps >= i && !act.gone) risen[i] = Math.min(1, risen[i] + dt / 2.2);
      const k = ease(clamp(risen[i] * 1.4 - 0.4, 0, 1));
      const n = nodeMesh[0][i];
      const from = cast[i].goX || (i - 1) * 1.5;
      n.position.set(THREE.MathUtils.lerp(from, nodes[0][i].x, k) + Math.sin(k * Math.PI * 2) * 0.12, THREE.MathUtils.lerp(1.1, nodes[0][i].y, k), 0.35 * (1 - k));
      n.scale.setScalar(act.gone ? 0.001 : Math.max(0.001, 0.055 * Math.min(1, risen[i] * 4)));
    }
    nodeMesh.slice(1).flat().forEach((n, i) => n.scale.setScalar(Math.max(0.001, 0.05 * net * (1 + 0.15 * Math.sin(clock * 4 + i)))));
    for (const { l, a, b, j, dot, off } of links) {
      l.material.opacity = net * 0.5;
      const k = (clock * 0.55 + off + j * 0.4) % 1;
      dot.position.lerpVectors(a, b, k);
      dot.material.opacity = calm ? 0 : net * Math.sin(k * Math.PI);
    }
  }
  return { play, stop, frame, get on() { return !!act; } };
}
