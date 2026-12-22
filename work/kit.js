// Drawing helpers for the research and project pages. The stage itself comes from /blog/blog.js.
// Every scene is drawn on a board 320 high and 760 wide, or 350 wide on a phone, and scaled to fit.
let board = { k: 1, x: 0, y: 0 };
const H = 320;

function show(steps) {
  for (const step of steps) if (step.act) step.run ??= () => {};
  const to = (X, Y) => [(X - board.x) / board.k, (Y - board.y) / board.k];
  stage({
    steps,
    draw(s, dt, t) {
      const { c, A } = s;
      const W = A.w > 600 ? 760 : 350;
      const k = Math.min(A.w / W, A.h / H);
      board = { k, x: A.x + (A.w - W * k) / 2, y: A.y + (A.h - H * k) / 2, W };
      c.save();
      c.translate(board.x, board.y);
      c.scale(k, k);
      steps[s.step].draw(s, W, dt, t);
      c.restore();
    },
    tap: (s, X, Y) => steps[s.step].tap?.(s, ...to(X, Y)),
    drag: (s, X, Y) => steps[s.step].drag?.(s, ...to(X, Y)),
    over: (s, X, Y) => steps[s.step].over?.(s, ...to(X, Y)),
  });
}
const bang = (s, x, y, color, n = 24, power = 0.8) => s.boom(board.x + x * board.k, board.y + y * board.k, color, n, power);

function card(s, x, y, w, h, { fill = "#10152a", stroke = C.line, r = 8, width = 1.5 } = {}) {
  const { c } = s;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) (c.fillStyle = fill), c.fill();
  if (stroke) (c.strokeStyle = stroke), (c.lineWidth = width), c.stroke();
}
function line(s, x1, y1, x2, y2, color = C.line, width = 2, dash = []) {
  const { c } = s;
  c.strokeStyle = color;
  c.lineWidth = width;
  c.setLineDash(dash);
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
  c.setLineDash([]);
}
function dot(s, x, y, r, color, stroke) {
  const { c } = s;
  c.beginPath();
  c.arc(x, y, Math.max(0, r), 0, 7);
  if (color) (c.fillStyle = color), c.fill();
  if (stroke) (c.strokeStyle = stroke), (c.lineWidth = 2), c.stroke();
}
// Text that breaks into lines. Returns the height it used.
function para(s, text, x, y, w, { size = 15, color = C.white, align = "left", weight = 400, gap = 1.35 } = {}) {
  const { c } = s;
  c.font = `${weight} ${size}px "Segoe UI",system-ui,sans-serif`;
  const rows = [""];
  for (const word of text.split(" ")) {
    const longer = rows.at(-1) ? rows.at(-1) + " " + word : word;
    if (c.measureText(longer).width > w && rows.at(-1)) rows.push(word);
    else rows[rows.length - 1] = longer;
  }
  rows.forEach((row, i) => s.text(row, x, y + i * size * gap, { size, color, align, weight }));
  return rows.length * size * gap;
}
function tick(s, x, y, r, good = true) {
  const { c } = s;
  dot(s, x, y, r, good ? "#5dffa826" : "#ff6b5e26", good ? C.green : C.red);
  c.lineWidth = 3;
  c.lineCap = "round";
  c.beginPath();
  if (good) c.moveTo(x - r * 0.45, y), c.lineTo(x - r * 0.1, y + r * 0.38), c.lineTo(x + r * 0.48, y - r * 0.35);
  else c.moveTo(x - r * 0.35, y - r * 0.35), c.lineTo(x + r * 0.35, y + r * 0.35), c.moveTo(x + r * 0.35, y - r * 0.35), c.lineTo(x - r * 0.35, y + r * 0.35);
  c.stroke();
  c.lineCap = "butt";
}
function lock(s, x, y, r, color = C.amber, open = 0) {
  const { c } = s;
  c.strokeStyle = color;
  c.lineWidth = r * 0.26;
  c.save();
  c.translate(x + r * 0.55, y - r * 0.1);
  c.rotate(open * 0.7);
  c.beginPath();
  c.arc(-r * 0.55, -r * 0.35, r * 0.55, Math.PI, 0);
  c.lineTo(0, 0);
  c.moveTo(-r * 1.1, -r * 0.35);
  c.lineTo(-r * 1.1, 0);
  c.stroke();
  c.restore();
  card(s, x - r * 0.9, y - r * 0.1, r * 1.8, r * 1.35, { fill: color, stroke: null, r: r * 0.2 });
  dot(s, x, y + r * 0.5, r * 0.2, "#10152a");
}
// Bars that grow. rows: { label, v, color, show }. A dashed mark can show a target.
function bars(s, W, rows, { max = 1, mark, markText, top = 0, bottom = H } = {}) {
  const each = Math.min(64, (bottom - top - (markText ? 32 : 0)) / rows.length);
  const y0 = top + (markText ? 32 : 0) + (bottom - top - (markText ? 32 : 0) - each * rows.length) / 2;
  const x1 = W - 84;
  rows.forEach((r, i) => {
    const y = y0 + i * each;
    const k = ease(s.since * 1.6 - i * 0.18);
    const h = Math.min(20, each * 0.38);
    s.text(r.label, 0, y + 9, { align: "left", size: 15, color: r.color === C.soft ? C.soft : C.white, weight: r.color === C.soft ? 400 : 600 });
    card(s, 0, y + 21, x1, h, { fill: "#1a2140", stroke: null, r: 4 });
    if (r.color !== C.soft) s.glow(r.color, 10);
    card(s, 0, y + 21, Math.max(4, (x1 * r.v * k) / max), h, { fill: r.color, stroke: null, r: 4 });
    s.flat();
    s.text(r.show ?? r.v, x1 + 14, y + 21 + h / 2, { align: "left", size: 17, color: r.color });
  });
  if (mark !== undefined) {
    const x = (x1 * mark) / max;
    line(s, x, y0 - 2, x, y0 + each * rows.length, C.white, 2, [6, 5]);
    s.text(markText, x, y0 - 14, { size: 14, color: C.white, weight: 400 });
  }
}
// Dots on two axes. pts: { x, y, label, note, color, r }, and at: "up", "down" or "left" to move the label.
function plot(s, W, pts, { x: [xa, xb], y: [ya, yb], xl, yl }) {
  const px = (v) => 26 + ((v - xa) / (xb - xa)) * (W - 60);
  const py = (v) => H - 36 - ((v - ya) / (yb - ya)) * (H - 80);
  line(s, 26, 24, 26, H - 36);
  line(s, 26, H - 36, W - 10, H - 36);
  s.text(xl, W - 10, H - 16, { align: "right", size: 14, color: C.soft, weight: 400 });
  s.text(yl, 26, 8, { align: "left", size: 14, color: C.soft, weight: 400 });
  pts.forEach((p, i) => {
    const k = pop(s.since * 1.8 - i * 0.3);
    if (k <= 0) return;
    s.glow(p.color, 16);
    dot(s, px(p.x), py(p.y), p.r * k, p.color + "cc");
    s.flat();
    if (p.at && p.at !== "left") {
      const y = py(p.y) + (p.at === "up" ? -p.r - 31 : p.r + 14);
      s.text(p.label, px(p.x), y, { size: 15 });
      s.text(p.note, px(p.x), y + 18, { size: 14, color: C.soft, weight: 400 });
      return;
    }
    const right = p.at === "left" || px(p.x) > W * 0.62;
    const lx = px(p.x) + (right ? -p.r - 8 : p.r + 8);
    s.text(p.label, lx, py(p.y) - 9, { align: right ? "right" : "left", size: 15 });
    s.text(p.note, lx, py(p.y) + 10, { align: right ? "right" : "left", size: 14, color: C.soft, weight: 400 });
  });
}
// The same "random" numbers on every visit
const dice = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
