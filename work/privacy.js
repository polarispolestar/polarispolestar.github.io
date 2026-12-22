// What does privacy cost? The locked sums use real RSA with tiny keys, and the noise is real Laplace noise.
(() => {
  const MOD = 3233; // 61 x 53
  const power = (b, e) => {
    let r = 1;
    for (; e; e >>= 1, b = (b * b) % MOD) if (e & 1) r = (r * b) % MOD;
    return r;
  };
  const enc = (m) => power(m, 17);
  const dec = (m) => power(m, 2753);
  const SUMS = [[6, 7], [9, 5], [12, 8]];
  let sum = 0;
  let noise = 20;
  let asked = [];
  let attack = 0;
  let now = [0.82, 0.93];
  const ATTACKS = [
    { label: "No attack", v: [0.82, 0.93], say: "Before any attack. Pick one to see what it does." },
    { label: "Hidden trigger", v: [0.8, 0.88], say: "A secret signal is planted in the data. It rarely worked." },
    { label: "Junk data", v: [0.74, 0.86], say: "The model is flooded with junk. This did the most damage." },
  ];
  const ask = () => {
    const u = Math.random() - 0.5;
    return 42 - (0.4 + noise / 9) * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
  };

  show([
    {
      title: "Useful data, private people",
      text: "A hospital wants to train a model. The records belong to real patients.",
      act: "Protect the records",
      after: "Protection helps people. But what does it do to the model?",
      paper: "We measured the cost of two kinds of protection, and then attacked both.",
      run: (s) => bang(s, board.W * 0.28, 150, C.amber, 30),
      draw(s, W) {
        const w = W > 400 ? 300 : 178;
        const rows = [["Asha", "61", "High"], ["Ben", "47", "Low"], ["Chitra", "39", "High"], ["Dev", "55", "Low"]];
        rows.forEach((r, i) => {
          const y = 30 + i * 62;
          const k = s.done ? ease(s.since * 2 - i * 0.25) : 0;
          card(s, 0, y, w, 50, { stroke: k ? C.amber : C.line });
          s.c.globalAlpha = 1 - k;
          r.forEach((v, j) => s.text(v, 14 + j * (w / 3), y + 25, { align: "left", size: W > 400 ? 17 : 14 }));
          s.c.globalAlpha = k;
          for (let j = 0; j < 12; j++) card(s, 14 + (j * (w - 60)) / 12, y + 17, 8, 16, { fill: C.amber + (j % 3 ? "55" : "aa"), stroke: null, r: 2 });
          if (k) lock(s, w - 22, y + 21, 10);
          s.c.globalAlpha = 1;
        });
        const x = W > 400 ? 600 : 285;
        line(s, w + 10, 152, x - 58, 152, C.line, 2, [5, 5]);
        const p = (s.since * 0.5) % 1;
        dot(s, lerp(w + 10, x - 58, p), 152, 5, s.done ? C.amber : C.cyan);
        [[-34, -44], [-34, 0], [-34, 44], [4, -22], [4, 22], [40, 0]].forEach(([a, b], i, all) => {
          all.slice(i + 1).forEach(([d, e]) => d > a && d - a < 60 && line(s, x + a, 152 + b, x + d, 152 + e, "#5a679c", 1.5));
          dot(s, x + a, 152 + b, 9, C.cyan);
        });
        s.text("The model", x, 234, { size: 15, color: C.soft, weight: 400 });
      },
    },
    {
      title: "Do the math without opening the box",
      text: "Lock two numbers, multiply them while locked, then unlock the answer.",
      act: "Multiply them locked",
      after: "Right answer. The computer that did the work never saw the numbers.",
      paper: "This is homomorphic encryption. The page uses real RSA with a tiny key. Our study used the SEAL library.",
      enter: () => {},
      tools: SUMS.map(([a, b], i) => ({ label: `${a} and ${b}`, on: () => sum === i, run: () => (sum = i) })),
      draw(s, W) {
        const [a, b] = SUMS[sum];
        const w = W > 400 ? 200 : 128;
        const X = [W * 0.24, W * 0.76];
        [a, b].forEach((n, i) => {
          card(s, X[i] - w / 2, 6, w, 88, { stroke: C.amber, width: 2 });
          s.text(`${n} is locked as`, X[i], 28, { size: 14, color: C.soft, weight: 400 });
          s.text(enc(n), X[i] - 12, 64, { size: 30, color: C.amber });
          lock(s, X[i] + 48, 60, 12);
          line(s, X[i], 94, W / 2 + (i ? 60 : -60), 124);
        });
        const k = s.done ? s.since : 0;
        const locked = (enc(a) * enc(b)) % MOD;
        card(s, W / 2 - 150, 124, 300, 82, { stroke: k > 0.3 ? C.amber : C.line, width: 2 });
        s.text("Multiplied while locked", W / 2, 146, { size: 14, color: C.soft, weight: 400 });
        s.text(k > 0.3 ? locked : "?", W / 2, 180, { size: 30, color: k > 0.3 ? C.amber : "#5a679c" });
        line(s, W / 2, 206, W / 2, 236);
        const open = ease(k * 1.4 - 1.4);
        card(s, W / 2 - 150, 236, 300, 78, { stroke: open ? C.green : C.line, width: 2 });
        lock(s, W / 2 - 90, 270, 16, open ? C.green : "#5a679c", open);
        s.text(open > 0.5 ? `${a} x ${b} = ${dec(locked)}` : "Unlock", W / 2 + 26, 275, { size: 26, color: open > 0.5 ? C.green : "#5a679c" });
      },
    },
    {
      title: "Or blur each answer a little",
      text: "How many patients are ill? The true count is 42. Ask, and you get a slightly wrong number.",
      paper: "This is differential privacy. No single answer gives a person away, but the average is still useful.",
      enter() {
        asked = [];
        noise = 20;
      },
      tools: [
        { label: "Ask 20 times", run(s) {
          for (let i = 0; i < 20; i++) asked.push({ v: ask(), t: i * 0.03 });
          asked = asked.slice(-160);
          s.say(`Asked ${asked.length} times. The average is ${(asked.reduce((t, a) => t + a.v, 0) / asked.length).toFixed(1)}, and the truth is 42.`);
        } },
        { label: "Noise", value: 20, range(v) { noise = v; asked = []; } },
      ],
      draw(s, W) {
        const px = (v) => W / 2 + (v - 42) * (W / 44);
        line(s, 0, 282, W, 282);
        for (const v of [22, 32, 42, 52, 62]) s.text(v, clamp(px(v), 10, W - 10), 302, { size: 14, color: v === 42 ? C.white : C.soft });
        line(s, px(42), 8, px(42), 282, "#eceffc88", 2, [6, 5]);
        const piles = {};
        asked.forEach((a, i) => {
          const bin = Math.round(a.v);
          const n = (piles[bin] = (piles[bin] ?? 0) + 1);
          const fresh = i >= asked.length - 20;
          const k = fresh ? ease((s.since - a.t) * 3) : 1;
          const r = Math.min(6, W / 100);
          const y = Math.max(12, 274 - (n - 1) * r * 1.5);
          if (px(bin) > 0 && px(bin) < W) dot(s, px(bin), lerp(0, y, k), r, Math.abs(bin - 42) < 2 ? C.green : C.cyan);
        });
      },
    },
    {
      title: "Now attack them",
      text: ATTACKS[0].say,
      paper: "The two methods were tested on different amounts of data, so read this as a guide and not a direct contest.",
      enter() {
        attack = 0;
        now = [0, 0];
      },
      tools: ATTACKS.map((a, i) => ({ label: a.label, on: () => attack === i, run(s) {
        attack = i;
        s.say(a.say);
        if (i) bang(s, board.W / 2, 160, C.red, 26);
      } })),
      draw(s, W, dt) {
        ["Homomorphic encryption", "Differential privacy"].forEach((name, i) => {
          now[i] = near(now[i], ATTACKS[attack].v[i], dt, 5);
          const y = 30 + i * 135;
          const x1 = W - 74;
          const color = i ? C.pink : C.amber;
          s.text(name, 0, y + 6, { align: "left", size: 18 });
          card(s, 0, y + 28, x1, 44, { fill: "#1a2140", stroke: null, r: 5 });
          card(s, 0, y + 28, x1 * now[i], 44, { fill: color, stroke: null, r: 5 });
          line(s, x1 * ATTACKS[0].v[i], y + 22, x1 * ATTACKS[0].v[i], y + 78, C.white, 2, [5, 4]);
          s.text(now[i].toFixed(2), x1 + 14, y + 50, { align: "left", size: 24, color });
        });
        s.text("Accuracy. The dashed line marks the score before any attack.", W / 2, 304, { size: W > 400 ? 15 : 12.5, color: C.soft, weight: 400 });
      },
    },
  ]);
})();
