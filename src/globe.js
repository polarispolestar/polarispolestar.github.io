// The opening: a globe that goes from Salem to Coimbatore to New York, before the walk in the city.
import * as THREE from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { coast, close } from "./land.js";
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

export function makeGlobe(city, renderer, calm) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#05070f");
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 300);

  // ---------- the earth ----------
  // The land is painted once for the whole world, and again in finer detail around India and New York
  const shores = coast.split(";").map((run) => {
    let x = 0;
    let y = 0;
    return run.split(" ").map((p) => {
      const [a, b] = p.split(",");
      x += parseInt(a, 36);
      y += parseInt(b, 36);
      return [x / 100, y / 100];
    });
  });
  const paint = (w, h, lon, lat, degrees) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d");
    const k = w / degrees;
    x.fillRect(0, 0, w, h);
    x.fillStyle = "#fff";
    x.beginPath();
    for (const run of shores) {
      // Follow a coast across the date line, and draw it once more on the other side of the map
      const lons = [run[0][0]];
      for (let i = 1; i < run.length; i++) lons.push(run[i][0] + 360 * Math.round((lons[i - 1] - run[i][0]) / 360));
      const pole = Math.abs(lons[0] - lons[lons.length - 1]) > 90;
      for (const turn of pole ? [0] : [-360, 0, 360]) {
        run.forEach(([, b], i) => x[i ? "lineTo" : "moveTo"]((lons[i] + turn - lon) * k, (lat - b) * k));
        if (pole) {
          x.lineTo((180 - lon) * k, (lat + 90) * k); // Antarctica closes at the pole
          x.lineTo((-180 - lon) * k, (lat + 90) * k);
        }
        x.closePath();
      }
    }
    x.fill("evenodd");
    const t = new THREE.CanvasTexture(c);
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    return t;
  };
  const box = (b) => new THREE.Vector3(b.lon - b.size / 2, b.lat + b.size / 2, b.size);
  const near = (b) => paint(1536, 1536, b.lon - b.size / 2, b.lat + b.size / 2, b.size);
  const earth = new THREE.ShaderMaterial({
    uniforms: { world: { value: paint(4096, 2048, -180, 90, 360) }, a: { value: near(close[0]) }, b: { value: near(close[1]) }, boxA: { value: box(close[0]) }, boxB: { value: box(close[1]) } },
    vertexShader: "varying vec3 n;varying vec3 v;varying vec3 p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=position;n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",
    fragmentShader: `uniform sampler2D world;uniform sampler2D a;uniform sampler2D b;uniform vec3 boxA;uniform vec3 boxB;varying vec3 n;varying vec3 v;varying vec3 p;
      float land(sampler2D t,vec3 k,vec2 g,float old){vec2 u=vec2(g.x-k.x,k.y-g.y)/k.z;if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return old;return texture2D(t,vec2(u.x,1.-u.y)).r;}
      void main(){vec3 d=normalize(p);vec2 g=vec2(degrees(atan(d.x,d.z)),degrees(asin(clamp(d.y,-1.,1.))));
        float k=texture2D(world,vec2((g.x+180.)/360.,(g.y+90.)/180.)).r;k=land(a,boxA,g,k);k=land(b,boxB,g,k);
        float up=max(dot(n,v),0.);float light=.62+.38*max(dot(n,normalize(vec3(-.45,.6,.66))),0.);
        vec3 c=mix(vec3(.0045,.0085,.021),vec3(.021,.034,.066),smoothstep(.3,.7,k))*light;
        gl_FragColor=vec4(c+vec3(.05,.14,.42)*pow(1.-up,3.4),1.);}`,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.998, 128, 96), earth));
  const air = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: "varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",
    fragmentShader: "varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.2,0.,1.),3.2);gl_FragColor=vec4(vec3(.03,.2,.74)*k*.6,k);}",
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 64, 48), air));

  const edge = [];
  for (const run of shores) for (let i = 1; i < run.length; i++) if (Math.abs(run[i][0] - run[i - 1][0]) < 90) edge.push(at(run[i - 1][1], run[i - 1][0], R * 1.0005), at(run[i][1], run[i][0], R * 1.0005));
  scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(edge), new THREE.LineBasicMaterial({ color: "#7f9fd0", transparent: true, opacity: 0.5 })));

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
    const line = new Line2(new LineGeometry().setPositions(pts), new LineMaterial({ color, linewidth: 2.2 }));
    line.frustumCulled = false;
    line.userData = { drawn: 0, want: 0, pts };
    scene.add(line);
    return line;
  };
  const routes = { psg: route("salem", "psg", 0.004, "#e2b566"), uni: route("psg", "uni", 0.16, "#e2b566") };

  // The aeroplane that draws the line from Coimbatore to New York. Its nose points along z and its top along y.
  const plane = new THREE.Group();
  {
    const paint = new THREE.MeshBasicMaterial({ color: "#f3ead6" });
    const shade = new THREE.MeshBasicMaterial({ color: "#c9b48a" });
    const wing = (pts, m, y) => {
      const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, z)));
      const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), m);
      o.rotation.x = Math.PI / 2;
      o.position.y = y;
      plane.add(o);
      return o;
    };
    const hull = [[0, -1], [0.05, -0.92], [0.1, -0.6], [0.125, -0.2], [0.125, 0.5], [0.1, 0.78], [0.05, 0.95], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y));
    const tube = new THREE.Mesh(new THREE.LatheGeometry(hull, 20), paint);
    tube.rotation.x = Math.PI / 2;
    plane.add(tube);
    wing([[0, 0.34], [0.98, -0.3], [0.98, -0.46], [0, -0.14], [-0.98, -0.46], [-0.98, -0.3]], shade, 0.01);
    wing([[0, -0.62], [0.4, -0.88], [0.4, -1], [0, -0.9], [-0.4, -1], [-0.4, -0.88]], shade, 0.05);
    const fin = wing([[0.1, -0.58], [0.42, -0.94], [0.42, -1.04], [0.1, -0.96]], paint, 0);
    fin.rotation.set(Math.PI / 2, -Math.PI / 2, 0);
    fin.position.x = 0.015;
  }
  plane.visible = false;
  scene.add(plane);
  const nose = new THREE.Vector3();
  const top = new THREE.Vector3();
  const wingSide = new THREE.Vector3();
  const facing = new THREE.Matrix4();
  // Put the aeroplane at this share of the way
  function fly(k) {
    const { pts } = routes.uni.userData;
    const f = clamp(k, 0, 1) * 120;
    const i = Math.min(119, Math.floor(f));
    const from = nose.fromArray(pts, i * 3).clone();
    nose.fromArray(pts, i * 3 + 3);
    plane.position.copy(from).lerp(nose, f - i);
    nose.sub(from).normalize();
    // Turn its top a little towards the viewer, so that its shape stays clear
    top.copy(plane.position).normalize().add(wingSide.copy(camera.position).sub(plane.position).normalize());
    wingSide.crossVectors(top, nose).normalize();
    top.crossVectors(nose, wingSide);
    plane.quaternion.setFromRotationMatrix(facing.makeBasis(wingSide, top, nose));
    // The same size on the screen from every distance, and smaller at take-off and landing
    const px = wide() ? 25 : 19;
    plane.scale.setScalar((px * plane.position.distanceTo(camera.position) * 2 * Math.tan(16 * RAD)) / H * clamp(Math.min(k, 1 - k) * 14, 0, 1));
    plane.visible = plane.scale.x > 1e-4;
  }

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
  const people = makePeople(scene, renderer, calm);
  const SOLO = { home: "salem", story: "salem", lead: "psg" };
  const TALK = { homeText: "salem", storyText: "salem", leadText: "psg" };
  // The free width and height for the figurines, as shares of the height of the picture
  const room = () => (SOLO[step] ? { w: (W * 0.94) / H, h: wide() ? 0.62 : 0.5 } : { w: (W * (wide() ? 0.56 : 0.94)) / H, h: wide() ? 0.62 : 0.32 });

  // ---------- the camera ----------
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
    lead: () => ({ ...VIEWS.home(), lat: 11.02, lon: 77 }),
    leadText: () => ({ ...VIEWS.homeText(), lat: 11.02, lon: 77 }),
    psg: () => ({ lat: 11.1, lon: 77.6, d: wide() ? 13.2 : 13.8, x: side()[0], y: side()[1] }),
    uni: () => ({ lat: 40.81, lon: -73.96, d: wide() ? 13.6 : 14.4, x: side()[0], y: side()[1] }),
    me: () => ({ lat: 38, lon: 8, d: whole(wide() ? 0.76 : 0.56), x: side()[0], y: wide() ? H * 0.04 : side()[1] }),
    dive: () => ({ lat: 40.81, lon: -73.96, d: 10.5, x: 0, y: 0 }),
  };
  const SHOWN = { start: ["salem"], name: ["salem"], home: ["salem"], homeText: ["salem"], story: ["salem"], storyText: ["salem"], lead: ["psg"], leadText: ["psg"], psg: ["salem", "psg"], uni: ["uni"], me: ["salem", "uni"], dive: [] };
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
    } else {
      people.stop();
      to(id, start);
    }
  }
  function to(id, done) {
    if (!SOLO[id] && !TALK[id]) people.stop();
    city.classList.toggle("tale-on", id === "story");
    city.classList.toggle("stage", !!(SOLO[id] || TALK[id]));
    const from = { ...now, lat: now.lat + drag.lat, lon: now.lon + drag.lon };
    drag.lat = drag.lon = 0;
    step = id;
    const far = Math.hypot(VIEWS[id]().lat - from.lat, VIEWS[id]().lon - from.lon);
    const flight = id === "uni" && far > 90;
    const time = flight ? 6 : id === "name" ? 2.6 : id === "dive" ? 1.5 : clamp(1.6 + far / 55, 1.8, 4);
    trip = { t: calm ? 1 : 0, time, from, far, done, flight };
    lap = 0;
    routes.psg.userData.want = id === "psg" || id === "uni" || id === "me" ? 1 : 0;
    routes.uni.userData.want = id === "uni" || id === "me" || id === "dive" ? 1 : 0;
  }

  function resize(w, h) {
    W = w;
    H = h;
    camera.aspect = W / H;
    if (!trip) now = VIEWS[step]();
  }

  let ground = "salem";
  let lap = 0;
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

    ground = SOLO[step] || TALK[step] || ground;
    people.frame(dt, camera, pins.find((p) => p.id === ground).pos, room());

    plane.visible = false;
    for (const line of Object.values(routes)) {
      const u = line.userData;
      const speed = line === routes.uni ? 0.3 : 0.8;
      if (trip?.flight && line === routes.uni) {
        // The aeroplane leaves and lands with the camera
        u.drawn = clamp((ease(trip.t) - 0.04) / 0.94, 0, 1);
        fly(u.drawn);
      } else u.drawn = calm ? u.want : u.want ? Math.min(1, u.drawn + dt * speed) : Math.max(0, u.drawn - dt * 3);
      line.visible = u.drawn > 0.005;
      line.geometry.instanceCount = Math.max(1, Math.round(120 * u.drawn));
    }
    if (step === "me" && !trip) {
      // With the whole journey in view, it keeps flying
      lap = calm ? 0.42 : (lap + dt / 9) % 1.12;
      fly(lap);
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
  // Next first ends the flight to the figures, and then goes from one part of the scene to the next
  function skip() {
    if (!SOLO[step]) return false;
    if (!trip) return people.skip();
    trip.t = Math.max(trip.t, 0.9);
    return true;
  }
  const hide = () => pins.forEach((p) => p.el.classList.remove("on"));
  return { scene, camera, to, show, skip, resize, frame, turn, hide };
}
