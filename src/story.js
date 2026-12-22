// The narration: flat drawings with one sentence each. Where a number matters, the drawing counts it.
const C = { ivory: "#f1e9d8", gold: "#e2b566", blue: "#7d9cf0", deep: "#1a2646", mid: "#2c3d6e", pink: "#d9578f", rose: "#a83468", green: "#2f9c7e", skin: "#c08a62", dark: "#0b1022" };
const n1 = (n) => Math.round(n * 10) / 10;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const late = (s) => `style="--d:${n1(s * 100) / 100}s"`;
const dot = (x, y, r, fill, d, more = "") => `<circle class="pop" ${late(d)} cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" ${more}/>`;
const draw = (path, color, d, width = 2, more = "") => `<path class="draw" ${late(d)} pathLength="1" d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;

// A limb: the outline around two circles of different sizes
function limb(x1, y1, r1, x2, y2, r2, fill) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const b = Math.acos((r1 - r2) / Math.hypot(x2 - x1, y2 - y1));
  const p = (x, y, r, t) => `${n1(x + Math.cos(t) * r)} ${n1(y + Math.sin(t) * r)}`;
  return `<path fill="${fill}" d="M${p(x1, y1, r1, a + b)}A${r1} ${r1} 0 1 1 ${p(x1, y1, r1, a - b)}L${p(x2, y2, r2, a - b)}A${r2} ${r2} 0 0 1 ${p(x2, y2, r2, a + b)}Z"/>`;
}
const twice = (f) => f(-1) + f(1); // the left and the right side

// Forty seats, one for each conference, in front of the chair
function assembly() {
  let k = 0;
  const seats = [[7, 92], [9, 126], [11, 160], [13, 194]].map(([n, r]) => range(n, (i) => {
    const a = Math.PI * (1.04 - (i / (n - 1)) * 1.08);
    const [x, y] = [240 + Math.cos(a) * r, 262 - Math.sin(a) * r];
    const c = [C.blue, C.gold, C.ivory, C.pink, C.green][(k * 3) % 5];
    return `<g class="pop" ${late(0.4 + k++ * 0.045)}><rect x="${n1(x - 11)}" y="${n1(y - 2)}" width="22" height="13" rx="6.5" fill="${c}"/><circle cx="${n1(x)}" cy="${n1(y - 9)}" r="6.2" fill="${c}"/></g>`;
  })).join("");
  const desk =
    `<path d="M182 292H298L288 368H192Z" fill="${C.mid}"/><path d="M172 280H308V294H172Z" fill="${C.ivory}"/>` +
    `<circle cx="240" cy="330" r="21" fill="none" stroke="${C.gold}" stroke-width="2"/><path d="M219 330H261M240 309V351M225 316Q240 324 255 316M225 344Q240 336 255 344M240 309Q222 330 240 351M240 309Q258 330 240 351" fill="none" stroke="${C.gold}" stroke-width="1.300"/>` +
    `<g class="gavel"><path d="M228 268L262 246" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/><path d="M216 260L230 282" stroke="${C.gold}" stroke-width="13"/></g>`;
  return `${seats}<g class="in" ${late(0.2)}>${desk}</g>`;
}

// My picture, in a slow ring
function portrait() {
  return `<clipPath id="face"><circle cx="240" cy="204" r="132"/></clipPath><image class="in" ${late(0.1)} href="/images/amitha.png" x="108" y="72" width="264" height="264" clip-path="url(#face)"/>${draw("M240 52A152 152 0 1 1 239.9 52", C.gold, 0.3, 3)}`;
}

// The Eye: forty people in seven teams stand in the shape of an eye, and it looks around
function eye() {
  const colors = [C.gold, C.blue, C.pink, C.green, C.ivory, "#a58bea", "#e8875a"];
  const lid = (k, side) => [(1 - k) ** 2 * 26 + 2 * k * (1 - k) * 240 + k * k * 454, 204 + side * 2 * k * (1 - k) * 262];
  const fine = [...Array.from({ length: 200 }, (_, i) => lid(i / 200, -1)), ...Array.from({ length: 200 }, (_, i) => lid(1 - i / 200, 1))];
  const steps = fine.map(([x, y], i) => Math.hypot(x - fine[(i + 1) % 400][0], y - fine[(i + 1) % 400][1]));
  const total = steps.reduce((a, b) => a + b);
  const people = [];
  let far = 0;
  fine.forEach((p, i) => {
    if (far >= (people.length * total) / 26 - 0.001 && people.length < 26) people.push(p);
    far += steps[i];
  });
  for (let i = 0; i < 14; i++) people.push([240 + Math.cos((i / 14) * 6.283) * 80, 204 + Math.sin((i / 14) * 6.283) * 80]);
  const angle = ([x, y]) => (Math.atan2(y - 204, x - 240) + Math.PI * 2.5) % (Math.PI * 2);
  people.sort((a, b) => angle(a) - angle(b));
  const crowd = people.map(([x, y], i) => `<g class="pop" ${late(0.4 + i * 0.06)} fill="${colors[Math.floor((i * 7) / 40)]}"><rect x="${n1(x - 10)}" y="${n1(y - 1)}" width="20" height="13" rx="6"/><circle cx="${n1(x)}" cy="${n1(y - 8)}" r="6"/></g>`).join("");
  return `${crowd}<g class="look"><circle class="pop" ${late(0.2)} cx="240" cy="204" r="42" fill="${C.mid}"/><circle class="pop" ${late(0.4)} cx="240" cy="204" r="28" fill="${C.gold}"/><path class="in" ${late(0.8)} d="M231 202v-5a9 9 0 0 1 18 0v5M228 202h24v15h-24z" fill="none" stroke="${C.dark}" stroke-width="3.500" stroke-linejoin="round"/></g>`;
}

// Each slide: a small title, the sentence, more words, the numbers and one or two drawings
const SCENES = {
  me: ["Master's student, Columbia University", "Hi, I'm Amitha.", "I teach machines to learn, and they teach me patience. I enjoy hard problems, learning fast and building from the ground up.", [["6", "research papers"], ["1st", "prize, Best Paper"], ["4", "internships"]], [portrait]],
  lead: ["Leading people", "I learned to chair a room full of opinions.", "I trained students for Model United Nations and was Secretary General of VVMUN 2022. At PSG, I co‑directed The Eye, the cybersecurity club.", [["40+", "conferences"], ["2,000+", "students trained"], ["40", "people in The Eye"]], [assembly, eye]],
};

export function makeStory(city) {
  const box = document.createElement("div");
  box.className = "narrate";
  box.setAttribute("aria-live", "polite");
  city.querySelector("canvas").after(box);
  const layers = {}; // the drawing and the words on screen
  let scene = null;
  let shown = null; // the drawing
  // The new layer fades in while the old one fades out
  function swap(name, html) {
    const old = layers[name];
    if (old) {
      old.classList.add("gone");
      setTimeout(() => old.remove(), 700);
    }
    const layer = (layers[name] = document.createElement("div"));
    layer.className = name;
    if (name === "art") layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = html;
    box.append(layer);
  }
  // Show one of the drawings of this slide
  function part(i) {
    const picture = scene[4][i];
    if (!picture || picture === shown) return;
    shown = picture;
    swap("art", `<svg viewBox="0 0 480 400">${picture()}</svg>`);
  }
  function show(id) {
    scene = SCENES[id];
    const [topic, line, small, numbers] = scene;
    const figures = numbers.map(([n, what]) => `<div><dt>${n}</dt><dd>${what}</dd></div>`).join("");
    swap("words", `<p class="topic">${topic}</p><p class="line">${line}</p><p class="small">${small}</p><dl>${figures}</dl>`);
    shown = null;
    part(0);
    box.classList.add("on");
  }
  const hide = () => box.classList.remove("on");
  return { show, hide, part };
}
