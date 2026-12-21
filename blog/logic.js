// Networks and logic: a small table of blocks, facts, and a real planner that searches for the shortest plan.
(() => {
  const HUE = { red: C.red, blue: "#5b9dff", green: C.green, amber: C.amber };
  const START = [["blue", "red"], ["green"], ["amber"], []];
  const LOOSE = "Loose: two separate parts. Easy to follow, but they cannot learn together.";
  const TIGHT = "Tight: the rules live inside the network. It all learns at once, but is harder to read.";
  const copy = (p) => p.map((q) => [...q]);
  const name = (b) => (b === "table" ? "the table" : b);
  const drawn = {}; // where each block is on screen
  let piles, facts, plan, held, note, scan, fallen, hot;
  let join = 0;
  let mix = 0;
  let wait = 0;

  const factsOf = (p) => p.flatMap((q) => q.map((b, i) => [b, i ? q[i - 1] : "table"]));
  // Search every move, shortest plan first
  function solve(from, block, target) {
    const key = (p) => p.map((q) => q.join()).join("|");
    const seen = new Set([key(from)]);
    const line = [[from, []]];
    while (line.length) {
      const [p, path] = line.shift();
      if (p.some((q) => q.some((b, i) => b === block && (i ? q[i - 1] : "table") === target))) return path;
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          if (i === j || !p[i].length || (!p[j].length && p[i].length === 1)) continue;
          const n = copy(p);
          const b = n[i].pop();
          const under = n[j].at(-1) || "table";
          n[j].push(b);
          if (seen.has(key(n))) continue;
          seen.add(key(n));
          line.push([n, [...path, { b, under, i, j }]]);
        }
    }
    return [];
  }
  const set = (p = START, known = true) => {
    piles = copy(p);
    facts = known ? factsOf(piles) : [];
    plan = [];
    held = note = fallen = null;
    scan = hot = -1;
  };
  const aim = (s, block, target) => {
    plan = solve(piles, block, target).map((m) => ({ ...m, done: false }));
    note = plan.length ? `Goal: ${block} on ${name(target)}` : `${block} is already on ${name(target)}`;
    wait = 0.7;
    s.again();
  };
  const geo = (A) => {
    const tall = A.w < 620;
    const w = tall ? A.w : A.w * 0.6;
    const h = tall ? A.h * 0.52 : A.h;
    const b = Math.min(w / 4.4, h / 4.7);
    const floor = A.y + h - 12;
    const side = tall ? { x: A.x + 6, y: A.y + h + 18, h: A.h - h - 18 } : { x: A.x + w + 30, y: A.y + 14, h: A.h - 14 };
    return { b, floor, w, side, x: (i) => A.x + (w / 4) * (i + 0.5), y: (n) => floor - b * (n + 0.5) };
  };
  const spot = (A, block) => {
    const g = geo(A);
    const i = piles.findIndex((q) => q.includes(block));
    return [g.x(i), g.y(piles[i].indexOf(block))];
  };

  stage({
    steps: [
      {
        paper: "Networks cope with messy input but cannot explain themselves. Logic explains every step but breaks when things get messy. The survey looks at systems that join the two.",
        title: "Two kinds of thinking",
        text: "Neural networks are good at seeing. Logic is good at reasoning.",
        act: "Let the network look",
        after: "The picture became facts. Logic can work with those.",
        enter: () => set(START, false),
        run: () => (scan = 0),
      },
      {
        paper: "Logic is easy to read and its answers can be checked. The weak spot is that people usually write the rules by hand.",
        title: "Ask a question",
        text: "The rule: a block can move only if nothing is on top of it.",
        act: "Can blue move?",
        after: "No. Red is on blue. It can point to the exact fact that decided it.",
        enter: () => set(),
        run(s) {
          hot = 1;
          s.boom(...spot(s.A, "red"), C.red, 24);
        },
      },
      {
        paper: "Classic planners such as STRIPS work this way. You describe the start, the goal and the allowed moves, and it finds the steps in between.",
        title: "Make a plan",
        text: "Goal: put blue on green. Red is in the way.",
        act: "Find a plan",
        after: "It searched the possible moves and kept the shortest plan.",
        enter: () => set(),
        run: (s) => aim(s, "blue", "green"),
      },
      {
        paper: "Logic trusts the facts it is given. That is why the survey calls rule-based systems brittle in noisy places.",
        title: "One wrong fact",
        text: "What if the network does not see the red block?",
        act: "Hide red and try",
        after: "Boom. The logic was right, but the fact was wrong.",
        enter: () => set(),
        run() {
          facts = facts.filter((f) => f[0] !== "red");
          fallen = 0;
          note = "Plan: move blue onto green";
        },
      },
      {
        paper: "The survey sorts systems into four families, from logic that uses a network to see, to agents that learn by trial and reward.",
        title: "Two ways to join them",
        text: LOOSE,
        enter() {
          set();
          join = 0;
        },
        tools: [LOOSE, TIGHT].map((text, i) => ({
          label: text.split(":")[0],
          on: () => join === i,
          run(s) {
            join = i;
            s.say(text);
            s.boom(s.A.W / 2, s.A.y + s.A.h / 2, i ? C.violet : C.cyan, 24);
          },
        })),
      },
      {
        paper: "Robots are one use. Logic plans the steps, and a network controls the movement.",
        title: "Your turn",
        text: "Tap a block, then tap where it should go. Watch the plan appear.",
        enter: () => set(),
        tools: [
          {
            label: "Mix them up",
            run() {
              const p = [[], [], [], []];
              for (const b of Object.keys(HUE).sort(() => Math.random() - 0.5)) p[(Math.random() * 4) | 0].push(b);
              set(p);
            },
          },
        ],
      },
      {
        paper: "Each group also tests in its own way, so results are hard to compare. Larger problems need far more memory and computing.",
        title: "Where this stands",
        text: "Most systems we surveyed were tested on small tasks like this one. A shared set of harder tests would help the field most.",
        enter: () => set([["green", "blue", "red"], ["amber"], [], []]),
      },
    ],
    draw(s, dt, t) {
      const { c, A } = s;
      if (s.step === 4) return drawJoin(s, dt, t);
      const g = geo(A);
      c.strokeStyle = C.line;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(A.x, g.floor + 2);
      c.lineTo(A.x + g.w, g.floor + 2);
      c.stroke();
      // The plan, one move at a time
      for (const m of plan)
        if (m.land > 0 && (m.land -= dt) <= 0) s.boom(g.x(m.j), g.y(m.high) + g.b / 2, HUE[m.b], 14, 0.5);
      const move = plan.find((m) => !m.done);
      if (move && (wait -= dt) <= 0) {
        piles[move.j].push(piles[move.i].pop());
        Object.assign(move, { done: true, land: 0.45, high: piles[move.j].length - 1 });
        facts = factsOf(piles);
        wait = calm ? 0.05 : 0.9;
      }
      const before = fallen;
      if (fallen !== null) fallen += calm ? 9 : dt;
      piles.forEach((q, i) =>
        q.forEach((b, n) => {
          let X = g.x(i);
          let Y = g.y(n);
          let turn = 0;
          if (fallen !== null && b === "blue") {
            const k = ease(fallen / 0.8);
            X = lerp(X, g.x(1), k);
            Y = lerp(Y, g.y(1), k) - Math.sin(k * 3.14) * g.b * 0.7;
          }
          const lost = fallen !== null && b === "red";
          if (lost) {
            const f = clamp((fallen - 0.15) / 0.6);
            Y = lerp(Y, g.y(0), f * f);
            turn = -f * 1.57;
          }
          const o = (drawn[b] ??= { x: X, y: Y, lift: 0 });
          const far = fallen === null ? Math.abs(o.x - X) / g.b : 0;
          o.x = fallen === null ? near(o.x, X, dt, 7) : X;
          o.y = fallen === null ? near(o.y, Y, dt, far > 0.4 ? 3 : 9) : Y;
          o.lift = near(o.lift, held === b ? 1 : 0, dt, 12);
          const z = g.b * 0.92;
          c.save();
          c.globalAlpha = lost ? 0.65 : 1;
          c.translate(o.x, o.y - o.lift * g.b * 0.18 - Math.min(1, far) * g.b * 0.5);
          c.rotate(turn);
          s.glow(HUE[b], held === b || (hot >= 0 && b === "red") ? 30 : 12);
          c.fillStyle = HUE[b] + "38";
          c.strokeStyle = HUE[b];
          c.lineWidth = 3;
          c.beginPath();
          c.roundRect(-z / 2, -z / 2, z, z, 7);
          c.fill();
          c.stroke();
          s.flat();
          s.text(lost ? "?" : b, 0, 0, { size: lost ? g.b * 0.4 : clamp(g.b * 0.24, 12, 19) });
          c.restore();
        })
      );
      if (fallen > 0.75 && before <= 0.75) s.boom(g.x(0), g.floor - 20, C.red, 60, 1.3);
      // The network looks over the table
      if (scan >= 0) {
        scan += calm ? 9 : dt * 0.75;
        if (scan < 1) {
          const X = A.x + g.w * scan;
          c.fillStyle = "#5fe7ff22";
          c.fillRect(X - 40, A.y, 40, g.floor - A.y);
          c.fillStyle = C.cyan;
          c.fillRect(X, A.y, 2, g.floor - A.y);
        }
        const found = factsOf(piles).filter(([b]) => piles.findIndex((q) => q.includes(b)) < scan * 4 - 0.5);
        if (found.length > facts.length) s.boom(...spot(A, found.at(-1)[0]), HUE[found.at(-1)[0]], 14, 0.5);
        facts = found;
      }
      // Facts, then the plan
      const z = g.side;
      const line = Math.min(27, z.h / (facts.length + plan.length + (note ? 2.6 : 1.4)));
      const size = clamp(line * 0.62, 11, 16);
      let y = z.y;
      const row = (str, color, weight = 400) => {
        s.text(str, z.x, y, { align: "left", size, color, weight });
        y += line;
      };
      if (facts.length) row("What it knows", C.cyan, 700);
      facts.forEach(([a, b], i) => {
        if (i === hot) {
          c.fillStyle = "#ff6b5e33";
          c.fillRect(z.x - 8, y - line / 2, 170, line);
        }
        row(`${a} is on ${name(b)}`, i === hot ? C.white : C.soft, i === hot ? 700 : 400);
      });
      if (!note) return;
      y += line * 0.4;
      row(note, C.amber, 700);
      plan.forEach((m, i) => row(`${i + 1}. Move ${m.b} onto ${name(m.under)}`, m.done ? C.green : C.soft));
    },
    tap(s, X, Y) {
      if (!this.over(s, X, Y) || plan.some((m) => !m.done)) return;
      const g = geo(s.A);
      const i = clamp(Math.floor(((X - s.A.x) / g.w) * 4), 0, 3);
      const block = piles[i][Math.max(0, Math.floor((g.floor - Y) / g.b))];
      if (!held) {
        if (!block) return;
        held = block;
        plan = [];
        note = `Where should ${held} go?`;
        return s.boom(X, Y, HUE[held], 10, 0.4);
      }
      const target = block || piles[i].at(-1) || "table";
      const b = held;
      held = note = null;
      if (target !== b) aim(s, b, target);
    },
    over(s, X, Y) {
      const g = geo(s.A);
      return s.step === 5 && X > s.A.x && X < s.A.x + g.w && Y > s.A.y && Y < g.floor + 14;
    },
  });

  function drawJoin(s, dt, t) {
    const { c, A } = s;
    mix = near(mix, join, dt, 5);
    const y = A.y + A.h / 2 - 12;
    const r = Math.min(A.w * 0.18, A.h * 0.36);
    const gap = lerp(A.w * 0.3, r * 0.42, mix);
    const a = A.x + A.w / 2 - gap;
    const b = A.x + A.w / 2 + gap;
    if (mix < 0.9) {
      c.globalAlpha = 1 - mix;
      c.strokeStyle = C.line;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(a + r, y);
      c.lineTo(b - r, y);
      c.stroke();
      Object.values(HUE).forEach((hue, i) => {
        c.fillStyle = hue;
        c.fillRect(lerp(a + r, b - r - 10, calm ? i / 4 : (t * 0.45 + i / 4) % 1), y - 5, 10, 10);
      });
      s.text("facts", (a + b) / 2, y - 22, { color: C.soft, size: 14 });
      c.globalAlpha = 1;
    }
    for (const [x, color] of [[a, C.pink], [b, C.cyan]]) {
      s.glow(color, 24);
      c.strokeStyle = color;
      c.fillStyle = color + "14";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
      c.stroke();
      s.flat();
    }
    const cells = [3, 4, 2].map((n, i) => Array.from({ length: n }, (_, j) => [a + (i - 1) * r * 0.5, y + (j - (n - 1) / 2) * r * 0.36]));
    c.lineWidth = 1;
    cells.slice(1).forEach((l, i) =>
      l.forEach((q, n) =>
        cells[i].forEach((p, m) => {
          c.strokeStyle = `rgba(255,95,180,${0.25 + 0.5 * Math.abs(Math.sin((calm ? 0 : t) * 1.5 + n * 2 + m + i))})`;
          c.beginPath();
          c.moveTo(...p);
          c.lineTo(...q);
          c.stroke();
        })
      )
    );
    c.fillStyle = C.pink;
    cells.flat().forEach((p) => {
      c.beginPath();
      c.arc(...p, 4.5, 0, 7);
      c.fill();
    });
    ["if A and B", "then C"].forEach((q, i) => s.text(q, b + r * 0.24 * mix, y + (i - 0.5) * 24, { size: clamp(r * 0.2, 12, 19), color: C.cyan }));
    s.text("Network", a - mix * r * 0.3, y + r + 24, { color: C.pink });
    s.text("Logic", b + mix * r * 0.3, y + r + 24, { color: C.cyan });
  }
})();
