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

// Seventeen petals, one for each year, around a dancer in the half-sitting position
function dance() {
  const petals = range(17, (i) => {
    const a = (i * 360) / 17;
    return `<g transform="rotate(${n1(a)} 240 206)"><g class="pop" ${late(0.3 + i * 0.09)}><path d="M240 68C222 50 224 30 240 12C256 30 258 50 240 68Z" fill="${i % 2 ? C.mid : C.deep}" stroke="${C.gold}" stroke-width="1.6"/><circle cx="240" cy="44" r="3" fill="${C.gold}"/></g></g>`;
  });
  const body =
    twice((s) => limb(240 + s * 13, 236, 17, 240 + s * 74, 270, 12.5, C.rose) + limb(240 + s * 74, 270, 12.5, 240 + s * 40, 332, 8, C.rose)) +
    twice((s) => `<path d="M${240 + s * 34} 338h${s * 32}q${s * 4} 9 ${s * -4} 9h${s * -28}z" fill="${C.skin}"/><path d="M${240 + s * 32} 328l${s * 17} 5" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>`) +
    // The pleated front of the costume
    `<path d="M226 226H254L314 272Q240 352 166 272Z" fill="${C.pink}"/><path d="M314 272Q240 352 166 272L172 262Q240 334 308 262Z" fill="${C.gold}"/>` +
    range(9, (i) => { const k = (i + 1) / 10; const x = 166 + 148 * k; const y = 272 + 160 * k * (1 - k) - 9; return `<path d="M${n1(232 + 16 * k)} 230L${n1(x)} ${n1(y)}" stroke="${C.rose}" stroke-width="1.6"/>`; }) +
    twice((s) => limb(240 + s * 27, 160, 9, 240 + s * 74, 168, 7.5, C.green) + limb(240 + s * 74, 168, 7, 240 + s * 116, 152, 4.8, C.skin) + `<path d="M${240 + s * 105} 150l${s * 3} 11" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/><path d="M${240 + s * 114} 149q${s * 12} -3 ${s * 20} -17l${s * 3} 2q${s * -3} 18 ${s * -19} 24z" fill="${C.skin}"/>`) +
    `<path d="M213 152Q240 142 267 152Q264 184 257 208H223Q216 184 213 152Z" fill="${C.green}"/><path d="M223 208H257Q268 226 266 240H214Q212 226 223 208Z" fill="${C.pink}"/>` +
    `<path d="M216 154L229 150L262 204L252 208Z" fill="${C.pink}"/><path d="M222 209H258" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M232 128H248V148Q240 156 232 148Z" fill="${C.skin}"/><path d="M226 150Q240 166 254 150" fill="none" stroke="${C.gold}" stroke-width="3.6" stroke-linecap="round"/>` +
    // Head, hair, flowers and jewellery
    `<path d="M218 104a22 22 0 0 1 44 0z" fill="${C.ivory}"/><circle cx="240" cy="106" r="18.5" fill="${C.dark}"/><path d="M224.500 108Q224.500 135 240 138Q255.500 135 255.500 108Q240 90 224.500 108Z" fill="${C.skin}"/>` +
    `<path d="M223 109Q240 88 257 109" fill="none" stroke="${C.gold}" stroke-width="3.2" stroke-linecap="round"/><circle cx="240" cy="103" r="3.200" fill="${C.gold}"/><circle cx="240" cy="111" r="1.900" fill="${C.rose}"/>` +
    twice((s) => `<circle cx="${240 + s * 17}" cy="124" r="3.400" fill="${C.gold}"/>`);
  return `<g class="turn slow" style="transform-origin:240px 206px">${petals}</g><circle class="pop" ${late(0.1)} cx="240" cy="206" r="128" fill="#131c38"/><g class="in" ${late(0.5)}><g transform="translate(24 8) scale(.9)">${body}</g></g>`;
}

// An open book, and a dark city that rises from it
function books() {
  const towers = [[96, 74, 34], [134, 118, 30], [168, 92, 26], [198, 158, 34], [236, 196, 28], [268, 136, 36], [308, 104, 26], [338, 128, 30], [372, 66, 32]];
  const city = towers.map(([x, h, w], i) => {
    const windows = range(Math.floor(h / 20) * 2, (k) => ((k * 7 + i * 5) % 3 ? `<rect class="pop" ${late(1.3 + ((k * 5 + i * 3) % 11) * 0.12)} x="${x + 6 + (k % 2) * (w - 18)}" y="${268 - h + 10 + (k >> 1) * 19}" width="6" height="8" fill="${(k + i) % 4 ? C.gold : C.blue}"/>` : ""));
    return `<g class="rise" ${late(0.3 + i * 0.07)}><path d="M${x} 268V${268 - h}${i % 3 === 1 ? `L${x + w / 2} ${268 - h - 20}L${x + w} ${268 - h}` : `H${x + w}`}V268Z" fill="${i % 2 ? C.mid : C.deep}"/>${windows}</g>`;
  }).join("");
  const page = (s) => {
    const x = (v) => 240 + s * v;
    return `<path d="M${x(0)} 292Q${x(70)} 258 ${x(170)} 276V352Q${x(70)} 334 ${x(0)} 368Z" fill="${C.ivory}"/>` + range(4, (i) => draw(`M${x(22)} ${301 + i * 14}Q${x(74)} ${281 + i * 14} ${x(i === 3 ? 100 : 148)} ${(i === 3 ? 284 : 288) + i * 14}`, "#b3a88f", 0.7 + i * 0.12, 2.4));
  };
  return `${dot(330, 84, 30, C.ivory, 0.2)}<circle class="pop" ${late(0.2)} cx="342" cy="76" r="27" fill="#0b1124"/>${city}<path d="M62 284L240 300L418 284V364L240 382L62 364Z" fill="${C.rose}"/>${twice(page)}`;
}

// A squash court from above: the ball goes from the racket to the front wall and back
function squash() {
  const way = "M322 292L196 62L112 214L322 292";
  return (
    `<rect class="in" ${late(0.1)} x="96" y="36" width="288" height="338" rx="3" fill="${C.deep}"/>` +
    draw("M96 36H384V374H96Z", C.ivory, 0.2, 3) + draw("M96 222H384", C.pink, 0.6, 2.5) + draw("M240 222V374", C.pink, 0.8, 2.5) + draw("M96 288H162V222M384 288H318V222", C.pink, 1, 2.5) +
    `<path d="M96 36H384" stroke="${C.gold}" stroke-width="8"/>` +
    `<path class="dash" d="${way}" fill="none" stroke="${C.blue}" stroke-width="2" stroke-dasharray="3 8" stroke-linecap="round"/>` +
    `<g class="in" ${late(0.9)}><g transform="translate(-6 -2) rotate(-32 330 300)"><ellipse cx="330" cy="292" rx="22" ry="29" fill="#0b112488" stroke="${C.gold}" stroke-width="4.500"/>${range(5, (i) => `<path d="M${318 + i * 6} ${i % 4 ? 267 : 273}V${i % 4 ? 317 : 311}M${i % 4 ? 310 : 315} ${276 + i * 8}H${i % 4 ? 350 : 345}" stroke="${C.ivory}" stroke-width=".8" opacity=".6"/>`)}<path d="M330 321V346" stroke="${C.gold}" stroke-width="5"/><path d="M330 346V380" stroke="${C.blue}" stroke-width="9" stroke-linecap="round"/></g></g>` +
    `<circle class="ball" r="7" fill="${C.gold}" style="offset-path:path('${way}')"/>`
  );
}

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

// The solar system from sixth grade
function planets() {
  const list = [[42, 4, "#a89c8d", 7], [62, 6.5, C.gold, 11], [84, 7, C.blue, 15], [106, 5.5, C.pink, 21], [134, 13, "#d3a878", 30], [162, 10.5, C.ivory, 40], [184, 8, C.green, 54]];
  return `<circle class="pop" ${late(0.1)} cx="240" cy="204" r="22" fill="${C.gold}"/>` + list.map(([r, s, c, t], i) => draw(`M${240 + r} 204A${r} ${r} 0 1 1 ${240 - r} 204A${r} ${r} 0 1 1 ${240 + r} 204`, "#46568c", 0.2 + i * 0.12, 1.5) + `<g class="turn" style="transform-origin:240px 204px;animation-duration:${t}s;animation-delay:-${i * 5.3}s"><g class="pop" ${late(0.5 + i * 0.12)}><circle cx="${240 + r}" cy="204" r="${s}" fill="${c}"/>${i === 5 ? `<ellipse cx="${240 + r}" cy="204" rx="18" ry="5" fill="none" stroke="${C.gold}" stroke-width="2" transform="rotate(-24 ${240 + r} 204)"/>` : ""}</g></g>`).join("");
}

// Small savings that grow
function savings() {
  return range(7, (i) => {
    const n = [1, 2, 3, 5, 7, 10, 14][i];
    return range(n, (j) => `<g class="fall" ${late(0.2 + i * 0.16 + j * 0.06)}><rect x="${60 + i * 53}" y="${330 - j * 18}" width="42" height="14" rx="7" fill="${j % 2 ? "#c99a4c" : C.gold}"/></g>`);
  }) + draw("M46 352H440", C.ivory, 0.1, 2.5) + draw("M81 302L134 284L187 266L240 230L293 194L346 140L399 68", C.blue, 1.5, 3) + `<g class="pop" ${late(2.6)}><circle cx="399" cy="62" r="7" fill="${C.blue}"/></g>`;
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
    [9, "Bharatanatyam", "I started dancing at five.", "I completed my arangetram, and today I am a professional dancer. It taught me discipline, balance and resilience.", [["17", "years of practice"]], dance],
    [7.5, "Reading", "I am a voracious reader.", "I truly enjoy dystopian novels and Sarah J. Maas.", [], books],
    [7, "Squash", "On court, I read the shot, then move.", "", [], squash],
    [10, "Model United Nations", "I learned to chair a room full of opinions.", "I chaired UNGA, UNHRC and UNSC committees, and was Secretary General of VVMUN 2022.", [["40+", "conferences"], ["2,000+", "students trained"], ["250", "delegates led"]], assembly],
    [8.5, "Student Body President", "My school elected me to lead.", "Emerald Valley Public School, Salem.", [["2,000+", "students"]], school],
  ],
  story: [
    [6.5, "How I was drawn to AI", "In sixth grade, we were asked to draw the solar system. I built one.", "", [], planets],
    [6.5, "How I was drawn to AI", "“You think beyond conventional boundaries; you will be a leader one day.”", "My teacher", [], planets],
    [7, "How I was drawn to AI", "At my parents' office, I saw how small money decisions change people's lives.", "", [], savings],
    [7, "How I was drawn to AI", "I wanted solutions that could reach everyone. That is what drew me to AI.", "", [], network],
  ],
  lead: [[8.5, "Cybersecurity club", "At PSG, I co‑directed The Eye.", "We ran four events and a three-day workshop on decryption and capture the flag.", [["7", "teams"], ["40", "people"], ["250", "workshop participants"]], eye]],
};

export function makeStory(city, calm) {
  const box = document.createElement("div");
  box.className = "narrate";
  box.setAttribute("aria-hidden", "true"); // the same words are in the panel and on the page
  box.innerHTML = '<div class="bars"></div><div class="art"></div><div class="words"><p class="topic"></p><p class="line"></p><p class="small"></p><dl></dl></div>';
  city.querySelector("canvas").after(box);
  const [bars, art, words] = box.children;
  let act = null;

  function scene() {
    const [time, topic, line, small, numbers, picture] = act.list[act.i];
    act.left = act.time = time;
    [...bars.children].forEach((b, i) => {
      b.className = i < act.i ? "done" : i === act.i ? "now" : "";
      b.style.setProperty("--time", `${time}s`);
    });
    if (act.picture !== picture) art.innerHTML = `<svg viewBox="0 0 480 400">${picture()}</svg>`;
    act.picture = picture;
    words.children[0].textContent = topic;
    words.children[1].textContent = line;
    words.children[2].textContent = small;
    words.children[3].innerHTML = numbers.map(([n, what]) => `<div><dt>${n}</dt><dd>${what}</dd></div>`).join("");
    words.classList.remove("on");
    void words.offsetWidth; // start the entrance again
    words.classList.add("on");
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
