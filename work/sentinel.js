// API Sentinel: catching the update that breaks an app
(() => {
  const OLD = ['"id": 7', '"name": "Maya"', '"email": "maya@..."', '"plan": "free"'];
  const NEW = ['"id": 7', '"name": "Maya"', null, '"plan": "basic"'];
  const code = (s, x, y, w, title, rows, marks = [], color = C.line) => {
    card(s, x, y, w, 40 + rows.length * 32, { stroke: color, width: 2 });
    s.text(title, x + 14, y + 20, { align: "left", size: 15, color: C.soft });
    rows.forEach((r, i) => {
      const Y = y + 52 + i * 32;
      if (marks[i]) card(s, x + 7, Y - 14, w - 14, 28, { fill: marks[i] + "2b", stroke: marks[i], r: 4 });
      s.text(r ?? "missing", x + 16, Y, { align: "left", size: w < 190 ? 13 : 17, weight: 400, color: r ? C.white : C.red });
    });
  };
  let test = 0;
  let full = 0;
  const TESTS = [["Is the email there?", 1, 0, "Passes on the old one, fails on the new one. This break is real."], ["Is the name there?", 1, 1, "Passes on both. Nothing broke here."], ["Is the phone there?", 0, 0, "Fails on both. The test itself is wrong, so it proves nothing."]];

  show([
    {
      title: "One small update",
      text: "An app shows a customer's email. It gets that email from another service.",
      act: "Update the service",
      after: "The service stopped sending the email. Nobody told the app.",
      paper: "Apps talk through APIs. When one side changes, the other can break without any warning.",
      run: (s) => bang(s, board.W * 0.75, 130, C.red, 34),
      draw(s, W) {
        const w = W > 400 ? 270 : 158;
        const k = s.done ? ease(s.since * 1.6) : 0;
        code(s, 0, 50, w, "The service", s.done ? NEW : OLD, [], s.done ? C.amber : C.line);
        const x = W - (W > 400 ? 250 : 142);
        const pw = W - x;
        line(s, w + 6, 130, x - 6, 130, C.line, 2, [5, 5]);
        const p = (s.since * 0.7) % 1;
        dot(s, lerp(w + 6, x - 6, p), 130, 5, s.done ? C.amber : C.cyan);
        card(s, x, 8, pw, 296, { r: 18, stroke: k > 0.5 ? C.red : "#5a679c", width: 3 });
        s.text("The app", x + pw / 2, 32, { size: 14, color: C.soft });
        dot(s, x + pw / 2, 84, 27, "#5fe7ff44", C.cyan);
        s.text("Maya", x + pw / 2, 134, { size: 20 });
        if (k < 0.5) s.text("maya@...", x + pw / 2, 166, { size: 16, color: C.cyan, weight: 400 });
        else tick(s, x + pw / 2, 196, 26, false), s.text("Something broke", x + pw / 2, 248, { size: 15, color: C.red });
      },
    },
    {
      title: "Compare the two versions",
      text: "Put the old and new answers next to each other.",
      act: "Find the changes",
      after: "Two changes. One removes a field, and one changes a value. Which of them breaks the app?",
      paper: "A list of changes is not enough. Many changes are harmless, so each one needs proof.",
      draw(s, W) {
        const w = Math.min(340, W / 2 - 8);
        const k = s.done && s.since > 0.6;
        const marks = [, , k && C.red, k && C.amber];
        code(s, W / 2 - w - 8, 50, w, "Old version", OLD, marks);
        code(s, W / 2 + 8, 50, w, "New version", NEW, marks);
        if (s.done && s.since < 1.2 && !calm) line(s, W / 2 - w - 8, 84 + s.since * 105, W / 2 + w + 8, 84 + s.since * 105, C.cyan, 3);
      },
    },
    {
      title: "Prove it with a test",
      text: "A language model writes a test. We run it on both versions. Pick one.",
      paper: "A break counts only when the same test passes on the old version and fails on the new one.",
      enter: () => (test = 0),
      tools: TESTS.map(([label, , , say], i) => ({ label, on: () => test === i, run(s) { test = i; s.say(say); } })),
      draw(s, W) {
        const [q, a, b] = TESTS[test];
        const k = ease(s.since * 1.3);
        const w = Math.min(230, W / 2 - 10);
        card(s, W / 2 - 110, 4, 220, 48, { stroke: C.violet, width: 2 });
        s.text(q, W / 2, 28, { size: 17 });
        [[a, "Old version"], [b, "New version"]].forEach(([good, name], i) => {
          const x = i ? W / 2 + 10 + w / 2 : W / 2 - 10 - w / 2;
          line(s, W / 2, 52, x, 112);
          if (k < 1) dot(s, lerp(W / 2, x, k), lerp(52, 112, k), 7, C.violet);
          card(s, x - w / 2, 112, w, 132, { stroke: k < 1 ? C.line : good ? C.green : C.red, width: 2 });
          s.text(name, x, 136, { size: 15, color: C.soft });
          if (k === 1) tick(s, x, 180, 24, good), s.text(good ? "Passes" : "Fails", x, 224, { size: 16, color: good ? C.green : C.red });
        });
        if (k === 1) s.text(a && !b ? "Real break" : a ? "No break" : "Bad test", W / 2, 284, { size: 26, color: a && !b ? C.red : a ? C.green : C.amber });
      },
    },
    {
      title: "My part: memory and feedback",
      text: "The model wrote a bad test. It fails on the old version too.",
      act: "Tell the model",
      after: "It looks at past tests that worked, fixes its own, and tries again.",
      paper: "I built the memory, which finds similar past changes, and the agent that lets the model repair a wrong test.",
      run: (s) => bang(s, board.W * 0.5, 60, C.violet, 22),
      draw(s, W) {
        const w = Math.min(210, W / 3 + 10);
        const t = s.done ? s.since : 0;
        const k = ease(t * 1.1);
        const ok = t > 2.2;
        card(s, W / 2 - w / 2, 8, w, 74, { stroke: C.violet, width: 2 });
        s.text("The model", W / 2, 34, { size: 18 });
        s.text(s.done ? (ok ? "Fixed the test" : "Thinking again") : "Wrote a test", W / 2, 60, { size: 14, color: C.soft, weight: 400 });
        const mx = Math.max(62, W * 0.17);
        for (let i = 0; i < 4; i++) card(s, mx - 52 + i * 5, 168 + i * 26, 100, 36, { stroke: s.done ? C.cyan : C.line, fill: "#10152a", r: 5 });
        s.text("Memory", mx, 148, { size: 16, color: C.cyan });
        const rx = W - mx;
        card(s, rx - 58, 168, 116, 114, { stroke: s.done && ok ? C.green : C.red, width: 2 });
        s.text("Old version", rx, 148, { size: 16, color: C.soft });
        tick(s, rx, 214, 24, ok);
        s.text(ok ? "Passes" : "Fails", rx, 262, { size: 15, color: ok ? C.green : C.red });
        line(s, W / 2 + w / 2, 60, rx, 136, C.line, 2, [5, 5]);
        line(s, W / 2 - w / 2, 60, mx, 136, C.line, 2, [5, 5]);
        if (s.done && !calm) {
          if (k < 1) dot(s, lerp(rx, W / 2 + w / 2, k), lerp(136, 60, k), 7, C.red), dot(s, lerp(mx, W / 2 - w / 2, k), lerp(136, 60, k), 7, C.cyan);
          const b = ease((t - 1.3) * 1.2);
          if (b > 0 && b < 1) dot(s, lerp(W / 2 + w / 2, rx, b), lerp(60, 136, b), 7, C.green);
        }
      },
    },
    {
      title: "Fourteen of sixteen breaks",
      text: "Each square is a real break. Turn my part on and off.",
      paper: "Without memory and feedback it found 12 and raised one false alarm. With them it found 14, with no false alarms.",
      enter: () => (full = 0),
      tools: ["Without my part", "With my part"].map((label, i) => ({ label, on: () => full === i, run: () => (full = i) })),
      draw(s, W) {
        const found = full ? 14 : 12;
        const q = Math.min(68, (W + 8) / 8);
        for (let i = 0; i < 16; i++) {
          const x = W / 2 + ((i % 8) - 4) * q + 4;
          const y = 14 + Math.floor(i / 8) * (q + 2);
          const on = i < found && s.since * 14 > i;
          card(s, x, y, q - 8, q - 8, { fill: on ? C.green + "2e" : "#10152a", stroke: on ? C.green : C.line, width: 2, r: 5 });
          if (on) tick(s, x + (q - 8) / 2, y + (q - 8) / 2, q * 0.26);
        }
        const y = 14 + q * 2 + 60;
        s.text(`${found} of 16 found`, W / 2, y, { size: 30, color: C.green });
        s.text(full ? "No false alarms" : "1 false alarm", W / 2, y + 40, { size: 20, color: full ? C.green : C.red });
      },
    },
  ]);
})();
