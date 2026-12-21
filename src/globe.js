// The opening: a globe that goes from Salem to Coimbatore to New York, before the walk in the city.
import * as THREE from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { coast, world, close } from "./land.js";
import { makePeople } from "./people.js";

const R = 10;
const RAD = Math.PI / 180;
const at = (lat, lon, r = R) => new THREE.Vector3(Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)).multiplyScalar(r);
const PLACES = {
  salem: { name: "Salem, Tamil Nadu", lat: 11.66, lon: 78.15, side: "right" },
  psg: { name: "PSG Tech, Coimbatore", lat: 11.02, lon: 77.0, side: "left" },
  uni: { name: "Columbia, New York", lat: 40.81, lon: -73.96, side: "right" },
};
const ease = (k) => k * k * (3 - 2 * k);
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;

export function makeGlobe(city, calm) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#05070f");
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 300);

  // ---------- the earth ----------
  const rim = (side, power, color, gain) =>
    new THREE.ShaderMaterial({
      side,
      transparent: side === THREE.BackSide,
      depthWrite: side !== THREE.BackSide,
      blending: side === THREE.BackSide ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { c: { value: new THREE.Color(color) }, base: { value: new THREE.Color("#070c1e") } },
      vertexShader: "varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",
      fragmentShader:
        side === THREE.BackSide
          ? `uniform vec3 c;varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.2,0.,1.),${power});gl_FragColor=vec4(c*k*${gain},k);}`
          : `uniform vec3 c;uniform vec3 base;varying vec3 n;varying vec3 v;void main(){float k=pow(1.-max(dot(n,v),0.),${power});gl_FragColor=vec4(base+c*k*${gain},1.);}`,
    });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.998, 96, 64), rim(THREE.FrontSide, "3.0", "#2f6bd8", "0.85")));
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 64, 48), rim(THREE.BackSide, "3.2", "#2f7de0", "0.7")));

  const bit = (s) => {
    const b = atob(s);
    return (i) => (b.charCodeAt(i >> 3) >> (i & 7)) & 1;
  };
  const dots = (list, size, color) => {
    const m = new THREE.PointsMaterial({ color, size, sizeAttenuation: false, transparent: true, depthWrite: false });
    const p = new THREE.Points(new THREE.BufferGeometry().setFromPoints(list), m);
    m.userData.size = size;
    scene.add(p);
    return m;
  };
  const inBox = (lat, lon) => close.some((b) => Math.hypot((lat - b.lat) / b.size, (lon - b.lon) / b.size) < 0.5);
  const land = [];
  const under = []; // dots that make way for the finer ones in a close-up
  const has = bit(world.bits);
  for (let i = 0; i < world.count; i++) {
    if (!has(i)) continue;
    const lat = Math.asin(1 - (2 * (i + 0.5)) / world.count) / RAD;
    let lon = ((i * Math.PI * (3 - Math.sqrt(5))) / RAD) % 360;
    if (lon > 180) lon -= 360;
    (inBox(lat, lon) ? under : land).push(at(lat, lon));
  }
  const fine = [];
  for (const b of close) {
    const on = bit(b.bits);
    for (let i = 0; i < b.count; i++)
      for (let j = 0; j < b.count; j++) {
        const lat = b.lat - b.size / 2 + i * b.gap;
        const lon = b.lon - b.size / 2 + j * b.gap;
        if (on(i * b.count + j) && inBox(lat, lon)) fine.push(at(lat, lon));
      }
  }
  const landDots = dots(land, 2, "#5f86d8");
  const underDots = dots(under, 2, "#5f86d8");
  const fineDots = dots(fine, 2, "#5f86d8");

  const edge = [];
  for (const run of coast.split(";")) {
    let x = 0;
    let y = 0;
    let last = null;
    for (const p of run.split(" ")) {
      const [a, b] = p.split(",");
      x += parseInt(a, 36);
      y += parseInt(b, 36);
      const v = at(y / 100, x / 100, R * 1.0005);
      if (last) edge.push(last, v);
      last = v;
    }
  }
  scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(edge), new THREE.LineBasicMaterial({ color: "#58d5f5", transparent: true, opacity: 0.6 })));

  const sky = [];
  for (let i = 0; i < 700; i++) sky.push(new THREE.Vector3().randomDirection().multiplyScalar(120 + Math.random() * 60));
  dots(sky, 1.5, "#7d92dd").opacity = 0.7;

  // ---------- the route ----------
  const route = (a, b, lift, color) => {
    const p = at(PLACES[a].lat, PLACES[a].lon, 1);
    const q = at(PLACES[b].lat, PLACES[b].lon, 1);
    const w = p.angleTo(q);
    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const k = i / 120;
      const v = p.clone().multiplyScalar(Math.sin((1 - k) * w)).addScaledVector(q, Math.sin(k * w)).divideScalar(Math.sin(w));
      v.multiplyScalar(R * (1.002 + lift * Math.sin(k * Math.PI)));
      pts.push(v.x, v.y, v.z);
    }
    const line = new Line2(new LineGeometry().setPositions(pts), new LineMaterial({ color, linewidth: 3 }));
    line.frustumCulled = false;
    line.userData = { drawn: 0, want: 0 };
    scene.add(line);
    return line;
  };
  const routes = { psg: route("salem", "psg", 0.004, "#ffbf47"), uni: route("psg", "uni", 0.16, "#ff5fb4") };

  // ---------- place names ----------
  const pins = Object.entries(PLACES).map(([id, p]) => {
    const el = document.createElement("div");
    el.className = `pin ${id} ${p.side}`;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = "<i></i><span></span>";
    el.lastChild.textContent = p.name;
    city.append(el);
    return { id, el, pos: at(p.lat, p.lon), on: false };
  });

  // ---------- the figurines at Salem ----------
  const people = makePeople(scene, calm);
  const SOLO = { home: 1, story: 1 };
  const TALK = { homeText: 1, storyText: 1 };
  // The free width and height for the figurines, as shares of the height of the picture
  const room = () => (SOLO[step] ? { w: (W * 0.94) / H, h: wide() ? 0.62 : 0.5 } : { w: (W * (wide() ? 0.56 : 0.94)) / H, h: wide() ? 0.62 : 0.32 });

  // ---------- the camera ----------
  let ratio = 1;
  let W = 1;
  let H = 1;
  const wide = () => W > 640;
  const side = () => (wide() ? [Math.min(210, W * 0.16), 0] : [0, H * 0.21]);
  // The distance at which the whole earth fills this share of the free space
  const whole = (share) => {
    const free = Math.min(1, camera.aspect * (step === "name" ? 1 : wide() ? 0.68 : 1));
    return R / Math.sin(Math.atan(Math.tan(16 * RAD) * share * free));
  };
  const VIEWS = {
    start: () => ({ lat: 11.4, lon: 77.9, d: 13.4, x: 0, y: 0 }),
    name: () => ({ lat: 37, lon: 78.15, d: whole(0.86), x: 0, y: 0 }),
    home: () => ({ lat: 11.66, lon: 78.15, d: 13.2, x: 0, y: -H * (wide() ? 0.25 : 0.14) }),
    homeText: () => ({ lat: 11.66, lon: 78.15, d: 13.2, x: side()[0], y: wide() ? -H * 0.2 : H * 0.1 }),
    story: () => VIEWS.home(),
    storyText: () => VIEWS.homeText(),
    psg: () => ({ lat: 11.1, lon: 77.6, d: wide() ? 13.2 : 13.8, x: side()[0], y: side()[1] }),
    uni: () => ({ lat: 40.81, lon: -73.96, d: wide() ? 13.6 : 14.4, x: side()[0], y: side()[1] }),
    me: () => ({ lat: 38, lon: 8, d: whole(wide() ? 0.76 : 0.56), x: side()[0], y: wide() ? H * 0.04 : side()[1] }),
    dive: () => ({ lat: 40.81, lon: -73.96, d: 10.5, x: 0, y: 0 }),
  };
  const SHOWN = { start: ["salem"], name: ["salem"], home: ["salem"], homeText: ["salem"], story: ["salem"], storyText: ["salem"], psg: ["salem", "psg"], uni: ["uni"], me: ["salem", "uni"], dive: [] };
  let step = "start";
  let now = null;
  let trip = null;
  const drag = { lat: 0, lon: 0 };

  // Show the figurines at Salem, and then move aside for the text
  function show(id, say, done) {
    const start = () => people.play(id, say, () => to(id + "Text", done));
    if (step === "homeText" && id === "story") {
      to(id);
      start();
    } else to(id, start);
  }
  function to(id, done) {
    if (!SOLO[id] && !TALK[id]) people.stop();
    city.classList.toggle("tale-on", id === "story");
    city.classList.toggle("stage", !!(SOLO[id] || TALK[id]));
    const from = { ...now, lat: now.lat + drag.lat, lon: now.lon + drag.lon };
    drag.lat = drag.lon = 0;
    step = id;
    const far = Math.hypot(VIEWS[id]().lat - from.lat, VIEWS[id]().lon - from.lon);
    const time = id === "name" ? 2.6 : id === "dive" ? 1.5 : clamp(1.6 + far / 55, 1.8, 4);
    trip = { t: calm ? 1 : 0, time, from, far, done };
    routes.psg.userData.want = id === "psg" || id === "uni" || id === "me" ? 1 : 0;
    routes.uni.userData.want = id === "uni" || id === "me" || id === "dive" ? 1 : 0;
  }

  function resize(w, h, dpr) {
    W = w;
    H = h;
    camera.aspect = W / H;
    ratio = dpr;
    if (!trip) now = VIEWS[step]();
  }

  const v = new THREE.Vector3();
  function frame(dt) {
    if (trip) {
      trip.t = Math.min(1, trip.t + dt / trip.time);
      const k = ease(trip.t);
      const goal = VIEWS[step]();
      const { from } = trip;
      now = {};
      for (const n of ["lat", "lon", "x", "y"]) now[n] = lerp(from[n], goal[n], k);
      // Zoom by height above the ground, and rise on the way to a far place
      const hump = step === "name" || step === "dive" ? 0 : clamp(trip.far / 90, 0, 1);
      now.d = R + Math.exp(lerp(Math.log(from.d - R), Math.log(goal.d - R), k));
      now.d = lerp(now.d, Math.max(now.d, whole(0.7)), hump * Math.sin(k * Math.PI) ** 0.8);
      now.lat += hump * 14 * Math.sin(k * Math.PI);
    }
    const lat = clamp(now.lat + drag.lat, -75, 80);
    camera.position.copy(at(lat, now.lon + drag.lon, now.d));
    camera.setViewOffset(W, H, now.x, now.y, W, H);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();

    people.frame(dt, camera, pins[0].pos, room());

    const zoom = clamp((24 - now.d) / 8, 0, 1);
    fineDots.opacity = 0.85 * zoom;
    underDots.opacity = 0.85 * (1 - zoom);
    landDots.opacity = 0.85;
    // Smaller dots on a small globe, so that they stay apart
    const small = clamp((H * R) / (2 * now.d * Math.tan(16 * RAD)) / 300, 0.45, 1);
    for (const m of [landDots, underDots, fineDots]) m.size = m.userData.size * ratio * small;

    for (const line of Object.values(routes)) {
      const u = line.userData;
      const speed = line === routes.uni ? 0.3 : 0.8;
      u.drawn = calm ? u.want : u.want ? Math.min(1, u.drawn + dt * speed) : Math.max(0, u.drawn - dt * 3);
      line.visible = u.drawn > 0.005;
      line.geometry.instanceCount = Math.max(1, Math.round(120 * u.drawn));
    }
    for (const p of pins) {
      v.copy(p.pos);
      const front = v.dot(camera.position) > R * R; // in front of the horizon
      v.project(camera);
      if (p.id === "salem") p.el.className = p.el.className.replace(/left|right/, step === "me" ? "left" : "right");
      p.el.classList.toggle("on", front && SHOWN[step].includes(p.id));
      p.el.style.transform = `translate(${((v.x + 1) / 2) * W}px,${((1 - v.y) / 2) * H}px)`;
    }
    if (trip?.t === 1) {
      const { done } = trip;
      trip = null;
      done?.();
    }
  }
  function turn(dx, dy) {
    if (trip) return;
    const k = ((now.d - R) * 2 * Math.tan(16 * RAD)) / H / R / RAD;
    drag.lon -= dx * k;
    drag.lat = clamp(drag.lat + dy * k, -30, 30);
  }
  const hide = () => pins.forEach((p) => p.el.classList.remove("on"));
  return { scene, camera, to, show, resize, frame, turn, hide };
}
