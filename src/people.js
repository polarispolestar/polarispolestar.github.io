// Small figures on the map: the person behind the page at Salem, and the teams at PSG.
// The face, the hair and the shirt follow my GitHub picture. A pose is a set of points (hips, hands, feet).
// The arms and legs bend by themselves to reach them.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const clamp = THREE.MathUtils.clamp;
const ease = (k) => k * k * (3 - 2 * k);
const soft = (color, more) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0, ...more });
const SKIN = soft("#dc9c6c");
const HAIR = soft("#15131f");
const BLUE = soft("#3d50d8");
const PINK = soft("#c23a8e");
const GREY = soft("#59627f");
const YELLOW = soft("#d9a531");
const PAPER = soft("#cfc6b2");
const STRING = soft("#aeb6c8");
const PLATE = soft("#2c3a66");
// Shirt and trousers
const CLOTHES = { sing: ["#6a48a8", "#3a4266"], read: ["#b0702c", "#3a4266"], play: ["#c9ccd2", "#2b4a94"], speak: ["#27346a", "#27346a"], lead: ["#1f7a74", "#3a4266"], me: ["#333a70", "#4a6cae"] };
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
  hip: [0, 0.86, 0], lean: [0, 0], head: [0, 0, 0], turn: [0],
  ha: [-0.27, 0.86, 0.08], hb: [0.27, 0.86, 0.08], ea: [-0.4, 0, -1], eb: [0.4, 0, -1],
  fa: [-0.11, 0.05, 0], fb: [0.11, 0.05, 0], ka: [-0.1, 0, 1], kb: [0.1, 0, 1], racket: [0.3, 1, 0.3],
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
  for (const n in STAND) {
    const a = keys[i][1][n] || STAND[n];
    const b = keys[i + 1][1][n] || STAND[n];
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


// Singing, leading and the story
const sing1 = { ...STAND, ha: [-0.26, 1.1, 0.3], hb: [0.26, 1.1, 0.3], ea: [-0.8, -1, 0], eb: [0.8, -1, 0], head: [0, -0.06, 0.05] };
const singA = { ...sing1, hb: [0.56, 1.24, 0.24], lean: [0.02, 0], head: [0.25, -0.1, -0.08] };
const singB = mirror(singA);
const singC = { ...sing1, ha: [-0.52, 1.42, 0.2], hb: [0.52, 1.42, 0.2], head: [0, -0.2, 0] };
const SING = [[0, sing1], [0.9, singA], [1.5, singA], [2.4, sing1], [3.2, singB], [3.8, singB], [4.8, singC], [5.6, singC], [6.6, sing1]];

// Reading, on a pile of books. One hand turns the page.
const SIT = { ...STAND, turn: [0.4], hip: [0, 0.52, -0.06], lean: [0, 0.03], head: [0, 0.3, 0], ha: [-0.19, 0.84, 0.3], hb: [0.19, 0.84, 0.3], ea: [-0.7, -1, -0.2], eb: [0.7, -1, -0.2], fa: [-0.1, 0.05, 0.4], fb: [0.1, 0.05, 0.4], ka: [-0.12, 1, 1], kb: [0.12, 1, 1] };
const PAGE = 2.8;
const READ = [[0, SIT], [0.35, { ...SIT, ha: [-0.12, 0.95, 0.24], head: [-0.12, 0.3, 0] }], [0.8, { ...SIT, ha: [0.06, 0.98, 0.22], head: [0.1, 0.28, 0] }], [1.4, SIT], [2.1, { ...SIT, head: [0.06, 0.32, 0.03] }], [PAGE, SIT]];

const wave1 = { ...STAND, hb: [0.42, 1.52, 0.16], eb: [1, -0.6, 0], head: [0.1, -0.04, 0] };
const wave2 = { ...wave1, hb: [0.58, 1.46, 0.16] };
const wide1 = { ...STAND, ha: [-0.46, 1.06, 0.28], hb: [0.46, 1.06, 0.28], ea: [-0.6, -1, -0.3], eb: [0.6, -1, -0.3], head: [-0.25, -0.02, 0] };
const LEAD = [[0, wave1], [0.35, wave2], [0.7, wave1], [1.05, wave2], [1.4, wave1], [2.3, wide1], [3, wide1], [3.9, { ...wide1, hb: [0.4, 1.24, 0.32], head: [0.28, 0, 0] }], [4.8, wide1], [5.8, wave1]];

const hold = { ...STAND, head: [0, 0.12, 0], ha: [-0.5, 1.06, 0.3], hb: [0.5, 1.06, 0.3], ea: [-0.6, -1, -0.2], eb: [0.6, -1, -0.2] };
const HOLD = [[0, hold], [2, { ...hold, head: [0.2, 0.08, 0.04], ha: [-0.52, 1.14, 0.26] }], [4, hold]];
const look1 = { ...STAND, head: [-0.4, 0.2, 0], ha: [-0.3, 1.0, 0.2] };
const LOOK = [[0, look1], [2.4, mirror({ ...look1, head: [-0.4, 0.2, 0] })], [4.8, look1]];
const wonder = { ...STAND, head: [0, -0.24, 0], ha: [-0.42, 1.14, 0.26], hb: [0.42, 1.14, 0.26], ea: [-0.6, -1, -0.2], eb: [0.6, -1, -0.2] };
const WONDER = [[0, wonder], [2, { ...wonder, head: [0.12, -0.28, 0.04], ha: [-0.46, 1.22, 0.24], hb: [0.46, 1.22, 0.24] }], [4, wonder]];

// ---------- one figure ----------
const picture = (w, h, draw) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"));
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
};
const print = (w, h, draw) => soft("#ffffff", { map: picture(w, h, draw), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 });
const face = (singing) =>
  print(512, 512, (x) => {
    x.lineCap = "round";
    const oval = (cx, cy, rx, ry, color) => {
      x.fillStyle = color;
      x.beginPath();
      x.ellipse(cx, cy, rx, ry, 0, 0, 7);
      x.fill();
    };
    const curve = (color, width, a, b, c) => {
      x.strokeStyle = color;
      x.lineWidth = width;
      x.beginPath();
      x.moveTo(...a);
      x.quadraticCurveTo(...b, ...c);
      x.stroke();
    };
    for (const s of [-1, 1]) {
      const cx = 256 + s * 90;
      oval(cx, 222, 24, 30, "#24130f");
      oval(cx, 229, 15, 17, "#6b3a26");
      oval(cx + 8, 210, 8, 8, "#ffffff");
      curve("#17131f", 10, [cx - s * 28, 206], [cx, 176], [cx + s * 42, 196]);
      curve("#17131f", 11, [cx - s * 34, 152], [cx + s * 8, 128], [cx + s * 46, 150]);
    }
    curve("#b87650", 8, [246, 292], [258, 302], [270, 292]);
    if (singing) {
      oval(256, 366, 36, 40, "#b8365a");
      oval(256, 366, 25, 29, "#5a1626");
    } else curve("#b8365a", 14, [192, 346], [256, 404], [320, 346]);
  });

// The shirt from the hem to the neck, as [height, radius], and what is printed on it in the same measures
const TRUNK = [[-0.15, 0.206], [-0.07, 0.194], [0.02, 0.17], [0.1, 0.143], [0.19, 0.128], [0.3, 0.143], [0.39, 0.158], [0.445, 0.142], [0.485, 0.09], [0.51, 0.05]];
// The squash T-shirt hangs straight and stops at the hips
const TEE = [[-0.05, 0.176], [0.02, 0.174], [0.1, 0.166], [0.19, 0.16], [0.3, 0.161], [0.39, 0.164], [0.445, 0.145], [0.485, 0.09], [0.51, 0.055]];
const outline = (list) => new THREE.CatmullRomCurve3(list.map(([y, r]) => V(r, y, 0))).getPoints(48);
const trunk = outline(TRUNK);
const tee = outline(TEE);
const both = (pts) => [pts, pts.map(([a, b]) => [-a, b])];
const neckline = [[-0.052, 0.5], [0.052, 0.5], [0, 0.37]];
const band = (low, high) => [[-0.5, low], [0.5, low], [0.5, high], [-0.5, high]];
const PRINTS = {
  me: [["#dc9c6c", [neckline]], ["#5a63a8", both([[0.045, 0.505], [0.075, 0.49], [0.1, 0.42], [0.055, 0.37], [0, 0.365]])], ["#1d2148", [[[-0.003, 0.37], [0.003, 0.37], [0.003, -0.15], [-0.003, -0.15]]]], ["#a5add8", [0.29, 0.19, 0.09, -0.01].map((y) => [[0.012, y], [0.024, y], [0.024, y + 0.012], [0.012, y + 0.012]])]],
  sing: [["#dc9c6c", [neckline]], ["#9477cc", both([[0.05, 0.505], [0.066, 0.5], [0, 0.34], [0, 0.37]])]],
  read: [["#dc9c6c", [neckline]], ["#d39a58", [...both([[0.05, 0.505], [0.066, 0.5], [0, 0.34], [0, 0.37]]), band(-0.15, -0.115)]]],
  play: [["#2b4a94", [band(0.474, 0.52)]]],
  speak: [["#d3d6de", [[[-0.06, 0.505], [0.06, 0.505], [0, 0.2]]]], ["#dc9c6c", [neckline]], ["#40519a", both([[0.05, 0.505], [0.08, 0.49], [0.1, 0.38], [0.055, 0.28], [0, 0.2]])], ["#141b3c", [[[-0.003, 0.2], [0.003, 0.2], [0.003, -0.15], [-0.003, -0.15]]]]],
  lead: [["#d3d6de", [[[-0.06, 0.505], [0.06, 0.505], [0, 0.22]]]], ["#dc9c6c", [neckline]], ["#2f9a92", both([[0.05, 0.505], [0.08, 0.49], [0.1, 0.39], [0.055, 0.3], [0, 0.22]])], ["#12504c", [[[-0.003, 0.22], [0.003, 0.22], [0.003, -0.15], [-0.003, -0.15]]]], ["#d9a531", [[[0.075, 0.345], [0.1, 0.345], [0.1, 0.32], [0.0875, 0.305], [0.075, 0.32]]]]],
};
const cut = (look) => (look === "play" ? tee : trunk);
const shirtMap = (look) =>
  picture(1024, 512, (x) => {
    x.fillStyle = CLOTHES[look][0];
    x.fillRect(0, 0, 1024, 512);
    const trunk = cut(look);
    const at = ([a, b]) => {
      let i = 1;
      while (i < trunk.length - 1 && trunk[i].y < b) i++;
      const k = clamp((b - trunk[i - 1].y) / (trunk[i].y - trunk[i - 1].y), 0, 1);
      const r = trunk[i - 1].x + (trunk[i].x - trunk[i - 1].x) * k;
      return [512 + (a / r / Math.PI) * 512, 512 - ((i - 1 + k) / (trunk.length - 1)) * 512];
    };
    for (const [color, list] of PRINTS[look]) {
      x.fillStyle = color;
      for (const pts of list) {
        x.beginPath();
        pts.forEach((a, i) => {
          const b = pts[(i + 1) % pts.length];
          for (let j = 0; j < 10; j++) x.lineTo(...at([a[0] + ((b[0] - a[0]) * j) / 10, a[1] + ((b[1] - a[1]) * j) / 10]));
        });
        x.fill();
      }
    }
  });

// The Bharatanatyam dancer has a costume of her own: a pleated fan, temple jewellery, flowers and a long plait
function dancer() {
  const mat = (color, more) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, userData: { shine: 0.36 }, ...more });
  const skin = mat("#a8683f");
  const black = mat("#17100f", { roughness: 0.45 });
  const gold = mat("#f0b53c", { roughness: 0.3, metalness: 0.35, emissive: "#6b4200", emissiveIntensity: 0.5 });
  const white = mat("#c9c4ba");
  const orange = mat("#ff8a2a");
  const dark = new THREE.MeshBasicMaterial({ color: "#120b0b" });
  const red = mat("#c8203a");
  const green = mat("#0f8f6b");
  const pink = mat("#c2185b");
  const FAN = "#e0326e";
  const ball = new THREE.SphereGeometry(1, 28, 20);
  const rod = new THREE.CylinderGeometry(1, 1, 1, 24);
  const cone = (top, low) => new THREE.CylinderGeometry(top, low, 1, 28);
  const g = new THREE.Group();
  const body = new THREE.Group();
  const torso = new THREE.Group();
  const head = new THREE.Group();
  g.add(body);
  body.add(torso, head);

  // From the hips (0) to the neck (0.54)
  add(torso, cone(0.165, 0.115), green, [0, 0.33, 0], [1, 0.26, 0.68]);
  add(torso, ball, green, [0, 0.45, 0], [0.168, 0.07, 0.112]);
  add(torso, cone(0.115, 0.16), pink, [0, 0.1, 0], [1, 0.22, 0.74]);
  add(torso, ball, pink, [0, 0, 0], [0.165, 0.11, 0.125]);
  add(torso, rod, skin, [0, 0.54, 0], [0.05, 0.12, 0.05]);

  // Head
  add(head, ball, skin, [0, 0, 0], [0.158, 0.178, 0.158]);
  add(head, new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, 0, 1.75), black, [0, 0.018, -0.018], [0.172, 0.182, 0.17]).rotation.x = -0.62;
  for (const s of [-1, 1]) {
    add(head, ball, white, [s * 0.058, 0.005, 0.14], [0.03, 0.022, 0.014]);
    add(head, ball, dark, [s * 0.058, 0.005, 0.15], [0.016, 0.02, 0.01]);
    add(head, rod, black, [s * 0.06, 0.05, 0.146], [0.006, 0.052, 0.006]).rotation.z = Math.PI / 2 - s * 0.16;
    add(head, ball, skin, [s * 0.158, -0.01, 0], [0.02, 0.036, 0.024]);
  }
  add(head, ball, skin, [0, -0.03, 0.158], [0.016, 0.02, 0.016]);
  add(head, new THREE.TorusGeometry(0.034, 0.008, 8, 20, 2.4), red, [0, -0.062, 0.143]).rotation.z = -Math.PI / 2 - 1.2;
  const plait = Array.from({ length: 11 }, (_, i) => add(body, ball, i % 3 === 2 ? gold : black, [0, 0, 0], 0.05 - i * 0.002));

  // Temple jewellery, flowers and a red mark
  for (let i = -4; i <= 4; i++) add(head, ball, gold, [Math.sin(i * 0.29) * 0.17, 0.092 + Math.cos(i * 0.29) * 0.03, Math.cos(i * 0.29) * 0.135], 0.015);
  add(head, ball, gold, [0, 0.082, 0.156], [0.018, 0.026, 0.01]);
  add(head, ball, red, [0, 0.045, 0.16], [0.011, 0.014, 0.007]);
  for (let i = 0; i < 13; i++) {
    const a = (i / 12) * Math.PI;
    add(head, ball, i % 4 === 3 ? orange : white, [Math.cos(a) * 0.16, 0.06 + Math.sin(a) * 0.13, -0.09], 0.028);
  }
  for (const s of [-1, 1]) add(head, ball, gold, [s * 0.166, -0.06, 0.015], [0.022, 0.034, 0.022]);
  for (const [r, y] of [[0.075, 0.475], [0.1, 0.44]]) add(torso, new THREE.TorusGeometry(r, 0.012, 8, 32), gold, [0, y, 0.028]).rotation.x = 1.15;
  add(torso, new THREE.TorusGeometry(0.135, 0.02, 8, 36), gold, [0, 0.185, 0], [1, 0.76, 1]).rotation.x = Math.PI / 2;
  add(torso, new THREE.BoxGeometry(0.075, 0.33, 0.012), mat(FAN), [0.01, 0.335, 0.108]).rotation.set(-0.12, 0, 0.62);

  // Arms and legs
  const limb = (r1, r2, r3, m1, m2, end) => {
    const o = { up: add(body, cone(r2, r1), m1), down: add(body, cone(r3, r2), m2), joint: add(body, ball, m1, [0, 0, 0], r2 * 1.02), start: add(body, ball, m1, [0, 0, 0], r1 * 1.02), end };
    body.add(end);
    return o;
  };
  const hand = () => {
    const h = new THREE.Group();
    add(h, ball, skin, [0, 0.03, 0], [0.036, 0.055, 0.024]);
    add(h, ball, red, [0, 0.076, 0], [0.026, 0.026, 0.018]);
    return h;
  };
  const foot = () => {
    const f = new THREE.Group();
    add(f, ball, skin, [0, 0, 0.055], [0.052, 0.045, 0.115]);
    add(f, ball, red, [0, -0.004, 0.13], [0.04, 0.03, 0.045]);
    return f;
  };
  const arms = [0, 1].map(() => limb(0.056, 0.044, 0.034, green, skin, hand()));
  const legs = [0, 1].map(() => limb(0.11, 0.0875, 0.075, pink, pink, foot()));
  const rings = [0, 1, 2, 3].map((i) => add(body, rod, gold, [0, 0, 0], i < 2 ? [0.042, 0.05, 0.042] : [0.075, 0.07, 0.075]));

  // The pleated fan of the costume opens between the knees
  const PLEATS = 22;
  const geo = new THREE.BufferGeometry();
  const color = [];
  const index = [];
  const silk = new THREE.Color(FAN);
  const hem = new THREE.Color("#f0b53c");
  for (let i = 0; i <= PLEATS; i++) for (const c of [silk, silk, hem, hem]) color.push(c.r, c.g, c.b);
  for (let i = 0; i < PLEATS; i++)
    for (let j = 0; j < 3; j++) {
      const a = i * 4 + j;
      index.push(a, a + 1, a + 4, a + 1, a + 5, a + 4);
    }
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((PLEATS + 1) * 12), 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
  geo.setIndex(index);
  const fan = add(body, geo, mat("#ffffff", { vertexColors: true, side: THREE.DoubleSide, flatShading: true }));
  fan.frustumCulled = false;

  const p = (n) => V(n[0], n[1], n[2]);
  const q = V(0, 0, 0);
  function pose(s, t = 0) {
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
      rings[i].position.lerpVectors(elbow, wrist, 0.86);
      rings[i].quaternion.copy(arm.down.quaternion);
      rings[i + 2].position.lerpVectors(knee, ankle, 0.86);
      rings[i + 2].quaternion.copy(leg.down.quaternion);
    });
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
    plait.forEach((o, i) => {
      const k = i / plait.length;
      const start = V(0, -0.04, -0.18).applyMatrix4(head.matrix);
      o.position.set(start.x + Math.sin(t * 4 - k * 2) * 0.05 * k - s.head[0] * 0.1 * k, start.y - 0.72 * k, start.z - Math.sin(k * 3) * 0.04);
    });
  }
  return { g, pose };
}

// look: which clothes. person: false for the plain people in a crowd
function figure(look, { person = true, long = true } = {}) {
  const seg = person ? 36 : 10;
  const [shirt, trousers] = CLOTHES[look].map((c) => soft(c));
  const g = new THREE.Group();
  const body = new THREE.Group();
  const torso = new THREE.Group();
  const head = new THREE.Group();
  g.add(body);
  body.add(torso, head);
  const ball = new THREE.SphereGeometry(1, seg, person ? 24 : 7);
  const rod = new THREE.CylinderGeometry(1, 1, 1, seg);
  const cone = (top, low) => new THREE.CylinderGeometry(top, low, 1, seg);
  const tied = look === "play";

  const profile = (person ? cut(look) : trunk.filter((_, i) => i % 6 === 0)).map((p) => new THREE.Vector2(p.x, p.y));
  add(torso, new THREE.LatheGeometry(profile, seg, Math.PI), person ? soft("#ffffff", { map: shirtMap(look), side: THREE.DoubleSide }) : shirt, [0, 0, 0], [1, 1, 0.72]);
  add(torso, ball, trousers, [0, -0.02, 0], look === "play" ? [0.164, 0.11, 0.118] : [0.152, 0.1, 0.108]);
  add(torso, rod, SKIN, [0, 0.54, 0], [0.046, 0.13, 0.046]);

  // The head and the face
  add(head, ball, SKIN, [0, 0, 0], [0.15, 0.18, 0.15]);
  if (person) add(head, new THREE.SphereGeometry(1.004, 40, 32, Math.PI / 2 - 1, 2, 0.9, 1.6), face(look === "sing"), [0, 0, 0], [0.15, 0.18, 0.15]);
  else {
    for (const s of [-1, 1]) add(head, ball, HAIR, [s * 0.052, 0.005, 0.138], [0.014, 0.018, 0.01]);
    add(head, new THREE.TorusGeometry(0.045, 0.007, 4, 7, 2), HAIR, [0, -0.045, 0.137]).rotation.z = Math.PI + 0.57;
  }

  // Hair, with the blue and the pink streak
  const cap = add(head, new THREE.SphereGeometry(1, seg, person ? 24 : 8, 0, Math.PI * 2, 0, 1.72), HAIR, [0, 0.02, -0.012], [0.166, 0.184, 0.168]);
  cap.rotation.x = -0.5;
  if (person)
    for (const [s, m] of [[-1, BLUE], [1, PINK]]) {
      const streak = add(head, new THREE.SphereGeometry(1, 10, 24, Math.PI / 2 + s * 0.7 - 0.11, 0.22, 0, 1.72), m, cap.position.toArray(), [0.1675, 0.1855, 0.1695]);
      streak.rotation.copy(cap.rotation);
    }
  if (!tied && long) {
    const side = 0.98;
    const lock = [[0.148, -0.2], [0.166, -0.225], [0.186, -0.205], [0.176, -0.12], [0.17, -0.02], [0.163, 0.05], [0.148, 0.05]];
    add(head, new THREE.LatheGeometry(lock.map(([r, y]) => new THREE.Vector2(r, y)), seg, side, Math.PI * 2 - side * 2), HAIR, [0, 0, -0.008]);
    for (const [s, m] of [[-1, BLUE], [1, PINK]]) {
      add(head, ball, HAIR, [s * 0.139, -0.07, 0.08], [0.027, 0.148, 0.03]).rotation.z = s * 0.07;
      if (person) add(head, ball, m, [s * 0.146, -0.065, 0.1], [0.013, 0.12, 0.014]).rotation.z = s * 0.07;
    }
  } else {
    add(head, ball, HAIR, [0, -0.03, -0.05], [0.146, 0.13, 0.116]);
    for (const s of [-1, 1]) add(head, ball, SKIN, [s * 0.15, -0.015, 0.012], [0.018, 0.034, 0.024]);
  }
  const tail = look === "play" ? [0, 1, 2, 3, 4, 5].map((i) => add(body, ball, HAIR, [0, 0, 0], 0.056 - i * 0.006)) : [];

  // Arms and legs
  const limb = (r1, r2, r3, m1, m2, end) => {
    const o = { up: add(body, cone(r2, r1), m1), down: add(body, cone(r3, r2), m2), joint: add(body, ball, m1, [0, 0, 0], r2 * 1.01), start: add(body, ball, m1, [0, 0, 0], r1 * 1.01), end };
    body.add(end);
    return o;
  };
  const hand = () => {
    const h = new THREE.Group();
    add(h, ball, SKIN, [0, 0.032, 0], [0.034, 0.054, 0.024]);
    add(h, ball, SKIN, [0.028, 0.026, 0.01], [0.012, 0.03, 0.012]).rotation.z = -0.6;
    return h;
  };
  const foot = () => {
    const f = new THREE.Group();
    add(f, ball, look === "play" ? GREY : HAIR, [0, 0, 0.05], [0.05, 0.045, 0.11]);
    return f;
  };
  const arms = [0, 1].map(() => limb(0.053, 0.043, look === "play" ? 0.031 : 0.036, look === "play" ? SKIN : shirt, look === "play" ? SKIN : shirt, hand()));
  // Short, loose sleeves with a blue edge
  const sleeves = look === "play" ? [0, 1].map(() => [add(body, ball, shirt, [0, 0, 0], 0.063), add(body, cone(0.069, 0.062), shirt), add(body, cone(0.0715, 0.0705), trousers)]) : [];
  const legs = [0, 1].map(() => limb(0.083, 0.068, 0.058, trousers, trousers, foot()));

  let racket = null;
  if (look === "play") {
    racket = new THREE.Group();
    add(racket, rod, GREY, [0, 0.04, 0], [0.017, 0.2, 0.017]);
    add(racket, rod, YELLOW, [0, 0.23, 0], [0.009, 0.2, 0.009]);
    add(racket, new THREE.TorusGeometry(0.112, 0.011, 10, 40), YELLOW, [0, 0.46, 0], [0.88, 1.2, 1]);
    for (let i = -3; i <= 3; i++) {
      const c = Math.sqrt(1 - (i / 4) ** 2);
      add(racket, rod, STRING, [i * 0.025, 0.46, 0], [0.002, 0.26 * c, 0.002]);
      add(racket, rod, STRING, [0, 0.46 + i * 0.034, 0], [0.002, 0.19 * c, 0.002]).rotation.z = Math.PI / 2;
    }
    body.add(racket);
  }

  const p = (n) => V(n[0], n[1], n[2]);
  function pose(s, t = 0) {
    body.rotation.y = s.turn[0];
    torso.position.copy(p(s.hip));
    torso.rotation.set(s.lean[1] * 2, 0, -s.lean[0] * 2);
    torso.updateMatrix();
    const on = (x, y, z) => V(x, y, z).applyMatrix4(torso.matrix);
    head.position.copy(on(0, 0.735, 0.012));
    head.rotation.set(s.head[1], s.head[0], s.head[2]);
    head.updateMatrix();
    [["ha", "ea", "fa", "ka", -1], ["hb", "eb", "fb", "kb", 1]].forEach(([h, e, f, k, side], i) => {
      const sh = on(side * 0.158, 0.418, 0);
      const wrist = p(s[h]);
      const elbow = bend(sh, wrist, 0.27, 0.26, p(s[e]));
      const arm = arms[i];
      stretch(arm.up, sh, elbow);
      stretch(arm.down, elbow, wrist);
      arm.start.position.copy(sh);
      arm.joint.position.copy(elbow);
      arm.end.position.copy(wrist);
      arm.end.quaternion.copy(arm.down.quaternion);
      if (sleeves[i]) {
        const [cap, sleeve, trim] = sleeves[i];
        const along = (k) => sh.clone().lerp(elbow, k);
        cap.position.copy(sh);
        stretch(sleeve, sh, along(0.6));
        stretch(trim, along(0.54), along(0.62));
      }
      const top = on(side * 0.078, -0.03, 0);
      const ankle = p(s[f]);
      const knee = bend(top, ankle, 0.42, 0.42, p(s[k]));
      const leg = legs[i];
      stretch(leg.up, top, knee);
      stretch(leg.down, knee, ankle);
      leg.start.position.copy(top);
      leg.joint.position.copy(knee);
      leg.end.position.copy(ankle);
      leg.end.rotation.y = Math.atan2(s[k][0], s[k][2]) * 0.8;
    });
    tail.forEach((o, i) => {
      const k = i / tail.length;
      const start = V(0, 0.05, -0.17).applyMatrix4(head.matrix);
      o.position.set(start.x + Math.sin(t * 4 - k * 2) * 0.05 * k, start.y - 0.26 * k, start.z - Math.sin(k * 3) * 0.05);
    });
    if (racket) {
      racket.position.copy(arms[1].end.position);
      racket.quaternion.setFromUnitVectors(UP, p(s.racket).normalize());
    }
  }
  return { g, pose, hand: arms[1].end, shirt };
}
// A person in a crowd as two shapes: the shirt, which gets its own colour, and everything else
function still(long) {
  const f = figure("me", { person: false, long });
  f.pose(STAND);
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

  const plate = new THREE.CylinderGeometry(0.5, 0.52, 0.05, 72).translate(0, -0.025, 0);
  const actor = (look, moves) => {
    const f = look === "dance" ? dancer() : figure(look);
    const g = new THREE.Group();
    g.add(f.g);
    add(g, plate, PLATE);
    stage.add(g);
    return { ...f, moves, box: g, want: 0, pop: 0, x: 0, goX: 0, t: 0 };
  };
  const cast = { dance: actor("dance", DANCE), sing: actor("sing", SING), read: actor("read", READ), play: actor("play", SQUASH), speak: actor("speak", TALK), lead: actor("lead", LEAD), me: actor("me", HOLD) };
  const all = Object.values(cast);
  const line = new THREE.CylinderGeometry(1, 1, 1, 12);
  const dot = new THREE.SphereGeometry(1, 20, 14);

  // Singing: a microphone on a stand, and notes that float up
  add(cast.sing.box, line, GREY, [0, 0.012, 0.36], [0.12, 0.024, 0.12]);
  add(cast.sing.box, line, GREY, [0, 0.7, 0.36], [0.011, 1.36, 0.011]);
  const mic = add(cast.sing.box, line, HAIR, [0, 1.4, 0.32], [0.022, 0.13, 0.022]);
  mic.rotation.x = -0.6;
  add(cast.sing.box, dot, GREY, [0, 1.455, 0.28], 0.036);
  const notes = ["#6f86e8", "#d9a531", "#cf5aa4", "#6f86e8", "#d9a531", "#cf5aa4"].map((c, i) => {
    const n = new THREE.Group();
    const m = soft(c);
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

  // Reading: a pile of books, an open book whose pages turn, and stars that float out of the story
  const nook = new THREE.Group();
  nook.rotation.y = SIT.turn[0];
  cast.read.box.add(nook);
  [["#7a2f4a", 0.46, 0.05], ["#2f6a6a", 0.42, -0.08], ["#4a3f8a", 0.45, 0.1], ["#a8692f", 0.4, -0.04], ["#33518f", 0.43, 0.06]].forEach(([c, w, a], i) => {
    const b = new THREE.Group();
    b.position.set(0, 0.042 + i * 0.084, -0.1);
    b.rotation.y = a;
    for (const y of [-0.036, 0.036]) add(b, new RoundedBoxGeometry(w, 0.01, 0.32, 2, 0.004), soft(c), [0, y, 0]);
    add(b, new RoundedBoxGeometry(w, 0.08, 0.014, 2, 0.005), soft(c), [0, 0, 0.155]);
    add(b, new THREE.BoxGeometry(w - 0.03, 0.062, 0.29), PAPER, [0, 0, 0]);
    add(b, new THREE.BoxGeometry(w * 0.5, 0.012, 0.004), YELLOW, [0, 0, 0.163]);
    nook.add(b);
  });
  const book = new THREE.Group();
  book.position.set(0, 0.9, 0.36);
  book.rotation.x = 0.6;
  nook.add(book);
  const leaf = (geo, m, a) => {
    const h = new THREE.Group();
    h.rotation.y = a;
    h.add(new THREE.Mesh(geo, m));
    book.add(h);
    return h;
  };
  const cover = new RoundedBoxGeometry(0.19, 0.27, 0.012, 2, 0.005).translate(0.095, 0, 0.012);
  const block = new THREE.BoxGeometry(0.175, 0.25, 0.016).translate(0.0875, 0, 0);
  for (const a of [0.28, Math.PI - 0.28]) {
    const red = leaf(cover, soft("#8a2f52"), a);
    if (a > 1) red.children[0].position.z = -0.024;
    leaf(block, PAPER, a);
  }
  const page = leaf(new THREE.PlaneGeometry(0.18, 0.29).translate(0.09, 0.02, 0), soft("#d8d0be", { side: THREE.DoubleSide }), 0);
  const starShape = new THREE.Shape(Array.from({ length: 10 }, (_, i) => new THREE.Vector2(Math.sin((i * Math.PI) / 5), Math.cos((i * Math.PI) / 5)).multiplyScalar(i % 2 ? 0.022 : 0.05)));
  const moonShape = new THREE.Shape();
  moonShape.absarc(0, 0, 0.075, 0.9, Math.PI * 2 - 0.9, false);
  moonShape.absarc(0.047 + 0.028, 0, 0.0655, Math.PI * 2 - 1.98, 1.98, true);
  const solid = (shape) => new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 24 });
  const star = solid(starShape);
  const wonders = [YELLOW, "moon", soft("#8fa2ee"), YELLOW, soft("#cf5aa4"), YELLOW].map((m) => (m === "moon" ? add(cast.read.box, solid(moonShape), YELLOW) : add(cast.read.box, star, m)));

  // Squash: the front wall of the court and the ball
  const court = new THREE.Group();
  const wall = add(court, new THREE.PlaneGeometry(1.7, 1.7), glow("#9db7e8", 0.03), [-1.3, 0.85, 0.1]);
  wall.rotation.y = 0.95;
  for (const y of [0.42, 0.98, 1.7, 0]) add(wall, line, glow("#cdd9f5", 0.5), [0, y - 0.85, 0], [0.005, 1.7, 0.005]).rotation.z = Math.PI / 2;
  for (const x of [-0.85, 0.85]) add(wall, line, glow("#cdd9f5", 0.5), [x, 0, 0], [0.005, 1.7, 0.005]);
  cast.play.box.add(court);
  const shot = add(court, dot, YELLOW, [0, 0, 0], 0.028);
  const A = V(0.42, 0.8, 0.66);
  const B = V(-1.25, 1.12, 0.12);
  const C = V(-0.35, 0.03, 0.7);
  const path = (t, out) => {
    const k = (((t - 0.7) % LAP) + LAP) % LAP;
    const [a, b, s, lift] = k < 0.32 ? [A, B, k / 0.32, 0.06] : k < 0.85 ? [B, C, (k - 0.32) / 0.53, 0.24] : [C, A, (k - 0.85) / (LAP - 0.85), 0.42];
    out.lerpVectors(a, b, s);
    out.y += Math.sin(s * Math.PI) * lift;
  };

  // The lectern and a placard
  const desk = new THREE.Group();
  add(desk, new RoundedBoxGeometry(0.46, 0.84, 0.22, 4, 0.03), soft("#4a5f96"), [0, 0.42, 0.44]);
  add(desk, new RoundedBoxGeometry(0.6, 0.04, 0.34, 4, 0.018), soft("#8a93ad"), [0, 0.865, 0.42]).rotation.x = 0.14;
  cast.speak.box.add(desk);
  const card = new THREE.Group();
  add(card, line, GREY, [0, 0.06, 0], [0.012, 0.24, 0.012]);
  add(card, new RoundedBoxGeometry(0.4, 0.17, 0.025, 3, 0.01), soft("#c9ccd2"), [0, 0.25, 0]);
  add(card, new THREE.PlaneGeometry(0.38, 0.15), print(380, 150, (x) => { x.fillStyle = "#27346a"; x.font = "700 104px 'Segoe UI', Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MUN", 190, 80); }), [0, 0.25, 0.014]);
  cast.speak.box.add(card);

  // The people behind the student leader: a school and the seven teams of a club
  const SHADES = ["#6d3540", "#2f556f", "#48633f", "#7a6136", "#4f4372", "#676b78"].map((c) => new THREE.Color(c));
  const crowd = new THREE.Group();
  const crowds = [still(true), still(false)].map((pair) => pair.map((geo, i) => {
    const m = new THREE.InstancedMesh(geo, soft("#e6e6ea", { vertexColors: true, roughness: 0.7 }), 48);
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
    teams: Array.from({ length: 7 }, (_, i) => { const a = (i / 6 - 0.5) * 2.5; const c = [Math.sin(a) * 1.75, -1.55 + (1 - Math.cos(a)) * 1.3]; const n = i % 7 < 5 ? 6 : 5; return Array.from({ length: n }, (_, j) => { const b = (j / n) * 6.283 + i; return [c[0] + Math.sin(b) * 0.2, c[1] + Math.cos(b) * 0.2]; }); }).flat()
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
  orrery.position.set(0, 1.0, 0.5);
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

  for (const o of [stage]) o.traverse((n) => { for (const m of [n.material].flat()) if (m?.isMeshStandardMaterial) { m.envMap = env; m.envMapIntensity = m.userData.shine ?? 0.55; } });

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
      [8.6, () => (put(["dance"], 0, 2.1), say("Bharatanatyam", "I started at five and completed my arangetram. 17 years later, I am a professional dancer."))],
      [6.4, () => (put(["sing"], 0, 2.1, 2.15), say("Singing", "I sing, too."))],
      [7, () => (put(["read"], 0, 1.9, 1.8), say("Reading", "I am a voracious reader. I truly enjoy dystopian novels and Sarah J. Maas."))],
      [6, () => (put(["play"], 0, 3), say("Squash", "Read the shot, then move."))],
      [8, () => (put(["speak"], 0, 1.9), say("Model United Nations", "40+ conferences. Chaired UNGA, UNHRC and UNSC. Secretary General of VVMUN 2022. 2,000+ students trained."))],
      [7.4, () => (put(["lead"], 0, 4.4, 2.1), gather("school"), say("Student Body President", "Emerald Valley Public School, Salem. Elected from 2,000+ students."))],
      [0, () => (gather(), put(["dance", "sing", "read", "play", "speak", "lead"], 1.22, 7.7))],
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
    court.visible = act.alone && !calm;
    if (court.visible) path(cast.play.t, shot.position);
    notes.forEach((n, i) => {
      const k = calm ? 0.3 + (i % 3) * 0.2 : (cast.sing.t * 0.22 + i / notes.length) % 1;
      const s = i % 2 ? 1 : -1;
      n.position.set(s * (0.36 + k * 0.3 + Math.sin(k * 7 + i) * 0.05), 1.3 + k * 0.6, 0.15);
      n.scale.setScalar(Math.max(0.001, Math.min(1, k * 6, (1 - k) * 5)));
      n.visible = !calm || i < 3;
    });
    const turnNow = ease(clamp(((cast.read.t % PAGE) - 0.3) / 0.7, 0, 1));
    page.rotation.y = Math.PI - 0.34 - turnNow * (Math.PI - 0.68);
    wonders.forEach((o, i) => {
      const k = calm ? 0.35 + (i % 3) * 0.2 : (cast.read.t * 0.16 + i / wonders.length) % 1;
      const s = i % 2 ? 1 : -1;
      o.position.set(0.14 + s * (0.1 + Math.sqrt(k) * 0.42 + Math.sin(k * 6 + i) * 0.03), 0.98 + k * 0.72, 0.3 - k * 0.2);
      o.rotation.set(0, Math.sin(k * 5 + i) * 0.5, Math.sin(k * 4 + i) * 0.4);
      o.scale.setScalar(Math.max(0.001, Math.min(1, k * 5, (1 - k) * 4)));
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
