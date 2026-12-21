// Finding hidden groups: a real mixture model (expectation-maximization) on made-up customers.
(() => {
  const COLORS = ["#5fe7ff", "#ff5fb4", "#ffbf47", "#5dffa8"];
  const RGB = COLORS.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bell = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283 * rnd());
  const base = [];
  for (const [x, y, a, b, t, n] of [[0.24, 0.3, 0.07, 0.07, 0, 38], [0.7, 0.72, 0.1, 0.05, 0.6, 46], [0.72, 0.24, 0.05, 0.08, 0, 34]])
    for (let i = 0; i < n; i++) {
      const p = bell() * a;
      const q = bell() * b;
      base.push([clamp(x + p * Math.cos(t) - q * Math.sin(t), 0.03, 0.97), clamp(y + p * Math.sin(t) + q * Math.cos(t), 0.04, 0.96)]);
    }
  let people = [];
  let groups = [];
  let shown = []; // the groups as drawn, on the way to their place
  let colored = false;
  let round = 0;
  let queue = 0;
  let wait = 0;
  let picked = null;

  const start = (k) => {
    groups = [[0.46, 0.5], [0.56, 0.6], [0.6, 0.42], [0.4, 0.62]].slice(0, k).map(([x, y]) => ({ x, y, a: 0.012, b: 0, d: 0.012, w: 1 / k }));
    shown = groups.map((g) => ({ ...g, k: 0 }));
    people.forEach((p) => (p.r = null));
    colored = false;
    round = queue = 0;
    picked = null;
  };
  const chances = (x, y) => {
    const v = groups.map((g) => {
      const det = g.a * g.d - g.b * g.b;
      const X = x - g.x;
      const Y = y - g.y;
      return (g.w * Math.exp(-(g.d * X * X - 2 * g.b * X * Y + g.a * Y * Y) / (2 * det))) / Math.sqrt(det) + 1e-12;
    });
    const s = v.reduce((a, b) => a + b);
    return v.map((q) => q / s);
  };
  const guess = () => {
    people.forEach((p) => (p.r = chances(p.x, p.y)));
    colored = true;
  };
  const update = () => {
    groups.forEach((g, k) => {
      const n = people.reduce((s, p) => s + p.r[k], 1e-6);
      const mean = (f) => people.reduce((s, p) => s + p.r[k] * f(p), 0) / n;
      g.x = mean((p) => p.x);
      g.y = mean((p) => p.y);
      g.a = mean((p) => (p.x - g.x) ** 2) + 0.0008;
      g.b = mean((p) => (p.x - g.x) * (p.y - g.y));
      g.d = mean((p) => (p.y - g.y) ** 2) + 0.0008;
      g.w = n / people.length;
    });
    round++;
  };
  const settle = (n) => {
    guess();
    for (let i = 0; i < n; i++) {
      update();
      guess();
    }
  };
  const reset = (k = 3) => {
    people = base.map(([x, y], i) => ({ x, y, k: 1, i }));
    start(k);
    shown.forEach((g) => (g.k = 1));
  };
  const place = (A) => {
    const w = A.w - 44;
    const h = A.h - 44;
    return { px: (x) => A.x + 34 + x * w, py: (y) => A.y + 8 + (1 - y) * h, w, h };
  };
  const bang = (s) => {
    const { px, py } = place(s.A);
    groups.forEach((g, i) => s.boom(px(g.x), py(g.y), COLORS[i], 16, 0.6));
  };
  const middle = (s, color) => s.boom(s.A.W / 2, s.A.y + s.A.h / 2, color, 30);

  stage({
    steps: [
      {
        paper: "The report uses this example: a company wants to know which customers may stop using its service.",
        title: "A shop sees what people buy",
        text: "Each dot will be a made-up customer.",
        act: "Let them in",
        enter() {
          reset();
          shown = [];
          people.forEach((p) => (p.k = 0));
        },
        run(s) {
          people.forEach((p) => (p.k = -p.i * 0.012));
          middle(s, C.white);
        },
      },
      {
        paper: "Test scores are another example. We can see the score, but not the ability behind it.",
        title: "It cannot see why",
        text: "Some are loyal. Some may leave soon. That hidden cause is a latent variable.",
        act: "Drop in three groups",
        after: "Three guesses, all in the wrong place. That is fine.",
        enter() {
          reset();
          shown = [];
        },
        run(s) {
          start(3);
          bang(s);
        },
      },
      {
        paper: "This is the E-step. Every dot gets a chance for each group, not one fixed label.",
        title: "Guess",
        text: "How likely is each customer to be in each group?",
        act: "Color the dots",
        after: "A mixed color means the model is not sure.",
        enter: () => reset(),
        run(s) {
          guess();
          middle(s, C.violet);
        },
      },
      {
        paper: "This is the M-step. It updates the size, center and spread of each group to fit the data better.",
        title: "Update",
        text: "Move and stretch each group to fit its dots.",
        act: "Move the groups",
        after: "A little better already.",
        enter() {
          reset();
          guess();
        },
        run(s) {
          update();
          bang(s);
        },
      },
      {
        paper: "When the exact calculation is too hard, the report turns to variational inference, which gives an approximate answer.",
        title: "Guess, update, repeat",
        text: "This loop is called expectation-maximization.",
        act: "Run the loop",
        after: "It stops when nothing moves much. Nobody told it where the groups were.",
        enter() {
          reset();
          settle(1);
        },
        run: () => (queue = 24),
      },
      {
        paper: "In a hospital, the answer could be a 70% chance of an early stage and 20% of an advanced one. That says more than one fixed label.",
        title: "Chances, not labels",
        text: "Tap a dot to see how sure the model is.",
        enter() {
          reset();
          settle(30);
          picked = people.reduce((a, b) => (Math.max(...b.r) < Math.max(...a.r) ? b : a));
        },
      },
      {
        paper: "The report covers three kinds of model: for measurements, for answers in categories, and for a few factors behind many measurements.",
        title: "Your turn",
        text: "Tap an empty spot to add customers. Then change the number of groups.",
        enter() {
          reset();
          settle(30);
        },
        tools: [
          ...[2, 3, 4].map((k) => ({
            label: `${k} groups`,
            on: () => groups.length === k,
            run() {
              start(k);
              queue = 24;
            },
          })),
          {
            label: "Clear",
            run() {
              people = [];
              start(groups.length);
            },
          },
        ],
      },
    ],
    draw(s, dt) {
      const { c, A } = s;
      const { px, py, w, h } = place(A);
      c.strokeStyle = C.line;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(px(0), py(1));
      c.lineTo(px(0), py(0));
      c.lineTo(px(1), py(0));
      c.stroke();
      s.text("More visits", px(1), py(0) + 18, { align: "right", color: C.soft, size: 14, weight: 400 });
      c.save();
      c.translate(px(0) - 16, py(1));
      c.rotate(-Math.PI / 2);
      s.text("More spent", 0, 0, { align: "right", color: C.soft, size: 14, weight: 400 });
      c.restore();

      if (queue && people.length > 3 && (wait -= dt) <= 0) {
        settle(1);
        queue--;
        wait = calm ? 0 : 0.16;
        if (!queue) bang(s);
      }
      shown.forEach((g, i) => {
        for (const n of ["x", "y", "a", "b", "d"]) g[n] = near(g[n], groups[i][n], dt, 6);
        g.k = calm ? 1 : Math.min(1, g.k + dt * 2);
        const mid = (g.a + g.d) / 2;
        const off = Math.hypot((g.a - g.d) / 2, g.b);
        c.save();
        c.translate(px(g.x), py(g.y));
        c.scale(w, -h);
        c.rotate(0.5 * Math.atan2(2 * g.b, g.a - g.d));
        for (const m of [2, 1]) {
          c.beginPath();
          c.ellipse(0, 0, Math.sqrt(mid + off) * m * pop(g.k), Math.sqrt(Math.max(1e-6, mid - off)) * m * pop(g.k), 0, 0, 7);
          c.fillStyle = COLORS[i] + (m === 2 ? "14" : "20");
          c.fill();
        }
        c.restore();
        const q = 8 * pop(g.k);
        c.strokeStyle = COLORS[i];
        c.lineWidth = 3;
        s.glow(COLORS[i]);
        c.beginPath();
        c.moveTo(px(g.x) - q, py(g.y));
        c.lineTo(px(g.x) + q, py(g.y));
        c.moveTo(px(g.x), py(g.y) - q);
        c.lineTo(px(g.x), py(g.y) + q);
        c.stroke();
        s.flat();
      });
      for (const p of people) {
        if (s.step === 0 && !s.done) break;
        p.k = calm ? 1 : Math.min(1, p.k + dt * 1.6);
        if (p.k <= 0) continue;
        const goal = colored && p.r ? [0, 1, 2].map((j) => p.r.reduce((a, r, k) => a + r * RGB[k][j], 0)) : [150, 160, 200];
        p.c = p.c ? p.c.map((v, j) => near(v, goal[j], dt, 8)) : goal;
        c.fillStyle = `rgb(${p.c.map(Math.round)})`;
        const bounce = p.k < 1 ? Math.abs(Math.cos(p.k * 7.85)) * (1 - p.k) ** 2 : 0;
        c.beginPath();
        c.arc(px(p.x), py(p.y) - bounce * h * 0.8, p === picked ? 9 : 4.6, 0, 7);
        c.fill();
        if (p === picked) {
          c.strokeStyle = C.white;
          c.lineWidth = 2;
          c.stroke();
        }
      }
      if (picked?.r) {
        const bw = 150;
        const bh = 20 + picked.r.length * 24;
        const x = clamp(px(picked.x) + 20, A.x, A.x + A.w - bw);
        const y = clamp(py(picked.y) - bh - 14, A.y, A.y + A.h);
        c.fillStyle = "#0d1226f2";
        c.strokeStyle = C.line;
        c.lineWidth = 1;
        c.beginPath();
        c.roundRect(x, y, bw, bh, 6);
        c.fill();
        c.stroke();
        picked.r.forEach((r, i) => {
          const Y = y + 22 + i * 24;
          c.fillStyle = COLORS[i];
          c.fillRect(x + 12, Y - 6, Math.max(2, 76 * r * ease(s.since * 2.5)), 12);
          s.text(`${Math.round(r * 100)}%`, x + bw - 12, Y, { align: "right" });
        });
      }
      if (s.step === 4 && round > 1) s.text(`Round ${round}`, px(1), py(1) + 8, { align: "right", color: C.cyan, size: 17 });
    },
    tap(s, X, Y) {
      if (s.step < 5) return;
      const { px, py, w, h } = place(s.A);
      const hit = people.map((p) => [Math.hypot(px(p.x) - X, py(p.y) - Y), p]).sort((a, b) => a[0] - b[0])[0];
      if (hit && hit[0] < (s.step === 5 ? 40 : 12) && hit[1].r) {
        picked = hit[1];
        s.again();
        return s.boom(px(picked.x), py(picked.y), C.white, 10, 0.4);
      }
      const x = (X - px(0)) / w;
      const y = (py(0) - Y) / h;
      if (s.step !== 6 || x < 0 || x > 1 || y < 0 || y > 1) return;
      picked = null;
      for (let i = 0; i < 7; i++) people.push({ x: clamp(x + bell() * 0.03), y: clamp(y + bell() * 0.03), k: 1, i });
      s.boom(X, Y, C.white, 16, 0.6);
      queue = 14;
    },
    over: (s, X, Y) => s.step > 4 && X > s.A.x && X < s.A.x + s.A.w && Y > s.A.y && Y < s.A.y + s.A.h,
  });
})();
