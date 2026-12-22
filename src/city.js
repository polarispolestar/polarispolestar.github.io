// A globe that travels from Coimbatore to New York, and then a small, high-tech New York for the portfolio page.
// A walk with one building at a time. Each one opens the text with the same data-stop name in index.html.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { makeGlobe } from "./globe.js";
import { makeStory } from "./story.js";

const city = document.getElementById("city");
const canvas = document.getElementById("scene");
const panel = document.getElementById("panel");
const panelBody = document.getElementById("panel-body");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
} catch (e) {
  document.body.classList.add("flat"); // No WebGL: the text below the scene still has everything.
}
if (renderer) start();

function start() {
  const C = { cyan: "#5fe7ff", pink: "#ff5fb4", amber: "#ffbf47", green: "#5dffa8", violet: "#a88bff", red: "#ff6b5e", white: "#f2f5ff" };
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#05070f");
  scene.fog = new THREE.Fog("#05070f", 75, 150);
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 400);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.4;

  scene.add(new THREE.HemisphereLight("#9fb0ff", "#2a1a3a", 1.5));
  const moon = new THREE.DirectionalLight("#b9c8ff", 2.1);
  moon.position.set(12, 30, 16);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  Object.assign(moon.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 70 });
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.03;
  scene.add(moon);

  // ---------- helpers ----------
  const HALF = Math.PI / 2;
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const mats = new Map();
  const mat = (color, rough = 0.75, metal = 0.1) => {
    const k = color + rough + "/" + metal;
    if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
    return mats.get(k);
  };
  const glow = (color, power = 1.6) => {
    const k = "g" + color + power;
    if (!mats.has(k)) mats.set(k, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) }));
    return mats.get(k);
  };
  const add = (parent, geo, material, x, y, z, shadow = true) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = shadow;
    parent.add(m);
    return m;
  };
  // Boxes and cylinders are placed by the centre of their base.
  const box = (p, w, h, d, material, x = 0, y = 0, z = 0) => {
    const m = add(p, unit, material, x, y + h / 2, z, !material.isMeshBasicMaterial);
    m.scale.set(w, h, d);
    return m;
  };
  const cyl = (p, r1, r2, h, material, x, y, z, seg = 24) =>
    add(p, new THREE.CylinderGeometry(r1, r2, h, seg), material, x, y + h / 2, z, !material.isMeshBasicMaterial);
  const ball = (p, r, material, x, y, z) => add(p, new THREE.SphereGeometry(r, 14, 10), material, x, y, z, false);
  const group = (p, x = 0, y = 0, z = 0, ry = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    p.add(g);
    return g;
  };
  // Runs the same drawing on the two sides that face the visitor.
  const fronts = (p, draw) => [0, HALF].forEach((ry) => draw(group(p, 0, 0, 0, ry)));
  const texture = (w, h, draw) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  const windows = (cols, rows, base, lit) => {
    const draw = (emit) =>
      texture(cols * 32, rows * 32, (g, w, h) => {
        g.fillStyle = emit ? "#000" : base;
        g.fillRect(0, 0, w, h);
        for (let y = 0; y < rows; y++)
          for (let x = 0; x < cols; x++) {
            const on = (x * 7 + y * 13 + x * y * 3) % 10 < 4;
            g.fillStyle = emit ? (on ? lit[(x + y * 2) % lit.length] : "#000") : "#0a0e1d";
            g.fillRect(x * 32 + 8, y * 32 + 8, 16, 17);
          }
      });
    return new THREE.MeshStandardMaterial({ map: draw(false), emissiveMap: draw(true), emissive: "#ffffff", emissiveIntensity: 0.9, roughness: 0.7 });
  };

  const sign = (p, lines, color, w, h, x, y, z, bg = "#0b0f22") => {
    const t = texture(w * 128, h * 128, (g, W, H) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);
      g.strokeStyle = color;
      g.lineWidth = 9;
      g.strokeRect(12, 12, W - 24, H - 24);
      g.textAlign = "center";
      g.textBaseline = "middle";
      const row = (H - 44) / lines.length;
      lines.forEach((s, i) => {
        let size = row * 0.8;
        const font = () => (g.font = `700 ${size}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`);
        font();
        while (g.measureText(s).width > W - 64) {
          size *= 0.95;
          font();
        }
        const cy = 22 + row * (i + 0.53);
        g.shadowColor = color;
        g.shadowBlur = 22;
        g.fillStyle = color;
        g.fillText(s, W / 2, cy);
        g.shadowBlur = 0;
        g.globalAlpha = 0.55;
        g.fillStyle = "#fff";
        g.fillText(s, W / 2, cy);
        g.globalAlpha = 1;
      });
    });
    const holder = group(p, x, y, z);
    add(holder, unit, mat("#1b2140", 0.5, 0.5), 0, 0, -0.09).scale.set(w + 0.14, h + 0.14, 0.16);
    add(holder, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), 0, 0, 0.005, false);
  };
  const signs = (p, lines, color, w, h, y, half) => fronts(p, (s) => sign(s, lines, color, w, h, 0, y, half + 0.2));
  const trim = (p, w, d, y, color) => {
    const g = glow(color, 1.5);
    box(p, w, 0.07, 0.07, g, 0, y, d / 2);
    box(p, w, 0.07, 0.07, g, 0, y, -d / 2);
    box(p, 0.07, 0.07, d, g, w / 2, y, 0);
    box(p, 0.07, 0.07, d, g, -w / 2, y, 0);
  };
  const ticks = []; // functions called every frame with the time in seconds

  // ---------- Manhattan: streets, harbor and skyline ----------
  const BLOCKS = [-8, 0, 8];
  const ROADS = [-12, -4, 4, 12];
  const board = group(scene);
  box(board, 28, 3.3, 28, mat("#1a2140", 0.9), 0, -3.4, 0);
  trim(board, 28.05, 28.05, -0.2, C.cyan);
  const ground = texture(2048, 2048, (g, W) => {
    const k = W / 28;
    const m = (v) => (v + 14) * k;
    const rect = (x, z, w, d, c) => {
      g.fillStyle = c;
      g.fillRect(m(x - w / 2), m(z - d / 2), w * k, d * k);
    };
    rect(0, 0, 28, 28, "#0f1322");
    for (const r of ROADS)
      for (let s = -13.6; s < 14; s += 0.9) {
        rect(s, r, 0.45, 0.07, "#e9b63c");
        rect(r, s, 0.07, 0.45, "#e9b63c");
      }
    for (const x of ROADS) for (const z of ROADS) rect(x, z, 2, 2, "#0f1322");
    for (const x of ROADS)
      for (const z of ROADS)
        for (const q of [-1.28, 1.28])
          for (let i = -2; i <= 2; i++) {
            rect(x + i * 0.38, z + q, 0.2, 0.44, "#c9d2ea");
            rect(x + q, z + i * 0.38, 0.44, 0.2, "#c9d2ea");
          }
    for (const x of BLOCKS)
      for (const z of BLOCKS) {
        const park = !x && !z;
        rect(x, z, 5.7, 5.7, "#39446f");
        rect(x, z, 5.5, 5.5, park ? "#164533" : "#171d36");
        g.strokeStyle = park ? "#2f9d6b" : "#31598c"; // circuit traces in the pavement
        g.lineWidth = 4;
        for (let i = 0; i < 4; i++)
          for (const s of [-1, 1]) {
            g.beginPath();
            g.moveTo(m(x + s * 2.6), m(z - 2.1 + i * 1.4));
            g.lineTo(m(x + s * 2.1), m(z - 2.1 + i * 1.4));
            g.lineTo(m(x + s * 1.7), m(z - 1.7 + i * 1.4));
            g.stroke();
            g.beginPath();
            g.moveTo(m(x - 2.1 + i * 1.4), m(z + s * 2.6));
            g.lineTo(m(x - 2.1 + i * 1.4), m(z + s * 2.1));
            g.lineTo(m(x - 1.7 + i * 1.4), m(z + s * 1.7));
            g.stroke();
          }
      }
  });
  const top = add(board, new THREE.PlaneGeometry(27.9, 27.9), new THREE.MeshStandardMaterial({ map: ground, roughness: 0.6, metalness: 0.15 }), 0, -0.09, 0);
  top.rotation.x = -HALF;
  top.castShadow = false;

  const harbor = add(scene, new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: "#0a1a34", roughness: 0.4, metalness: 0.5 }), 0, -3.3, 0, false);
  harbor.rotation.x = -HALF;

  // Midtown in the distance
  const far = [windows(6, 14, "#141b38", ["#ffd89a", "#8fd8ff"]), windows(4, 12, "#181636", ["#c9b2ff", "#ffd89a"]), windows(8, 16, "#101c34", ["#8fd8ff", "#dff2ff"])];
  far.forEach((f) => (f.emissiveIntensity = 0.42));
  for (let i = 0; i < 62; i++) {
    const side = i % 2;
    const along = -58 + (Math.floor(i / 2) / 30) * 74 + rnd() * 2;
    const back = -25 - rnd() * 26;
    const w = 2.4 + rnd() * 2.6;
    const h = 4 + rnd() * rnd() * 17;
    const x = side ? back : along;
    const z = side ? along : back;
    if (z < -13 && x > -1 && x < 9 && z > -40) continue; // leave room for the bridge
    const b = box(scene, w, h, w, far[i % 3], x, -3.3, z);
    b.castShadow = b.receiveShadow = false;
    if (i % 5 === 0) {
      box(scene, w * 0.55, h * 0.28, w * 0.55, far[(i + 1) % 3], x, h - 3.3, z).castShadow = false;
      ball(scene, 0.13, glow(C.red, 1.8), x, h * 1.28 - 3.1, z);
    }
  }

  // Brooklyn Bridge, with fiber-optic cables that carry data
  const bridge = group(scene, 4, 0, -14);
  const stone = mat("#8c7a6d", 0.9);
  box(bridge, 2.3, 0.35, 34, mat("#3a4166"), 0, -0.45, -17);
  for (const x of [-1.15, 1.15]) box(bridge, 0.06, 0.06, 34, glow(C.cyan, 1.2), x, -0.08, -17);
  for (const z of [-6.5, -20.5]) {
    for (const x of [-1.35, 0, 1.35]) box(bridge, 0.5, 9.2, 0.9, stone, x, -3.3, z);
    box(bridge, 3.5, 1.5, 1, stone, 0, 5.3, z);
    box(bridge, 3.8, 0.3, 1.3, mat("#a39182", 0.9), 0, 6.8, z);
    for (const x of [-0.68, 0.68]) {
      const arch = add(bridge, new THREE.CylinderGeometry(0.44, 0.44, 0.94, 3), stone, x, 5.28, z);
      arch.rotation.x = HALF;
    }
  }
  const cable = (z) => {
    // Height of the main cable above the deck, by distance from the shore
    const d = -z;
    if (d < 6.5) return 7 * Math.pow(d / 6.5, 1.6);
    if (d < 20.5) return 0.7 + 6.3 * Math.pow((d - 13.5) / 7, 2);
    return 7 * Math.pow(Math.max(0, 1 - (d - 20.5) / 13.5), 1.5);
  };
  const strands = [];
  for (const x of [-1.2, 1.2]) {
    const pts = [];
    for (let z = 0; z >= -34; z -= 0.5) {
      pts.push(new THREE.Vector3(x, cable(z), z));
      if (z % 1 === 0) strands.push(new THREE.Vector3(x, -0.1, z), new THREE.Vector3(x, cable(z), z));
    }
    add(bridge, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.055, 6), glow(C.cyan, 1.4), 0, 0, 0, false);
  }
  bridge.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(strands), new THREE.LineBasicMaterial({ color: "#7fb4ff", transparent: true, opacity: 0.4 })));
  const packets = Array.from({ length: 10 }, (_, i) => ball(bridge, 0.13, glow(i % 2 ? C.pink : C.white, 2.2), 0, 0, 0));
  ticks.push((t) =>
    packets.forEach((p, i) => {
      const u = (t * 0.07 + i / 10) % 1;
      const z = -34 * (i % 2 ? u : 1 - u);
      p.position.set(i % 2 ? 1.2 : -1.2, cable(z), z);
    })
  );

  // Subway: a train of data cars, seen through the side of the island
  renderer.localClippingEnabled = true;
  [0, HALF].forEach((ry, n) => {
    const s = group(scene, 0, 0, 0, ry);
    box(s, 26.8, 1.75, 0.06, mat("#070a16"), 0, -2.75, 14.01);
    box(s, 26.8, 0.06, 0.1, glow(C.amber, 1.2), 0, -0.98, 14.03);
    box(s, 26.8, 0.05, 0.1, glow(C.cyan, 1), 0, -2.78, 14.03);
    const axis = n ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
    const clippingPlanes = [new THREE.Plane(axis, 13.3), new THREE.Plane(axis.clone().negate(), 13.3)];
    const steel = new THREE.MeshStandardMaterial({ color: "#b8c2dc", roughness: 0.35, metalness: 0.6, clippingPlanes });
    const face = new THREE.MeshBasicMaterial({
      clippingPlanes,
      map: texture(512, 128, (g) => {
        g.fillStyle = "#9aa6c6";
        g.fillRect(0, 0, 512, 128);
        g.fillStyle = "#ffe7b5";
        for (let i = 0; i < 4; i++) g.fillRect(24 + i * 122, 20, 88, 52);
        g.fillStyle = "#2f6bff";
        g.fillRect(0, 88, 512, 16);
      }),
    });
    const train = group(s);
    for (let i = 0; i < 4; i++) {
      box(train, 4.3, 1.15, 0.3, steel, i * 4.5, -2.6, 14.1);
      add(train, new THREE.PlaneGeometry(4.2, 1.05), face, i * 4.5, -2.02, 14.27, false);
    }
    ticks.push((t) => (train.position.x = ((t * 5.5 + n * 21) % 52) - 34));
    // Station badges
    ["A", "I"].forEach((l, i) =>
      add(s, new THREE.CircleGeometry(0.36, 28), new THREE.MeshBasicMaterial({
        map: texture(128, 128, (g) => {
          g.fillStyle = i ? "#ff5fb4" : "#2f7bff";
          g.fillRect(0, 0, 128, 128);
          g.fillStyle = "#fff";
          g.font = "700 88px 'Helvetica Neue', Arial, sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(l, 64, 70);
        }),
      }), -0.45 + i * 0.9, -0.57, 14.05, false)
    );
  });

  // ---------- landmarks ----------
  const stops = {};
  const place = (id, x, z, height, build) => {
    const g = group(scene, x, 0, z);
    build(g);
    const hit = add(g, unit, new THREE.MeshBasicMaterial({ visible: false }), 0, height / 2, 0, false);
    hit.scale.set(5.8, height, 5.8);
    hit.userData.stop = id;
    const ring = add(g, new THREE.RingGeometry(4.0, 4.2, 4, 1, Math.PI / 4), new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0 }), 0, 0.03, 0, false);
    ring.rotation.x = -HALF;
    stops[id] = { g, hit, ring, height, lift: 0 };
  };
  const columns = (s, n, w, h, y, z, material) => {
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + (w * i) / (n - 1);
      cyl(s, 0.16, 0.19, h, material, x, y, z, 14);
      box(s, 0.46, 0.12, 0.46, material, x, y + h, z);
    }
  };
  // A band of text that runs around a building like a stock ticker
  const ticker = (p, text, color, w, h, y, half) => {
    const t = texture(2048, 96, (g, W, H) => {
      g.fillStyle = "#05070f";
      g.fillRect(0, 0, W, H);
      g.fillStyle = color;
      g.font = "700 62px 'Segoe UI', Arial, sans-serif";
      g.textBaseline = "middle";
      const width = g.measureText(text).width;
      g.save();
      g.scale(W / width, 1);
      g.fillText(text, 0, H / 2 + 4);
      g.restore();
    });
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.x = 0.34;
    const m = new THREE.MeshBasicMaterial({ map: t, toneMapped: false });
    fronts(p, (s) => add(s, new THREE.PlaneGeometry(w, h), m, 0, y, half, false));
    ticks.push((time) => (t.offset.x = (time * 0.035) % 1));
  };
  const waterTower = (p, x, y, z, color) => {
    for (const a of [-0.32, 0.32]) for (const b of [-0.32, 0.32]) box(p, 0.07, 0.6, 0.07, mat("#59648f"), x + a, y, z + b);
    cyl(p, 0.52, 0.52, 0.8, mat("#96603c", 0.9), x, y + 0.6, z, 16);
    cyl(p, 0.02, 0.6, 0.42, mat("#5b3a26", 0.9), x, y + 1.4, z, 16);
    add(p, new THREE.TorusGeometry(0.54, 0.035, 6, 28), glow(color, 1.8), x, y + 1, z, false).rotation.x = HALF;
  };

  // Skills: the Empire State Building. The chart is decoration, not market data.
  place("skills", -8, -8, 13, (g) => {
    const w = windows(6, 10, "#2a335f", ["#ffe0a3", C.cyan, "#dff6ff"]);
    box(g, 5.1, 0.4, 5.1, mat("#3a4577"), 0, -0.05, 0);
    [[4.5, 2.7, 0.35], [3.7, 3.7, 3.05], [2.8, 2.2, 6.75], [1.9, 1.3, 8.95]].forEach(([s, h, y], i) => {
      box(g, s, h, s, w, 0, y, 0);
      trim(g, s + 0.05, s + 0.05, y + h, i % 2 ? C.violet : C.cyan);
    });
    cyl(g, 0.3, 0.75, 0.9, mat("#aab6dd", 0.3, 0.8), 0, 10.25, 0, 8);
    cyl(g, 0.04, 0.12, 2.2, mat("#aab6dd", 0.3, 0.8), 0, 11.1, 0, 8);
    ball(g, 0.14, glow(C.red, 2.4), 0, 13.3, 0);
    signs(g, ["SKILLS"], C.cyan, 3.7, 1.35, 1.95, 2.25);
    ticker(g, "PYTHON   ▲   STATISTICS   ▲   TIME SERIES   ▲   SQL   ▲   MACHINE LEARNING   ▲   R   ▲   ", C.green, 4.5, 0.46, 0.8, 2.29);
    fronts(g, (s) => {
      box(s, 3.2, 2.8, 0.12, mat("#070b1a"), 0, 3.5, 1.88);
      let y = 4.2;
      for (let i = 0; i < 9; i++) {
        const d = (rnd() - 0.4) * 0.85;
        const h = Math.max(0.12, Math.abs(d));
        const col = d > 0 ? C.green : C.red;
        const yy = THREE.MathUtils.clamp(Math.min(y, y + d), 3.75, 5.4);
        box(s, 0.19, h, 0.05, glow(col, 1.5), -1.32 + i * 0.33, yy, 1.97);
        box(s, 0.045, h + 0.36, 0.04, glow(col, 1.2), -1.32 + i * 0.33, yy - 0.18, 1.96);
        y = THREE.MathUtils.clamp(y + d, 3.9, 5.5);
      }
    });
    // A robot bull
    const bull = group(g, 2.45, 0.35, 2.45, Math.PI / 4);
    const bronze = mat("#c08a3e", 0.3, 0.8);
    box(bull, 0.4, 0.42, 0.95, bronze, 0, 0.25, 0);
    box(bull, 0.32, 0.32, 0.34, bronze, 0, 0.3, 0.6);
    for (const x of [-0.13, 0.13]) {
      for (const z of [-0.34, 0.34]) box(bull, 0.11, 0.28, 0.11, bronze, x, 0, z);
      box(bull, 0.05, 0.2, 0.05, glow(C.white, 1.3), x * 1.5, 0.6, 0.66);
      box(bull, 0.06, 0.05, 0.02, glow(C.red, 2.2), x * 0.7, 0.48, 0.78);
    }
  });

  // New York Stock Exchange: tall columns, and a pediment with figures. Behind them is a data vault.
  place("vault", 8, 0, 6.4, (g) => {
    const marble = mat("#aab3d3", 0.65);
    box(g, 5.3, 0.2, 5.3, marble, 0, -0.05, 0);
    box(g, 5, 0.2, 5, marble, 0, 0.15, 0);
    box(g, 3.5, 3, 3.5, mat("#46517f", 0.6), 0, 0.35, 0);
    box(g, 4.9, 0.55, 4.9, marble, 0, 3.35, 0);
    box(g, 5.1, 0.16, 5.1, mat("#cbd3ec", 0.6), 0, 3.9, 0);
    trim(g, 5.12, 5.12, 4.08, C.amber);
    box(g, 4.7, 1, 4.7, marble, 0, 4.06, 0);
    fronts(g, (s) => {
      columns(s, 6, 4.3, 2.85, 0.35, 2.15, marble);
      const gable = new THREE.Shape([[-2.5, 0], [2.5, 0], [0, 1.15]].map((v) => new THREE.Vector2(...v)));
      add(s, new THREE.ExtrudeGeometry(gable, { depth: 4.9, bevelEnabled: false }), marble, 0, 5.05, -2.45);
      for (const k of [-1, 1]) {
        const edge = box(s, 2.76, 0.07, 0.07, glow(C.amber, 1.5), k * 1.25, 5.59, 2.47);
        edge.rotation.z = -k * Math.atan(1.15 / 2.5);
      }
      [0.3, 0.42, 0.62, 0.42, 0.3].forEach((h, i) => {
        const x = -1.1 + i * 0.55;
        box(s, 0.16, h, 0.12, mat("#eef2ff", 0.6), x, 5.1, 2.48);
        ball(s, 0.075, mat("#eef2ff", 0.6), x, 5.17 + h, 2.5);
      });
      const door = cyl(s, 0.92, 0.92, 0.25, mat("#c3cbe6", 0.25, 0.85), 0, 0, 1.85, 40);
      door.rotation.x = HALF;
      door.position.y = 1.75;
      add(s, new THREE.TorusGeometry(0.98, 0.055, 8, 44), glow(C.amber, 1.7), 0, 1.75, 1.98, false);
      const wheel = group(s, 0, 1.75, 2.05);
      for (let i = 0; i < 3; i++) {
        const b = add(wheel, unit, mat("#3b4570", 0.3, 0.8), 0, 0, 0);
        b.scale.set(1.1, 0.1, 0.08);
        b.rotation.z = (i * Math.PI) / 3;
      }
      ticks.push((t) => (wheel.rotation.z = Math.sin(t * 0.5) * 1.6));
    });
    signs(g, ["DATA PRIVACY"], C.amber, 4.2, 0.82, 4.57, 2.32);
    ticker(g, "0110 1001 0011 1010 0101 1100 1001 0110 0011 1101 0100 1011 ", C.amber, 4.86, 0.34, 3.62, 2.47);
  });

  // One Times Square: a tower of screens that change their prompt
  place("mint", 8, -8, 8.6, (g) => {
    box(g, 5.1, 0.4, 5.1, mat("#4a3a6a"), 0, -0.05, 0);
    box(g, 3.9, 6.2, 3.9, windows(5, 7, "#2c2148", ["#ffd9a0", C.pink]), 0, 0.35, 0);
    trim(g, 3.95, 3.95, 6.55, C.pink);
    const screens = [["INFORM", "#1450ff", "#ffffff"], ["PERSUADE", "#ff2f7e", "#fff3c4"], ["ENTERTAIN", "#ffb300", "#33104a"]].map(([word, bg, ink]) =>
      new THREE.MeshBasicMaterial({
        color: "#d5d5dd",
        map: texture(512, 192, (c, W, H) => {
          c.fillStyle = bg;
          c.fillRect(0, 0, W, H);
          c.fillStyle = ink;
          c.font = "800 84px 'Segoe UI', Arial, sans-serif";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText(word, W / 2, 82, W - 40);
          c.font = "600 30px 'Segoe UI', Arial, sans-serif";
          c.fillText("> write a prompt to " + word.toLowerCase(), W / 2, 152, W - 40);
        }),
      })
    );
    const faces = [];
    fronts(g, (s) => {
      [2.75, 1.45].forEach((y, i) => {
        box(s, 3.7, 1.24, 0.14, mat("#0a0d1c"), 0, y - 0.62, 2);
        faces.push([add(s, new THREE.PlaneGeometry(3.55, 1.1), screens[i], 0, y, 2.09, false), i]);
      });
      box(s, 3.7, 1.24, 0.14, mat("#0a0d1c"), 0, 5.18, 2);
      faces.push([add(s, new THREE.PlaneGeometry(3.55, 1.1), screens[2], 0, 5.8, 2.09, false), 2]);
    });
    ticks.push((t) => faces.forEach(([f, i]) => (f.material = screens[(Math.floor(t / 2.6) + i) % 3])));
    signs(g, ["MINT"], C.pink, 3.9, 1.1, 4.3, 1.95);
    cyl(g, 0.05, 0.07, 2.1, mat("#aab6dd", 0.3, 0.8), 0, 6.55, 0, 8);
    const drop = add(g, new THREE.IcosahedronGeometry(0.46, 1), new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: C.pink, emissiveIntensity: 0.7, roughness: 0.15, metalness: 0.5, flatShading: true }), 0, 8, 0, false);
    ticks.push((t) => {
      drop.position.y = 7.75 + Math.cos(t * 0.45) * 0.65;
      drop.rotation.y = t;
    });
  });

  // New York Public Library: columns, robot lions, and a press full of books on the roof
  place("library", 0, -8, 6.6, (g) => {
    const marble = mat("#b9c3cf", 0.7);
    box(g, 5.3, 0.2, 5.3, marble, 0, -0.05, 0);
    box(g, 5, 0.2, 5, marble, 0, 0.15, 0);
    box(g, 3.7, 2.1, 3.7, mat("#3d5f62"), 0, 0.35, 0);
    box(g, 4.9, 0.95, 4.9, marble, 0, 2.45, 0);
    trim(g, 4.95, 4.95, 3.42, C.green);
    fronts(g, (s) => {
      columns(s, 5, 4.2, 1.95, 0.35, 2.15, marble);
      for (const x of [-1.05, 0, 1.05]) {
        box(s, 0.62, 1.15, 0.08, glow("#ffdca6", 0.95), x, 0.35, 1.88); // three arched doors
        add(s, new THREE.CircleGeometry(0.31, 20, 0, Math.PI), glow("#ffdca6", 0.95), x, 1.5, 1.92, false);
      }
    });
    signs(g, ["HYNEST"], C.green, 4.6, 0.75, 2.93, 2.36);
    const stack = group(g, 0, 3.42, 0);
    ["#d9574a", "#e8a83c", "#3f9c86", "#4a6fd1", "#8a5bd0"].forEach((c, i) => {
      const b = group(stack, 0, i * 0.5, 0, ((i % 3) - 1) * 0.1);
      box(b, 3, 0.08, 2.5, mat(c));
      box(b, 3, 0.08, 2.5, mat(c), 0, 0.4, 0);
      box(b, 0.1, 0.46, 2.5, mat(c), -1.46, 0, 0);
      box(b, 2.8, 0.32, 2.35, mat("#efe6d2", 0.95), 0.02, 0.08, 0);
    });
    for (const x of [-1.75, 1.75]) for (const z of [-1.5, 1.5]) cyl(g, 0.07, 0.07, 3, mat("#8fa0c8", 0.35, 0.8), x, 3.42, z, 10);
    const plate = group(g);
    box(plate, 3.8, 0.22, 3.3, mat("#5b6a96", 0.35, 0.7));
    trim(plate, 3.82, 3.32, 0.1, C.green);
    ticks.push((t) => {
      const k = 0.78 + 0.22 * Math.cos(t * 0.8);
      stack.scale.y = k;
      plate.position.y = 3.44 + 2.5 * k;
    });
    for (const [x, z, ry] of [[-1.5, 2.72, 0], [1.6, 2.72, 0]]) {
      const lion = group(g, x, 0.1, z, ry);
      const body = mat("#d3dbe6", 0.4, 0.4);
      box(lion, 0.42, 0.18, 0.55, mat("#76839f"));
      box(lion, 0.3, 0.3, 0.45, body, 0, 0.18, -0.02);
      box(lion, 0.42, 0.42, 0.16, mat("#c58d3f", 0.6), 0, 0.36, 0.16);
      box(lion, 0.26, 0.26, 0.18, body, 0, 0.44, 0.24);
      for (const e of [-0.06, 0.06]) box(lion, 0.05, 0.05, 0.02, glow(C.green, 2.2), e, 0.58, 0.34);
    }
  });

  // Flatiron Building: a tall wedge. The shop in its sharp corner sells to two markets.
  place("market", -8, 0, 8.8, (g) => {
    box(g, 5.1, 0.4, 5.1, mat("#4a4157"), 0, -0.05, 0);
    const w = group(g, 0, 0, 0, Math.PI / 4);
    const wedge = (grow) => {
      const p = new THREE.Shape();
      p.moveTo(-2.35 - grow, 1.65 + grow); // drawn on the ground, so y points away from the corner
      p.lineTo(-0.36 - grow, -2.35);
      p.absarc(0, -2.35, 0.36 + grow, Math.PI, Math.PI * 2, false);
      p.lineTo(2.35 + grow, 1.65 + grow);
      p.closePath();
      return p;
    };
    const layer = (y, h, grow, material) => {
      const m = add(w, new THREE.ExtrudeGeometry(wedge(grow), { depth: h, bevelEnabled: false, curveSegments: 14 }), material, 0, y, 0, !material.isMeshBasicMaterial);
      m.rotation.x = -HALF;
    };
    const skin = windows(4, 4, "#a98f78", ["#ffd89a", "#fff0cf", "#ffe7b5"]);
    for (const t of [skin.map, skin.emissiveMap]) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(0.5, 0.42);
    }
    const plain = mat("#cdb79c", 0.8);
    layer(0.35, 1.5, 0.05, plain);
    layer(1.85, 0.12, 0.14, plain);
    layer(1.97, 5.6, 0, skin);
    layer(5.95, 0.12, 0.1, plain);
    layer(7.57, 0.22, 0.12, plain);
    layer(7.79, 0.3, 0.3, plain);
    layer(8.09, 0.07, 0.32, glow(C.amber, 1.4));
    layer(8.16, 0.3, 0.08, plain);
    // The glass shop at the point of the wedge
    box(w, 2.3, 1.2, 0.9, glow("#ffd595", 0.9), 0, 0.35, 2.5);
    box(w, 2.5, 0.12, 1.1, mat("#6d5a48"), 0, 2.72, 2.5);
    for (let i = 0; i < 7; i++) box(w, 0.36, 0.08, 0.7, mat(i % 2 ? "#fff1dc" : "#2f9d5f"), -1.08 + i * 0.36, 1.5, 3.15).rotation.x = 0.4;
    ["#3f9c86", "#e8a83c", "#8a5bd0", "#d9574a"].forEach((c, i) => {
      box(w, 0.42, 0.28, 0.34, mat("#8a6239"), -0.8 + i * 0.53, 0.35, 3.12);
      box(w, 0.35, 0.1, 0.27, mat(c), -0.8 + i * 0.53, 0.61, 3.12);
    });
    sign(w, ["CAT-SR"], C.amber, 2.7, 0.95, 0, 2.24, 3.02);
  });

  // A robot Statue of Liberty inside a defense dome
  place("shield", -8, 8, 8, (g) => {
    const copper = mat("#6fc0a6", 0.55, 0.25);
    const shade = mat("#4f9683", 0.6, 0.25);
    box(g, 5.1, 0.4, 5.1, mat("#33506a"), 0, -0.05, 0);
    box(g, 2.7, 0.5, 2.7, mat("#a99c88", 0.9), 0, 0.35, 0);
    cyl(g, 0.95, 1.2, 1.5, mat("#bdb09b", 0.9), 0, 0.85, 0, 4).rotation.y = Math.PI / 4;
    const lady = group(g, 0, 2.35, 0, Math.PI / 4);
    cyl(lady, 0.42, 0.78, 2.1, copper, 0, 0, 0, 9);
    for (let i = 0; i < 9; i++) {
      const fold = box(lady, 0.09, 2, 0.09, shade, Math.cos(i * 0.698) * 0.6, 0, Math.sin(i * 0.698) * 0.6);
      fold.rotation.set(Math.sin(i * 0.698) * -0.16, 0, Math.cos(i * 0.698) * 0.16);
    }
    box(lady, 0.95, 0.42, 0.55, copper, 0, 1.95, 0);
    ball(lady, 0.29, copper, 0, 2.66, 0).castShadow = true;
    box(lady, 0.34, 0.08, 0.04, glow(C.cyan, 2), 0, 2.66, 0.27); // visor
    cyl(lady, 0.34, 0.31, 0.12, shade, 0, 2.83, 0, 18);
    for (let i = 0; i < 7; i++) {
      const a = (i / 6) * Math.PI;
      const ray = box(lady, 0.05, 0.42, 0.05, glow(C.cyan, 1.4), Math.cos(a) * 0.42, 2.86 + Math.sin(a) * 0.2, 0);
      ray.rotation.z = a - HALF;
    }
    const arm = box(lady, 0.2, 1.3, 0.2, copper, 0.55, 2.2, 0);
    arm.rotation.z = -0.16;
    cyl(lady, 0.24, 0.1, 0.3, mat("#d6a94a", 0.3, 0.8), 0.68, 3.45, 0, 12);
    const flame = add(lady, new THREE.ConeGeometry(0.19, 0.6, 10), glow(C.amber, 2), 0.68, 4.02, 0, false);
    const tablet = box(lady, 0.42, 0.68, 0.1, glow("#5fd8ff", 0.9), -0.5, 1.35, 0.42);
    tablet.rotation.set(-0.2, 0.3, 0.15);
    const dome = add(g, new THREE.IcosahedronGeometry(2.75, 2), new THREE.MeshBasicMaterial({ color: C.cyan, wireframe: true, transparent: true, opacity: 0.16 }), 0, 3.3, 0, false);
    dome.scale.y = 1.32;
    const shots = [0, 1, 2].map(() => add(g, new THREE.OctahedronGeometry(0.16), glow(C.red, 2.2), 0, 0, 0, false));
    ticks.push((t) => {
      flame.scale.set(1, 1 + Math.sin(t * 9) * 0.12, 1);
      dome.rotation.y = t * 0.12;
      dome.material.opacity = 0.16 + 0.06 * Math.sin(t * 2);
      shots.forEach((m, i) => {
        const u = t * 0.35 + i / 3;
        const away = Math.abs((u % 1) - 0.5);
        const a = i * 2.1 + Math.floor(u) * 1.3;
        m.position.set(Math.cos(a) * (2.8 + away * 3), 3.6 + away * 2, Math.sin(a) * (2.8 + away * 3));
      });
    });
    signs(g, ["ADAPTIVE DEFENSE"], C.cyan, 3.9, 0.9, 0.85, 2.5);
  });

  // Radio City Music Hall: neon bands, a long marquee and a tall corner sign
  place("cinema", 0, 8, 6, (g) => {
    box(g, 5.1, 0.4, 5.1, mat("#43376f"), 0, -0.05, 0);
    box(g, 4.3, 3.3, 4.3, mat("#3a2d6b"), 0, 0.35, 0);
    box(g, 4.6, 0.22, 4.6, mat("#251c4c"), 0, 3.65, 0);
    trim(g, 4.64, 4.64, 3.87, C.violet);
    fronts(g, (s) => {
      for (const x of [-0.85, 0, 0.85]) box(s, 0.68, 1.25, 0.1, glow("#ffd3f0", 0.85), x, 0.36, 2.17);
      box(s, 3.9, 0.26, 1, mat("#5a48a0"), 0, 1.83, 2.55);
      [C.red, "#4f8dff", C.red].forEach((c, i) => box(s, 4.62, 0.07, 0.07, glow(c, 1.8), 0, 3.28 + i * 0.13, 2.2));
      box(s, 4, 0.06, 0.05, glow(C.red, 1.9), 0, 1.86, 3.06);
      for (const x of [-1.3, -0.43, 0.43, 1.3]) box(s, 0.16, 1.5, 0.1, mat("#c9b7f0", 0.6), x, 0.36, 2.2);
      for (let i = 0; i < 12; i++) ball(s, 0.075, glow(i % 2 ? C.amber : C.pink, 2), -1.8 + i * 0.327, 1.95, 3.08);
    });
    signs(g, ["FEDHYPERGNN"], C.violet, 3.9, 0.95, 2.66, 2.15);
    // Vertical sign on the corner
    const blade = group(g, 2.25, 0, 2.25, Math.PI / 4);
    const letters = texture(128, 768, (c, W, H) => {
      c.fillStyle = "#c81f55";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#ffcf5c";
      c.lineWidth = 10;
      c.strokeRect(8, 8, W - 16, H - 16);
      c.fillStyle = "#fff3cf";
      c.font = "800 84px 'Segoe UI', Arial, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      ["R", "A", "D", "I", "O", "", "C", "I", "T", "Y"].forEach((l, i) => c.fillText(l, W / 2, 58 + i * 74 - (i > 5 ? 32 : 0)));
    });
    box(blade, 0.68, 3.75, 0.2, mat("#7a1236"), 0, 2.4, 0.25);
    add(blade, new THREE.PlaneGeometry(0.62, 3.65), new THREE.MeshBasicMaterial({ map: letters, color: "#e8e0e4" }), 0, 4.28, 0.37, false);
    const reel = group(g, -0.7, 4.85, -0.7, Math.PI / 4);
    const spin = group(reel);
    add(spin, new THREE.TorusGeometry(0.85, 0.09, 8, 36), glow(C.violet, 1.7), 0, 0, 0, false);
    for (let i = 0; i < 5; i++) add(spin, new THREE.TorusGeometry(0.2, 0.05, 6, 18), glow(C.pink, 1.7), Math.cos(i * 1.2566) * 0.48, Math.sin(i * 1.2566) * 0.48, 0, false);
    ticks.push((t) => (spin.rotation.z = t * 0.6));
  });

  // Projects: the Guggenheim Museum, a stack of white rings. It is low, so that it does not hide the park.
  place("work", 8, 8, 4.4, (g) => {
    box(g, 5.1, 0.4, 5.1, mat("#2b5862"), 0, -0.05, 0);
    const white = mat("#e8f1f4", 0.6);
    box(g, 4.3, 0.75, 4.3, white, 0, 0.35, 0);
    for (let i = 0; i < 4; i++) {
      const r = 1.35 + i * 0.2;
      cyl(g, r + 0.12, r, 0.38, white, 0, 1.15 + i * 0.48, 0, 44);
      cyl(g, r - 0.05, r - 0.05, 0.1, glow(C.green, 0.45), 0, 1.53 + i * 0.48, 0, 44);
    }
    ball(g, 0.55, new THREE.MeshStandardMaterial({ color: "#c7f7ff", transparent: true, opacity: 0.5, roughness: 0.1 }), 0, 3.05, 0);
    ball(g, 0.2, glow(C.cyan, 1.4), 0, 3.2, 0);
    const crown = add(g, new THREE.TorusGeometry(1.5, 0.07, 10, 56), glow(C.green, 1.9), 0, 3.6, 0, false);
    crown.rotation.x = HALF;
    ticks.push((t) => {
      crown.position.y = 3.65 + Math.sin(t * 1.4) * 0.28;
      crown.scale.setScalar(1 + 0.05 * Math.sin(t * 2.8));
    });
    signs(g, ["PROJECTS"], C.green, 3.2, 0.85, 0.78, 2.2);
  });

  // The last stop. Columbia University: a domed library on wide steps, among trees that are neural networks
  place("about", 0, 0, 10, (g) => {
    const lime = mat("#d9d6cb", 0.7);
    const blue = "#9fd4ff"; // close to Columbia blue
    const tree = (x, z, s, c) => {
      const p = group(g, x, -0.05, z, x + z);
      p.scale.setScalar(s);
      cyl(p, 0.07, 0.13, 1.1, mat("#7a5a44", 0.9), 0, 0, 0, 8);
      const pts = [[0, 1.2, 0], [-0.5, 1.65, 0.2], [0.5, 1.6, -0.15], [0.1, 1.75, 0.5], [-0.1, 1.7, -0.5], [-0.3, 2.2, 0.05], [0.35, 2.15, 0.15], [0, 2.6, 0]].map((v) => new THREE.Vector3(...v));
      pts.forEach((v) => ball(p, 0.13, glow(c, 1.3), v.x, v.y, v.z));
      const lines = [];
      pts.forEach((a, i) => pts.forEach((b, j) => j > i && a.distanceTo(b) < 0.95 && lines.push(a, b)));
      p.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lines), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.7 })));
    };
    for (const [x, z, s] of [[-2.45, 2.45, 0.8], [2.45, -2.45, 0.8], [-2.45, -2.45, 0.9]]) tree(x, z, s, C.green);
    for (let i = 0; i < 4; i++) box(g, 5.3 - i * 0.32, 0.17, 5.3 - i * 0.32, lime, 0, -0.05 + i * 0.17, 0);
    box(g, 3.3, 2.3, 3.3, mat("#c9c5b8", 0.8), 0, 0.62, 0);
    fronts(g, (s) => {
      box(s, 1, 1.5, 0.05, glow("#ffd89a", 0.9), 0, 0.65, 1.66); // the lit doorway
      columns(s, 7, 3.5, 1.95, 0.63, 1.98, lime);
    });
    box(g, 4.35, 0.75, 4.35, lime, 0, 2.58, 0);
    trim(g, 4.4, 4.4, 3.36, blue);
    fronts(g, (s) => sign(s, ["COLUMBIA UNIVERSITY"], blue, 4.1, 0.62, 0, 2.95, 2.36, "#0c2340"));
    box(g, 3.3, 0.7, 3.3, lime, 0, 3.33, 0);
    cyl(g, 1.45, 1.55, 0.75, lime, 0, 4.03, 0, 8);
    cyl(g, 1.5, 1.5, 0.08, glow(blue, 1.3), 0, 4.76, 0, 40);
    add(g, new THREE.SphereGeometry(1.4, 36, 14, 0, Math.PI * 2, 0, HALF), mat("#a9c3c0", 0.5, 0.3), 0, 4.84, 0);
  });

  // ---------- street signs: green blades that name the real corner of each landmark ----------
  const CORNERS = {
    vault: [["BROAD ST", "WALL ST"], ["BROAD ST", "EXCHANGE PL"]],
    mint: [["BROADWAY", "W 42 ST"], ["7 AV", "W 42 ST"]],
    library: [["5 AV", "W 42 ST"], ["5 AV", "W 40 ST"]],
    skills: [["5 AV", "W 34 ST"], ["5 AV", "W 33 ST"]],
    market: [["5 AV", "E 23 ST"], ["BROADWAY", "E 23 ST"]],
    shield: [["LIBERTY ISLAND", "NY HARBOR"], ["LIBERTY ISLAND", "NY HARBOR"]],
    cinema: [["6 AV", "W 50 ST"], ["6 AV", "W 51 ST"]],
    work: [["5 AV", "E 89 ST"], ["5 AV", "E 88 ST"]],
    about: [["BROADWAY", "W 116 ST"], ["AMSTERDAM AV", "W 116 ST"]],
  };
  const blade = (name) => {
    const width = 0.75 + name.length * 0.15;
    const map = texture(width * 160, 80, (c, w, h) => {
      c.fillStyle = "#0a7a4b";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = c.fillStyle = "#f4fff9";
      c.lineWidth = 3;
      c.strokeRect(5, 5, w - 10, h - 10);
      c.font = "700 46px 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(name, w / 2, h / 2 + 3, w - 26);
    });
    return { width, face: new THREE.MeshBasicMaterial({ map, toneMapped: false }) };
  };
  const blades = {};
  const named = (name) => (blades[name] ||= blade(name));
  const hang = (p, { width, face }, y) => {
    box(p, width + 0.05, 0.53, 0.05, mat("#0a5a38"), 0, y - 0.265, 0.1);
    add(p, new THREE.PlaneGeometry(width, 0.48), face, 0, y, 0.135, false);
  };
  const posts = [];
  for (const [id, [first]] of Object.entries(CORNERS)) {
    const { x, z } = stops[id].g.position;
    {
      const names = first;
      const post = group(scene, x - 2.75, 0, z + 2.75);
      cyl(post, 0.06, 0.08, 3.2, mat("#8b95ad", 0.4, 0.7), 0, -0.05, 0, 10);
      hang(post, named(names[1]), 2.35);
      hang(group(post, 0, 0, 0, HALF), named(names[0]), 2.92);
      post.userData = { size: 0 };
      posts.push(post);
    }
  }

  // ---------- traffic ----------
  // Position and heading after walking a distance s around a square of half-width r
  const around = (r, s) => {
    const side = r * 2;
    const d = ((s % (side * 4)) + side * 4) % (side * 4);
    const e = Math.floor(d / side);
    const k = d - e * side - r;
    return [[k, r, HALF], [r, -k, Math.PI], [-k, -r, -HALF], [-r, k, 0]][e];
  };
  // Self-driving yellow cabs, with a lidar scanner on the roof
  const cab = () => {
    const c = group(scene);
    const yellow = mat("#ffc21a", 0.35, 0.2);
    box(c, 0.66, 0.26, 1.35, yellow, 0, 0.1, 0);
    box(c, 0.56, 0.26, 0.68, mat("#11182e", 0.2, 0.5), 0, 0.36, -0.06);
    box(c, 0.58, 0.05, 0.62, yellow, 0, 0.62, -0.06);
    box(c, 0.32, 0.1, 0.12, glow("#fff3b8", 1.3), 0, 0.67, 0.1);
    cyl(c, 0.09, 0.09, 0.13, glow(C.cyan, 1.7), 0, 0.67, -0.16, 12);
    for (const x of [-0.22, 0.22]) {
      box(c, 0.14, 0.09, 0.03, glow(C.white, 1.8), x, 0.2, 0.68);
      box(c, 0.14, 0.08, 0.03, glow(C.red, 1.6), x, 0.2, -0.68);
      for (const z of [-0.42, 0.42]) box(c, 0.12, 0.22, 0.26, mat("#0a0c16"), x * 1.36, -0.05, z);
    }
    const scan = add(c, new THREE.RingGeometry(0.75, 0.8, 32), new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, side: THREE.DoubleSide }), 0, 0.02, 0, false);
    scan.rotation.x = -HALF;
    ticks.push((t) => {
      const k = (t * 0.7) % 1;
      scan.scale.setScalar(0.6 + k * 0.9);
      scan.material.opacity = 0.7 * (1 - k);
    });
    return c;
  };
  const cabs = [[4.5, 0, 2.2], [4.5, 18, 2.2], [3.5, 5, -1.9], [12.5, 0, 2.8], [12.5, 34, 2.8], [12.5, 70, 2.8], [11.5, 20, -2.4], [11.5, 60, -2.4]].map(([r, o, v]) => ({ m: cab(), r, o, v }));
  ticks.push((t) =>
    cabs.forEach(({ m, r, o, v }) => {
      const [x, z, a] = around(r, t * v + o);
      m.position.set(x, 0, z);
      m.rotation.y = a + (v < 0 ? Math.PI : 0);
    })
  );
  const drones = [C.cyan, C.pink].map((c) => {
    const d = group(scene);
    box(d, 0.5, 0.16, 0.5, mat("#dfe5f7", 0.4, 0.4));
    box(d, 0.42, 0.3, 0.42, mat("#c98d4c"), 0, -0.34, 0); // a parcel
    for (const x of [-0.42, 0.42]) for (const z of [-0.42, 0.42]) cyl(d, 0.22, 0.22, 0.03, glow(c, 1.1), x, 0.14, z, 16);
    return d;
  });
  ticks.push((t) =>
    drones.forEach((d, i) => {
      const a = t * (i ? -0.17 : 0.22) + i * 2;
      const r = i ? 6 : 12;
      d.position.set(Math.cos(a) * r, 8.6 + i * 2.6 + Math.sin(t * 1.1 + i) * 0.4, Math.sin(a) * r);
      d.rotation.y = -a;
    })
  );

  // Data points in the sky
  const sky = new Float32Array(420 * 3);
  for (let i = 0; i < 420; i++) {
    const a = rnd() * 6.283;
    const r = 30 + rnd() * 70;
    sky.set([Math.cos(a) * r, -18 + rnd() * 62, Math.sin(a) * r], i * 3);
  }
  scene.add(new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(sky, 3)), new THREE.PointsMaterial({ color: "#7d92dd", size: 0.22, transparent: true, opacity: 0.75 })));

  // ---------- the story ----------
  // The page scrolls through an opening and four slides. The stage stays in place meanwhile, and "size" is how
  // many screens of scrolling each slide lasts. On the last slide every building can be opened.
  const SLIDES = [
    { id: "name", size: 0.5 },
    { id: "me", size: 1.8, name: "About me" },
    { id: "lead", size: 1.5, name: "Leading" },
    { id: "trip", size: 1.25, name: "Journey" },
    { id: "work", size: 0.8, name: "Work" },
  ];
  const CITY = 4;
  let sum = 0;
  for (const s of SLIDES) {
    s.from = sum;
    sum += s.size;
  }
  // Each building: the landmark, the subject and a short result for the list
  const TOPICS = {
    shield: ["Statue of Liberty", "Security", "Best Paper, First Prize"],
    work: ["Guggenheim Museum", "Projects", "API Sentinel and three more"],
    cinema: ["Radio City Music Hall", "Private recommendation", "Learns without collecting data"],
    market: ["Flatiron Building", "Recommendation", "Five times smaller model"],
    mint: ["Times Square", "Language models", "Writes its own prompts"],
    library: ["New York Public Library", "Compression", "Text at 35% of its size"],
    vault: ["New York Stock Exchange", "Privacy", "What it costs in accuracy"],
    skills: ["Empire State Building", "Skills", "Statistics to deep learning"],
    about: ["Low Library, Columbia", "Contact", "Say hello"],
  };
  const $ = (id) => document.getElementById(id);
  const track = $("track");
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  // Dragging moves across the city, and the right mouse button turns it
  controls.screenSpacePanning = false;
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: null, RIGHT: THREE.MOUSE.ROTATE };
  controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
  controls.enableZoom = false; // the mouse wheel keeps scrolling the page
  controls.minPolarAngle = 0.75;
  controls.minAzimuthAngle = Math.PI / 4 - 0.75;
  controls.maxAzimuthAngle = Math.PI / 4 + 0.75;
  canvas.style.touchAction = "pan-y"; // a vertical swipe still scrolls the page on a phone
  const composer = new EffectComposer(renderer);
  const picture = new RenderPass(scene, camera);
  composer.addPass(picture);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.55, 0.9));
  composer.addPass(new OutputPass());

  let W = 1;
  let H = 1;
  let slide = -1; // -1 is before the opening
  let open = null; // the open building
  let move = null;
  const shift = new THREE.Vector2();
  const globe = makeGlobe(city, renderer, calm);
  const story = makeStory(city);
  let where = "globe"; // or "city"
  let hop = 0;

  // Where the camera stands in the city: in front of the open building, or far enough to see them all
  function view() {
    const wide = W > 640;
    const v = { to: new THREE.Vector3(), pos: new THREE.Vector3(), fov: 32, shift: new THREE.Vector2(wide ? Math.min(210, W * 0.16) : 0, wide ? 0 : H * 0.21) };
    if (!open) {
      const d = Math.max(53, 16.5 / (Math.tan(THREE.MathUtils.degToRad(16)) * camera.aspect));
      v.to.set(0, 2.3, 0);
      v.pos.set(1, 0.78, 1).setLength(d).add(v.to);
      scene.fog.near = d + 15; // phones view the city from further away
      scene.fog.far = d + 90;
      v.shift.set(0, wide ? -H * 0.05 : 0); // room for the names above the towers
    } else {
      const s = stops[open];
      v.to.set(s.g.position.x, s.height * 0.42, s.g.position.z);
      const dir = open === "skills" ? [0.42, 0.72, 1] : open === "market" || open === "library" ? [0.5, 0.6, 1] : [1, 0.5, 1];
      v.pos.set(...dir).setLength((s.height * 1.5 + 13) * (wide ? 1 : 1.55)).add(v.to);
    }
    return v;
  }
  const shown = ({ position }) => position.distanceTo(camera.position) > 7;
  function settle(v) {
    controls.target.copy(v.to);
    camera.position.copy(v.pos);
    camera.fov = v.fov;
    shift.copy(v.shift);
    camera.setViewOffset(W, H, shift.x, shift.y, W, H);
    camera.lookAt(v.to);
    controls.maxPolarAngle = Math.max(1.38, Math.acos((v.pos.y - v.to.y) / v.pos.distanceTo(v.to)) + 0.01);
    controls.enabled = where === "city";
  }
  function resize() {
    W = city.clientWidth;
    H = city.clientHeight;
    track.style.height = `${Math.round(H * (1 + sum))}px`;
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    composer.setPixelRatio(dpr);
    composer.setSize(W, H);
    camera.aspect = W / H;
    globe.resize(W, H, dpr);
    if (move) move.v = view();
    else settle(view());
  }

  // The names of the slides at the bottom. They show where you are, and a click goes there.
  const rail = SLIDES.slice(1).map((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = s.name;
    b.addEventListener("click", () => jump(i + 1));
    $("rail").append(b);
    return b;
  });
  function jump(i) {
    if (i === slide && open) return pickOne(null);
    scrollTo({ top: track.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(city).top) + (SLIDES[i].from + SLIDES[i].size * (i === 3 ? 0.04 : i === 4 ? 0.25 : 0.12)) * H, behavior: calm ? "auto" : "smooth" });
  }

  // How far the page has scrolled through the story, in screens
  const depth = () => (city.getBoundingClientRect().top - track.getBoundingClientRect().top) / H;
  let waiting = 0;
  let next = -1;
  function read(dt) {
    const x = depth();
    let i = SLIDES.length - 1;
    while (i && x < SLIDES[i].from) i--;
    const k = THREE.MathUtils.clamp((x - SLIDES[i].from) / SLIDES[i].size, 0, 1);
    rail.forEach((b, n) => b.style.setProperty("--k", n + 1 < i ? 1 : n + 1 === i ? k.toFixed(3) : 0));
    // A slide starts when the scrolling rests on it for a moment, so a jump does not play the ones in between
    if (i !== next) waiting = 0;
    next = i;
    waiting += dt;
    if (i !== slide && (slide < 0 || waiting > 0.12)) turn(i, k);
    if (slide === i) {
      if (i === 1 || i === 2) story.part(k);
      if (i === 3) globe.steer(THREE.MathUtils.clamp((k - 0.12) / 0.66, 0, 1));
    }
  }

  function turn(i, k) {
    const before = slide;
    slide = i;
    open = null;
    const { id } = SLIDES[i];
    point(null);
    city.classList.toggle("open", i > 0);
    rail.forEach((b, n) => (n + 1 === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    leave();
    panel.hidden = true;
    pins.classList.remove("on");
    if (i === 1 || i === 2) story.show(id, k);
    else story.hide();
    if (i < CITY) {
      move = null;
      controls.enabled = false;
      travel("globe", () => {
        if (i === 0) globe.to("name", before < 0 ? () => renderer.compileAsync(scene, camera) : null); // prepare the city meanwhile
        else if (i === 3) globe.ride();
        else globe.to("home");
      });
      if (i === 3) fill(document.querySelector('[data-stop="trip"]').cloneNode(true).childNodes);
    } else {
      globe.to("dive");
      travel("city", () => walk(true));
    }
  }
  function fill(nodes) {
    panelBody.replaceChildren(...nodes);
    panel.hidden = false;
    panel.scrollTop = 0;
  }
  // A name pin with an arrow on every building. Pointing at one, or at its building, shows one line about it.
  const pins = document.createElement("div");
  pins.className = "tags";
  pins.setAttribute("role", "group");
  pins.setAttribute("aria-label", "Explore my work");
  const guide = document.createElement("p");
  guide.className = "guide";
  guide.textContent = matchMedia("(hover: hover)").matches ? "Drag to move around. Click a name to explore." : "Swipe sideways to move. Tap a name to explore.";
  pins.append(guide);
  const tags = Object.entries(TOPICS).map(([id, [, name, note]]) => {
    const el = document.createElement("div");
    const b = document.createElement("button");
    const more = document.createElement("span");
    el.className = "tag";
    b.type = "button";
    b.append(name, " ");
    b.setAttribute("aria-label", `${name}. ${note}`);
    more.textContent = note;
    b.append(more);
    el.append(b, document.createElement("i"));
    b.addEventListener("click", () => pickOne(id));
    for (const [n, v] of [["pointerenter", id], ["focus", id], ["pointerleave", null], ["blur", null]]) b.addEventListener(n, () => (n !== "focus" || b.matches(":focus-visible")) && (over = v));
    pins.append(el);
    return { id, el, b, name, lift: 0 };
  });
  canvas.after(pins);
  const TOPS = { about: 4.6, shield: 6.2 }; // where the arrow ends, if it is not the full height
  const SHORT = { "Private recommendation": "Private recs", "Language models": "LLMs" }; // on a phone
  let small = null;
  const spotOf = new THREE.Vector3();
  function pinUp(dt) {
    const on = slide === CITY && where === "city" && !move?.first;
    pins.classList.toggle("on", on);
    pins.classList.toggle("near", !!open);
    if (small !== W < 640) {
      small = W < 640;
      for (const t of tags) {
        t.b.firstChild.data = (small && SHORT[t.name]) || t.name;
        t.w = 0;
      }
    }
    const tall = small ? 25 : 36; // the room one name needs
    if (!on) return;
    const box = open && !panel.hidden ? { l: panel.offsetLeft, t: panel.offsetTop, r: panel.offsetLeft + panel.offsetWidth, b: panel.offsetTop + panel.offsetHeight } : null;
    for (const t of tags) {
      const s = stops[t.id];
      spotOf.set(s.g.position.x, TOPS[t.id] ?? s.height + 0.3, s.g.position.z).project(camera);
      t.at = ((spotOf.x + 1) / 2) * W;
      t.y = ((1 - spotOf.y) / 2) * H;
      t.w ||= t.b.offsetWidth;
      // In front of a building, only the names of the others on the screen show
      t.off = t.id === open || spotOf.z > 1 || t.at < -20 || t.at > W + 20 || t.y < 40 || t.y > H - 70;
      // A name slides out from behind the details, or hides if its arrow is behind them too
      const level = box && t.y > box.t && t.y - 60 < box.b;
      if (level && t.at > box.l - 6 && t.at < box.r + 6) t.off = true;
      t.el.classList.toggle("off", t.off);
      const lit = over === t.id;
      t.el.classList.toggle("lit", lit);
      const wide = lit ? t.b.offsetWidth : t.w; // the line under a name can make it wider
      t.x = THREE.MathUtils.clamp(t.at, wide / 2 + 6, W - wide / 2 - 6); // names stay on the screen
      if (level && t.at <= box.l - 6) t.x = Math.min(t.x, box.l - 8 - wide / 2);
    }
    // The nearest building keeps its name low. A name that would cover another one moves up.
    const placed = [];
    for (const t of tags.filter((t) => !t.off).sort((a, b) => b.y - a.y)) {
      let top = t.y - (small ? 12 : 18);
      for (let again = true; again; ) {
        again = false;
        for (const p of placed) if (Math.abs(p.x - t.x) < (p.w + t.w) / 2 + 6 && Math.abs(p.top - top) < tall) (top = p.top - tall - 0.5), (again = true);
      }
      placed.push({ x: t.x, w: t.w, top });
      const want = t.y - top;
      t.lift = t.lift && !calm ? t.lift + (want - t.lift) * Math.min(1, dt * 8) : want;
      t.el.style.transform = `translate(${t.at.toFixed(1)}px,${t.y.toFixed(1)}px)`;
      t.el.style.setProperty("--dx", `${(t.x - t.at).toFixed(1)}px`);
      t.el.style.setProperty("--lift", `${t.lift.toFixed(1)}px`);
    }
  }
  // Open a building, or go back to the whole city
  function pickOne(id) {
    if (slide !== CITY || where !== "city") return;
    const last = open;
    open = id;
    point(null);
    leave();
    panel.hidden = true;
    walk();
    move.last = last;
    if (calm) pinUp(0);
  }
  // The last picture of one world fades into the next one
  const snap = document.createElement("canvas");
  snap.className = "snap";
  snap.setAttribute("aria-hidden", "true");
  canvas.after(snap);
  function keep() {
    composer.render();
    snap.width = canvas.width;
    snap.height = canvas.height;
    snap.getContext("2d").drawImage(canvas, 0, 0);
    snap.classList.add("on");
    void snap.offsetWidth;
    snap.classList.remove("on");
  }
  function travel(goal, then) {
    clearTimeout(hop);
    const change = () => {
      if (where !== goal) {
        if (!calm) keep();
        where = goal;
        globe.hide();
        if (goal === "city") settle(view());
      }
      then();
    };
    if (where === goal || goal === "globe" || calm) return change();
    hop = setTimeout(change, 900);
  }
  // The text of the last slide fades out
  function leave() {
    if (panel.hidden || calm) return;
    const old = panel.cloneNode(true);
    for (const a of ["id", "role", "aria-live", "aria-label", "tabindex"]) old.removeAttribute(a);
    old.setAttribute("aria-hidden", "true");
    old.inert = true;
    old.classList.add("leaving");
    panel.after(old);
    old.scrollTop = panel.scrollTop;
    setTimeout(() => old.remove(), 400);
  }
  function walk(first) {
    const v = view();
    const time = first ? 0.6 : THREE.MathUtils.clamp(camera.position.distanceTo(v.pos) / 14, 1.1, 1.8);
    move = { t: calm ? 1 : 0, time, from: controls.target.clone(), a: camera.position.clone(), f0: camera.fov, s0: shift.clone(), v, focus: !first, first };
    controls.enabled = false;
    Object.values(stops).forEach((s, n) => {
      if (!s.want) s.wait = calm ? 0 : 0.15 + n * 0.09;
      s.want = true;
    });
  }
  function arrive() {
    const { focus, last } = move;
    settle(move.v);
    move = null;
    over = null;
    if (!open) {
      pinUp(0);
      if (focus) setTimeout(() => tags.find((t) => t.id === last)?.b.focus({ preventScroll: true }), 80); // once it is visible
    } else {
      const back = document.createElement("button");
      back.type = "button";
      back.className = "whole";
      back.textContent = "← All work";
      back.addEventListener("click", () => pickOne(null));
      const ids = Object.keys(TOPICS);
      const after = ids[(ids.indexOf(open) + 1) % ids.length];
      const on = document.createElement("button");
      on.type = "button";
      on.className = "whole";
      on.textContent = `${TOPICS[after][1]} →`;
      on.setAttribute("aria-label", `Next: ${TOPICS[after][1]}`);
      on.addEventListener("click", () => pickOne(after));
      const row = document.createElement("div");
      row.className = "around";
      row.append(back, on);
      const nodes = [row];
      if (open === "skills") nodes.push(Object.assign(document.createElement("h3"), { textContent: "Skills" }));
      const id = open === "about" ? "contact" : open;
      fill([...nodes, ...document.querySelector(`main [data-stop="${id}"]`).cloneNode(true).childNodes]);
      panel.focus({ preventScroll: true });
    }
  }
  city.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && open) pickOne(null);
  });

  const ray = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const found = ray.intersectObjects(Object.values(stops).filter((s) => s.want).map((s) => s.hit), false);
    return found.length ? found[0].object.userData.stop : null;
  };
  let down = null;
  let held = null; // the last place of a pointer that turns the globe
  let over = null;
  // The name pin of the building under the mouse lights up
  function point(id) {
    over = id;
  }
  canvas.addEventListener("pointerdown", (e) => (down = city.classList.contains("loading") ? null : [e.clientX, e.clientY]));
  canvas.addEventListener("pointerup", (e) => {
    if (move || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 7) return;
    if (slide === 0) return jump(1); // the name is on screen: a click starts the story
    if (where === "globe") return;
    const id = pick(e);
    if (id && id !== open) pickOne(id);
  });
  canvas.addEventListener("pointerdown", (e) => (held = where === "globe" ? [e.clientX, e.clientY] : null));
  for (const n of ["pointerup", "pointercancel"]) addEventListener(n, () => (held = null));
  canvas.addEventListener("pointermove", (e) => {
    if (held) {
      globe.turn(e.clientX - held[0], e.clientY - held[1]);
      held = [e.clientX, e.clientY];
    }
    if (e.pointerType !== "mouse") return;
    point(move || where === "globe" ? null : pick(e));
    canvas.classList.toggle("over", !!over || slide === 0);
  });
  canvas.addEventListener("pointerleave", () => point(null));

  // ---------- frame loop: pauses when the city is off screen ----------
  let seen = true;
  let last = 0;
  let time = 0;
  for (const s of Object.values(stops)) Object.assign(s, { pop: 0, wait: 0, want: false });
  scene.fog.near = 60;
  resize();
  new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(city);
  new ResizeObserver(resize).observe(city);
  const ease = (k) => k * k * (3 - 2 * k);
  const spring = (p) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!seen || document.hidden) return;
    if (!calm) time += dt;
    if (!city.classList.contains("loading")) read(dt);
    picture.scene = where === "globe" ? globe.scene : scene;
    picture.camera = where === "globe" ? globe.camera : camera;
    if (where === "globe") {
      globe.frame(dt);
      composer.render();
      city.dataset.ready = "true";
      return;
    }
    ticks.forEach((f) => f(time + 4));
    for (const [id, s] of Object.entries(stops)) {
      if (s.wait > 0) s.wait -= dt;
      else s.pop = calm ? +s.want : THREE.MathUtils.clamp(s.pop + (s.want ? dt / 0.75 : -dt / 0.4), 0, 1);
      const k = s.want ? spring(s.pop) : s.pop * s.pop;
      s.g.visible = k > 0.01;
      s.g.scale.set(0.7 + 0.3 * k, Math.max(0.01, k), 0.7 + 0.3 * k);
      s.lift += ((id === over || id === open ? 1 : 0) - s.lift) * Math.min(1, dt * 9);
      s.ring.material.opacity = s.lift;
    }
    for (const p of posts) {
      const u = p.userData;
      u.size += ((shown(p) ? 1 : 0) - u.size) * Math.min(1, dt * 7);
      p.visible = u.size > 0.02;
      p.scale.setScalar(Math.max(0.01, u.size));
    }
    if (move) {
      const { v } = move;
      move.t = Math.min(1, move.t + dt / move.time);
      const k = ease(move.t);
      controls.target.lerpVectors(move.from, v.to, ease(Math.min(1, move.t * 1.35))); // look ahead, then arrive
      camera.position.lerpVectors(move.a, v.pos, k);
      camera.fov = THREE.MathUtils.lerp(move.f0, v.fov, k);
      shift.lerpVectors(move.s0, v.shift, k);
      camera.setViewOffset(W, H, shift.x, shift.y, W, H);
      camera.lookAt(controls.target);
      if (move.t === 1) arrive();
    } else {
      controls.update();
      // The drag stops at the edge of the city
      const t = controls.target;
      const x = THREE.MathUtils.clamp(t.x, -10, 10) - t.x;
      const z = THREE.MathUtils.clamp(t.z, -10, 10) - t.z;
      t.x += x;
      t.z += z;
      camera.position.x += x;
      camera.position.z += z;
    }
    pinUp(dt);
    composer.render();
    city.dataset.ready = "true";
  });
}
