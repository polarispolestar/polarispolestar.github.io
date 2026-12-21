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

// Two thousand dots, one for each student, around the one they elected
function school() {
  const rings = Array.from({ length: 10 }, () => "");
  for (let i = 0; i < 2000; i++) {
    const r = 34 + 146 * Math.sqrt((i + 0.5) / 2000);
    const a = i * 2.39996;
    rings[Math.min(9, Math.floor((i / 2000) * 10))] += `M${n1(240 + Math.cos(a) * r)} ${n1(204 + Math.sin(a) * r)}h0`;
  }
  return (
    rings.map((d, i) => `<path class="pop" ${late(0.9 + i * 0.14)} d="${d}" stroke="${[C.blue, "#5f7ccc", C.ivory, "#8f9cc4", C.blue][i % 5]}" stroke-width="4" stroke-linecap="round"/>`).join("") +
    `<g class="pop" ${late(0.2)}><circle cx="240" cy="204" r="25" fill="${C.gold}"/><path d="M229 204l8 8l15 -17" fill="none" stroke="${C.dark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`
  );
}

// Problems: a maze, and the way through it
function maze() {
  const [w, h, u] = [9, 8, 44];
  const [ox, oy] = [240 - (w * u) / 2, 204 - (h * u) / 2];
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const from = { 0: -1 }; // the cell before each cell
  const open = new Set();
  const trail = [0];
  while (trail.length) {
    const c = trail[trail.length - 1];
    const next = [c % w && c - 1, c % w < w - 1 && c + 1, c >= w && c - w, c < w * (h - 1) && c + w].filter((n) => n !== false && n !== 0 && !(n in from));
    if (!next.length) { trail.pop(); continue; }
    const n = next[Math.floor(random() * next.length)];
    from[n] = c;
    open.add(`${Math.min(c, n)} ${Math.max(c, n)}`);
    trail.push(n);
  }
  let walls = `M${ox + u} ${oy}H${ox + w * u}V${oy + h * u}M${ox + (w - 1) * u} ${oy + h * u}H${ox}V${oy}`;
  for (let c = 0; c < w * h; c++) {
    const [x, y] = [ox + (c % w) * u, oy + Math.floor(c / w) * u];
    if (c % w < w - 1 && !open.has(`${c} ${c + 1}`)) walls += `M${x + u} ${y}v${u}`;
    if (c < w * (h - 1) && !open.has(`${c} ${c + w}`)) walls += `M${x} ${y + u}h${u}`;
  }
  const way = [];
  for (let c = w * h - 1; c >= 0; c = from[c]) way.unshift(`${ox + ((c % w) + 0.5) * u} ${oy + (Math.floor(c / w) + 0.5) * u}`);
  const end = way[way.length - 1].split(" ");
  return `<path class="in" ${late(0.1)} d="${walls}" fill="none" stroke="#5a6cab" stroke-width="3" stroke-linecap="round"/><path class="draw" style="--d:.9s;animation-duration:3.4s" pathLength="1" d="M${way.join("L")}" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${dot(ox + u / 2, oy + u / 2, 9, C.blue, 0.5)}${dot(end[0], end[1], 11, C.pink, 4)}`;
}

// Math: 9 squares and 16 squares make 25 squares
function squares() {
  const u = 34;
  const [x, y] = [172, 255];
  const grid = (n, [px, py], [ax, ay], [bx, by], color, d) => range(n * n, (k) => {
    const [i, j] = [k % n, Math.floor(k / n)];
    const corner = (a, b) => `${n1(px + (i + a) * ax + (j + b) * bx)} ${n1(py + (i + a) * ay + (j + b) * by)}`;
    return `<path class="pop" ${late(d + k * 0.05)} d="M${corner(0.06, 0.06)}L${corner(0.94, 0.06)}L${corner(0.94, 0.94)}L${corner(0.06, 0.94)}Z" fill="${color}"/>`;
  });
  return grid(3, [x, y], [0, -u], [-u, 0], C.blue, 0.7) + grid(4, [x, y], [u, 0], [0, u], C.pink, 1.3) + grid(5, [x, y - 3 * u], [u * 0.8, u * 0.6], [u * 0.6, -u * 0.8], C.gold, 2.3) + draw(`M${x} ${y}V${y - 3 * u}L${x + 4 * u} ${y}Z`, C.ivory, 0.1, 4);
}

// Computers: a few lines of code, and the answer
function code() {
  const row = (x, y, d, parts) => `<text class="in" ${late(d)} x="${x}" y="${y}" xml:space="preserve">${parts.map(([t, c]) => `<tspan fill="${c}">${t}</tspan>`).join("")}</text>`;
  return `<rect class="in" ${late(0.1)} x="40" y="62" width="400" height="284" rx="12" fill="${C.deep}" stroke="${C.mid}" stroke-width="2"/><path class="in" ${late(0.1)} d="M40 100H440" stroke="${C.mid}" stroke-width="2"/>${[C.pink, C.gold, C.green].map((c, i) => dot(64 + i * 22, 81, 6, c, 0.3 + i * 0.1)).join("")}<g font-family="Consolas,Menlo,monospace" font-size="23">${row(66, 146, 0.7, [["for ", C.pink], ["idea ", C.ivory], ["in ", C.pink], ["ideas:", C.ivory]])}${row(66, 184, 1.3, [["    if ", C.pink], ["idea.works():", C.ivory]])}${row(66, 222, 1.9, [["        print", C.blue], ["(", C.ivory], ['"Solved"', C.gold], [")", C.ivory]])}${row(66, 306, 3, [["Solved", C.green]])}</g><path class="in" ${late(2.6)} d="M40 262H440" stroke="${C.mid}" stroke-width="2"/>`;
}

// A small neural network
function network() {
  const layers = [4, 6, 6, 3].map((n, j) => Array.from({ length: n }, (_, i) => [84 + j * 104, 204 + (i - (n - 1) / 2) * 54]));
  let lines = "";
  let sparks = "";
  for (let j = 0; j < 3; j++) layers[j].forEach(([x, y], a) => layers[j + 1].forEach(([p, q], b) => {
    lines += draw(`M${x} ${n1(y)}L${p} ${n1(q)}`, "#4a5c98", 0.3 + j * 0.35, 1.2);
    if ((a * 3 + b + j) % 5 === 0) sparks += `<circle class="spark" r="3" fill="${C.ivory}" style="offset-path:path('M${x} ${n1(y)}L${p} ${n1(q)}');animation-delay:${1.4 + j * 0.5 + (a % 3) * 0.2}s"/>`;
  }));
  return lines + sparks + layers.map((row, j) => row.map(([x, y], i) => dot(x, y, 12, [C.gold, C.blue, C.blue, C.pink][j], 0.1 + j * 0.35 + i * 0.05)).join("")).join("");
}

// The Eye: forty people in seven teams
function eye() {
  const colors = [C.gold, C.blue, C.pink, C.green, C.ivory, "#a58bea", "#e8875a"];
  const teams = colors.map((c, t) => {
    const a = (t / 7) * Math.PI * 2 - Math.PI / 2;
    const [x, y] = [240 + Math.cos(a) * 74, 204 + Math.sin(a) * 74];
    const n = t < 5 ? 6 : 5;
    return range(n, (i) => dot(x + Math.cos((i / n) * 6.283 + a) * 17, y + Math.sin((i / n) * 6.283 + a) * 17, 6, c, 0.8 + t * 0.16 + i * 0.04));
  }).join("");
  return `<path class="in" ${late(0.1)} d="M24 204Q240 -40 456 204Q240 448 24 204Z" fill="${C.deep}"/>${draw("M24 204Q240 -40 456 204Q240 448 24 204Z", C.gold, 0.2, 3)}<circle class="pop" ${late(0.4)} cx="240" cy="204" r="110" fill="#0d142b" stroke="${C.mid}" stroke-width="3"/><circle class="pop" ${late(0.6)} cx="240" cy="204" r="26" fill="${C.gold}"/><path class="in" ${late(0.8)} d="M231 202v-5a9 9 0 0 1 18 0v5M228 202h24v15h-24z" fill="none" stroke="${C.dark}" stroke-width="3.500" stroke-linejoin="round"/>${teams}`;
}

// Each scene: how long it stays, a small title, the sentence, more words, the numbers and the drawing
const SCENES = {
  home: [
    [10, "Model United Nations", "I learned to chair a room full of opinions.", "I chaired UNGA, UNHRC and UNSC committees, and was Secretary General of VVMUN 2022.", [["40+", "conferences"], ["2,000+", "students trained"], ["250", "delegates led"]], assembly],
    [8.5, "Student Body President", "My school elected me to lead.", "Emerald Valley Public School, Salem.", [["2,000+", "students"]], school],
  ],
  story: [
    [7, "How I was drawn to AI", "I like solving problems.", "The harder ones are the most fun.", [], maze],
    [7.5, "How I was drawn to AI", "First, I loved math.", "I like that you can prove an answer is right.", [], squares],
    [7.5, "How I was drawn to AI", "Then I loved computers.", "I could write down an idea and watch it work.", [], code],
    [7, "How I was drawn to AI", "At a very young age, I was drawn to AI.", "It brought math and computers together, so I started learning about it.", [], network],
    [7, "How I was drawn to AI", "I wanted solutions that could reach everyone. That is what drew me to AI.", "", [], network],
  ],
  lead: [[8.5, "Cybersecurity club", "At PSG, I co‑directed The Eye.", "We ran four events and a three-day workshop on decryption and capture the flag.", [["7", "teams"], ["40", "people"], ["250", "workshop participants"]], eye]],
};

export function makeStory(city, calm) {
  const box = document.createElement("div");
  box.className = "narrate";
  box.setAttribute("aria-hidden", "true"); // the same words are in the panel and on the page
  box.innerHTML = '<div class="bars"></div>';
  city.querySelector("canvas").after(box);
  const bars = box.firstChild;
  const layers = {}; // the drawing and the words on screen
  // The new layer fades in while the old one fades out
  function swap(name, html) {
    const old = layers[name];
    if (old) {
      old.classList.add("gone");
      setTimeout(() => old.remove(), 700);
    }
    const layer = (layers[name] = document.createElement("div"));
    layer.className = name;
    layer.innerHTML = html;
    box.append(layer);
  }
  let act = null;

  function scene() {
    const [time, topic, line, small, numbers, picture] = act.list[act.i];
    act.left = act.time = time;
    [...bars.children].forEach((b, i) => {
      b.className = i < act.i ? "done" : i === act.i ? "now" : "";
      b.style.setProperty("--time", `${time}s`);
    });
    // Two scenes with the same drawing keep it on screen
    if (act.picture !== picture) swap("art", `<svg viewBox="0 0 480 400">${picture()}</svg>`);
    act.picture = picture;
    const figures = numbers.map(([n, what]) => `<div><dt>${n}</dt><dd>${what}</dd></div>`).join("");
    swap("words", `<p class="topic">${topic}</p><p class="line">${line}</p><p class="small">${small}</p><dl>${figures}</dl>`);
  }
  function finish() {
    const { done } = act;
    act = null;
    box.classList.remove("on");
    done();
  }
  function play(id, done) {
    act = { list: SCENES[id], i: 0, done };
    if (calm) return finish(); // with reduced motion, the panel tells the story
    bars.innerHTML = act.list.map(() => "<i></i>").join("");
    scene();
    box.classList.add("on");
  }
  // Next goes to the next scene, and after the last one to the text
  function skip() {
    if (!act) return false;
    if (++act.i < act.list.length) scene();
    else finish();
    return true;
  }
  function stop() {
    act = null;
    box.classList.remove("on");
  }
  function frame(dt) {
    if (act && (act.left -= dt) <= 0) skip();
  }
  return { play, skip, stop, frame };
}
