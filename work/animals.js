// Novel Image Recognition: a model that can say "I have not seen this before"
(() => {
  const rnd = dice(23);
  const bell = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283 * rnd());
  const KINDS = [["Birds", 0.22, 0.28, C.cyan], ["Dogs", 0.76, 0.3, C.pink], ["Reptiles", 0.36, 0.76, C.green]];
  const known = KINDS.flatMap(([, x, y], k) => Array.from({ length: 26 }, () => ({ x: x + bell() * 0.045, y: y + bell() * 0.065, k })));
  let me = { x: 0.72, y: 0.7 };
  let turn = 0;
  let reach = 50;
  const group = Array.from({ length: 14 }, () => ({ x: 0.71 + bell() * 0.03, y: 0.74 + bell() * 0.045 }));
  const px = (W, x) => x * W;
  const map = (s, W) => {
    known.forEach((p) => dot(s, px(W, p.x), p.y * H, 4.5, KINDS[p.k][3] + "aa"));
    KINDS.forEach(([n, x, y, color]) => s.text(n, px(W, x), y * H - 58, { size: 16, color }));
  };
  const closest = (W) => known.map((p) => [Math.hypot((p.x - me.x) * W, (p.y - me.y) * H), p]).sort((a, b) => a[0] - b[0])[0];
  // A simple gecko, made of a few curves
  const animal = (s, x, y, q, color) => {
    const { c } = s;
    c.save();
    c.translate(x, y);
    c.scale(q, q);
    c.strokeStyle = c.fillStyle = color;
    c.lineCap = c.lineJoin = "round";
    c.lineWidth = 9;
    c.beginPath();
    for (const [a, b, d, e, f, g] of [[-12, -14, -30, -22, -38, -36], [10, -14, 24, -26, 38, -30], [-12, 12, -28, 20, -40, 14], [12, 12, 24, 26, 40, 26]]) c.moveTo(a, b), c.quadraticCurveTo(d, e, f, g);
    c.stroke();
    c.lineWidth = 13;
    c.beginPath();
    c.moveTo(0, 28);
    c.bezierCurveTo(0, 62, 44, 48, 34, 72);
    c.stroke();
    c.beginPath();
    c.ellipse(0, 0, 17, 32, 0, 0, 7);
    c.ellipse(0, -40, 15, 17, 0, 0, 7);
    c.fill();
    c.fillStyle = "#05070f";
    c.beginPath();
    c.arc(-7, -46, 3, 0, 7);
    c.arc(7, -46, 3, 0, 7);
    c.fill();
    c.restore();
  };

  show([
    {
      title: "It has to pick a name",
      text: "This model knows only three animals. Show it one it has never seen.",
      act: "Show it a gecko",
      after: "It says iguana. It cannot say “I don't know”.",
      paper: "Our task had 87 species of birds, dogs and reptiles, plus new ones that were missing from training.",
      run: (s) => bang(s, board.W * 0.25, 150, C.amber, 24),
      draw(s, W) {
        const w = W > 400 ? 230 : 128;
        card(s, 0, 40, w, 230, { stroke: s.done ? C.amber : C.line, width: 2 });
        if (s.done) animal(s, w / 2, 148, (W > 400 ? 1.35 : 0.9) * pop(s.since * 2), C.amber);
        else s.text("?", w / 2, 155, { size: 80, color: "#5a679c" });
        const x = w + (W > 400 ? 60 : 22);
        [["Parrot", 0.12, C.soft], ["Beagle", 0.07, C.soft], ["Iguana", 0.81, C.red]].forEach(([n, v, color], i) => {
          const y = 52 + i * 74;
          const k = s.done ? ease(s.since * 1.6 - 0.6 - i * 0.15) : 0;
          s.text(n, x, y, { align: "left", size: 18 });
          card(s, x, y + 16, W - x, 24, { fill: "#1a2140", stroke: null, r: 4 });
          card(s, x, y + 16, (W - x) * v * k, 24, { fill: color, stroke: null, r: 4 });
        });
      },
    },
    {
      title: "Turn pictures into places",
      text: "Similar pictures land close together. Drag the white dot and see what it is.",
      paper: "Two large vision models, SigLIP 2 and BioCLIP, place each picture. They stay fixed, and only two small layers are trained.",
      enter() {
        me = { x: 0.62, y: 0.62 };
        reach = 50;
      },
      tools: [{ label: "Try another picture", run() {
        const spots = [[0.24, 0.32], [0.74, 0.36], [0.5, 0.45], [0.38, 0.72], [0.85, 0.8]];
        const [x, y] = spots[turn++ % spots.length];
        me = { x, y };
      } }, { label: "How close is close?", value: 40, range: (v) => (reach = 15 + v * 0.9) }],
      draw(s, W) {
        map(s, W);
        const [d, p] = closest(W);
        const fresh = d > reach;
        const x = px(W, me.x);
        const y = me.y * H;
        dot(s, x, y, reach, "#eceffc0d", fresh ? C.amber : KINDS[p.k][3]);
        line(s, x, y, px(W, p.x), p.y * H, fresh ? "#ffbf4788" : KINDS[p.k][3], 2, [5, 4]);
        s.glow(C.white);
        dot(s, x, y, 10, C.white);
        s.flat();
        s.text(fresh ? "New to me" : KINDS[p.k][0].slice(0, -1), clamp(x, 50, W - 50), clamp(y + 30, 20, 308), { size: 20, color: fresh ? C.amber : KINDS[p.k][3] });
      },
      tap(s, X, Y) { me = { x: clamp(X / board.W), y: clamp(Y / H) }; },
      drag(s, X, Y) { me = { x: clamp(X / board.W), y: clamp(Y / H) }; },
      over: (s, X, Y) => X > 0 && X < board.W && Y > 0 && Y < H,
    },
    {
      title: "Strangers stick together",
      text: "One odd picture could be a mistake.",
      act: "Add a whole batch",
      after: "Now many pictures sit together, far from every known animal. That is a new species.",
      paper: "The method also compares the new pictures with each other, so it works best on a large batch.",
      run: (s) => bang(s, board.W * 0.71, 236, C.amber, 30),
      draw(s, W) {
        map(s, W);
        group.forEach((p, i) => {
          const k = i === 0 ? 1 : s.done ? ease(s.since * 2 - i * 0.1) : 0;
          if (k > 0) dot(s, px(W, p.x), lerp(-10, p.y * H, k), 6, C.white);
        });
        const r = s.done ? ease(s.since - 1.6) : 0;
        if (r > 0) dot(s, px(W, 0.71), 0.74 * H, 46 * r, C.amber + "1c", C.amber), s.text("New species", px(W, 0.71), 0.74 * H - 62, { size: 18, color: C.amber });
      },
    },
    {
      title: "It learned to say “new”",
      text: "Average accuracy on known and new animals. Pink is the final method.",
      paper: "We hid some species during training, then checked whether the model noticed them.",
      draw(s, W) {
        const x1 = W - 84;
        [["Bird, dog, reptile or new?", 94.7, 99.7], ["Which exact species, or new?", 85.9, 96.4]].forEach(([q, a, b], i) => {
          const y = 14 + i * 152;
          s.text(q, 0, y + 6, { align: "left", size: 18 });
          [[a, C.soft, "Simple cutoff"], [b, C.pink, "Final method"]].forEach(([v, color, n], j) => {
            const k = ease(s.since * 1.5 - i * 0.3 - j * 0.2);
            card(s, 0, y + 28 + j * 48, x1, 38, { fill: "#1a2140", stroke: null, r: 4 });
            card(s, 0, y + 28 + j * 48, Math.max(4, (x1 * v * k) / 100), 38, { fill: color, stroke: null, r: 4 });
            s.text(n, 14, y + 47 + j * 48, { align: "left", size: 15, color: "#07101c" });
            s.text(v + "%", x1 + 12, y + 47 + j * 48, { align: "left", size: 19, color });
          });
        });
      },
    },
  ]);
})();
