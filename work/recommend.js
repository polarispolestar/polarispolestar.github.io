// Good recommendations without collecting everyone's data
(() => {
  const FILMS = ["#5fe7ff", "#ff5fb4", "#ffbf47", "#5dffa8", "#a88bff"];
  const spots = (W) => [0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [W / 2 + Math.cos(a) * (W > 400 ? 250 : 138), 165 + Math.sin(a) * 122];
  });
  const phone = (s, x, y, i) => {
    card(s, x - 21, y - 33, 42, 66, { r: 7, stroke: "#5a679c", width: 2 });
    for (let j = 0; j < 3; j++) card(s, x - 13, y - 23 + j * 16, 26, 11, { fill: FILMS[(i + j) % 5], stroke: null, r: 2 });
  };
  const server = (s, W, color) => {
    card(s, W / 2 - 36, 128, 72, 74, { stroke: color, width: 2 });
    for (let j = 0; j < 3; j++) line(s, W / 2 - 22, 146 + j * 19, W / 2 + 10, 146 + j * 19, color, 3), dot(s, W / 2 + 21, 146 + j * 19, 3, color);
  };
  let round = 0;
  let kind = 0;
  let mix = 45;
  // Films on a shelf: the day they were watched and the rating out of 5
  const watched = [[1, 4.5], [2, 3], [4, 4.5], [6, 2], [11, 4], [13, 4.5], [15, 2.5], [23, 3], [25, 2], [27, 3]];
  const GROUPS = [
    { label: "Same week", sets: [[0, 1, 2, 3], [4, 5, 6], [7, 8, 9]] },
    { label: "Similar rating", sets: [[0, 2, 4, 5], [1, 7, 9, 6], [3, 8]] },
    { label: "In a row", sets: [[0, 1, 2], [3, 4, 5], [6, 7, 8]] },
  ];
  // How often the best possible attacker is right, from the normal curve
  const phi = (z) => {
    const t = 1 / (1 + 0.2316419 * z);
    return 1 - 0.39894 * Math.exp((-z * z) / 2) * t * (0.31938 + t * (-0.35656 + t * (1.78148 + t * (-1.82126 + t * 1.33027))));
  };

  show([
    {
      title: "The usual way: copy everything",
      text: "To suggest a film, most systems first collect what everyone watched.",
      act: "Send the data",
      after: "It works. But one leak now exposes everybody.",
      paper: "We wanted good suggestions without this central copy.",
      run: (s) => bang(s, board.W / 2, 165, C.red, 30),
      draw(s, W) {
        server(s, W, s.done ? C.red : "#5a679c");
        spots(W).forEach(([x, y], i) => {
          line(s, x, y, W / 2, 165, "#3a457466", 2, [4, 6]);
          phone(s, x, y, i);
          if (s.done) for (let j = 0; j < 3; j++) {
            const k = ease(s.since * 0.9 - j * 0.18 - i * 0.06);
            if (k > 0 && k < 1) card(s, lerp(x, W / 2, k) - 11, lerp(y - 16 + j * 16, 150 + j * 14, k) - 5, 22, 10, { fill: FILMS[(i + j) % 5], stroke: null, r: 2 });
          }
        });
        server(s, W, s.done ? C.red : "#5a679c");
      },
    },
    {
      title: "Our way: the data stays home",
      text: "Each device learns from its own films. It sends only what it learned.",
      paper: "This is called federated learning. We used five groups of people and 50 rounds.",
      enter: () => (round = 0),
      tools: [{ label: "Train one round", run(s) { round++; s.say(round < 3 ? "The devices send small updates. The films never leave." : "Every round, the shared model gets a little better."); } }],
      draw(s, W) {
        const k = round ? s.since * 0.8 : 0;
        spots(W).forEach(([x, y], i) => {
          line(s, x, y, W / 2, 165, "#3a457466", 2, [4, 6]);
          phone(s, x, y, i);
          if (!round) return;
          const up = ease(k * 1.6 - i * 0.08);
          const down = ease(k * 1.6 - 1.4);
          s.glow(C.cyan);
          if (up > 0 && up < 1) dot(s, lerp(x, W / 2, up), lerp(y, 165, up), 6, C.cyan);
          s.glow(C.green);
          if (down > 0 && down < 1) dot(s, lerp(W / 2, x, down), lerp(165, y, down), 6, C.green);
          s.flat();
        });
        server(s, W, round ? C.green : "#5a679c");
        if (round) s.text(`Round ${round}`, W / 2, 222, { color: C.green, size: 16 });
      },
    },
    {
      title: "Link many films at once",
      text: "A normal graph joins two things. A hypergraph puts a loop around a whole group.",
      paper: "The three kinds of loop: films watched within seven days, ratings within half a point, and films watched in a row.",
      enter: () => (kind = 0),
      tools: GROUPS.map((g, i) => ({ label: g.label, on: () => kind === i, run: () => (kind = i) })),
      draw(s, W) {
        const { c } = s;
        const px = (d) => 34 + (d / 28) * (W - 68);
        const py = (r) => 268 - (r - 1.5) * 72;
        line(s, 10, 294, W - 10, 294);
        s.text("Day of the month", W - 10, 312, { align: "right", size: 14, color: C.soft, weight: 400 });
        s.text("Higher rating", 10, 10, { align: "left", size: 14, color: C.soft, weight: 400 });
        GROUPS[kind].sets.forEach((set, g) => {
          const k = ease(s.since * 1.6 - g * 0.3);
          if (k <= 0) return;
          const pts = set.map((i) => [px(watched[i][0]), py(watched[i][1])]).sort((a, b) => a[0] - b[0]);
          c.globalAlpha = k;
          c.lineCap = c.lineJoin = "round";
          for (const [w, color] of [[44, FILMS[g]], [40, "#0b1124"]]) {
            c.strokeStyle = color;
            c.lineWidth = w;
            c.beginPath();
            pts.forEach((p) => c.lineTo(...p));
            c.stroke();
          }
          c.strokeStyle = FILMS[g] + "2e";
          c.stroke();
          c.lineCap = "butt";
          c.globalAlpha = 1;
        });
        watched.forEach(([d, r]) => {
          card(s, px(d) - 9, py(r) - 12, 18, 24, { fill: C.white, stroke: null, r: 3 });
          card(s, px(d) - 5, py(r) - 8, 10, 8, { fill: "#3a4574", stroke: null, r: 1 });
        });
      },
    },
    {
      title: "Hide one person in the noise",
      text: "An attacker asks: was this person in the data? Move the slider to add noise.",
      paper: "This is differential privacy. The curves here are a small example, but the rule is the real one.",
      enter: () => (mix = 12),
      tools: [{ label: "Noise", value: 12, range: (v) => (mix = v) }],
      draw(s, W) {
        const { c } = s;
        const sd = 0.03 + (mix / 100) * 0.3;
        const curve = (m, color) => {
          c.beginPath();
          c.moveTo(0, 226);
          for (let i = 0; i <= 120; i++) {
            const x = i / 120;
            c.lineTo(x * W, 226 - 190 * Math.exp(-((x - m) ** 2) / (2 * sd * sd)) * Math.min(1, 0.55 + 0.03 / sd));
          }
          c.lineTo(W, 226);
          c.fillStyle = color + "33";
          c.fill();
          c.strokeStyle = color;
          c.lineWidth = 2.5;
          c.stroke();
        };
        curve(0.42, C.cyan);
        curve(0.58, C.pink);
        s.text("Without them", W * 0.2, 14, { color: C.cyan, size: 15 });
        s.text("With them", W * 0.8, 14, { color: C.pink, size: 15 });
        const right = phi(0.08 / sd);
        s.text(`${Math.round(right * 100)}%`, W / 2, 262, { size: 32, color: right > 0.7 ? C.red : C.green });
        s.text(right > 0.7 ? "of the attacker's guesses are right" : "right, and a coin flip gets 50%", W / 2, 296, { size: 15, color: C.soft, weight: 400 });
      },
    },
    {
      title: "The attacker is left guessing",
      text: "How often four kinds of attack worked, on average. Lower is better.",
      paper: "It also ranked films better: 0.451, against 0.417 and 0.428 for the other two. We tested on 200 people and 1,500 films.",
      draw(s, W) {
        bars(s, W, [
          { label: "Matrix factorization", v: 0.664, color: C.soft },
          { label: "PrivFedRec", v: 0.589, color: C.soft },
          { label: "FedHyperGNN (ours)", v: 0.499, color: C.pink },
        ], { max: 0.75, mark: 0.5, markText: "0.5 is pure guessing", bottom: 270 });
      },
    },
  ]);
})();
