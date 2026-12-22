// SkillGate: learn one idea, answer one question, then the site opens
(() => {
  let chosen = null;
  let left = 90;
  let level = 0;
  const CHOICES = [["$110", "That is after one year. SkillGate saves this and asks again later, in a different way."], ["$120", "Close. The second year also grows the first $10. SkillGate saves this and asks again later."], ["$121", "Correct. The site opens for five minutes, and then it locks again."]];
  const page = (s, x, y, w, h, t) => {
    const { c } = s;
    card(s, x, y, w, h, { r: 10, stroke: "#5a679c", width: 2 });
    line(s, x, y + 28, x + w, y + 28, "#5a679c");
    [C.red, C.amber, C.green].forEach((q, i) => dot(s, x + 16 + i * 16, y + 14, 4.5, q));
    c.save();
    c.beginPath();
    c.rect(x + 2, y + 30, w - 4, h - 34);
    c.clip();
    const cw = Math.min(260, w - 40);
    for (let i = 0; i < 4; i++) {
      const Y = y + 44 + ((i * 118 - ((t * 38) % 118) + 118) % 472) - 118;
      card(s, x + w / 2 - cw / 2, Y, cw, 106, { fill: "#1a2140" });
      dot(s, x + w / 2 - cw / 2 + 20, Y + 18, 9, [C.pink, C.cyan, C.amber, C.violet][i]);
      card(s, x + w / 2 - cw / 2 + 38, Y + 12, 90, 11, { fill: "#3a4574", stroke: null, r: 3 });
      card(s, x + w / 2 - cw / 2 + 12, Y + 36, cw - 24, 58, { fill: [C.pink, C.cyan, C.amber, C.violet][i] + "33", stroke: null, r: 4 });
    }
    c.restore();
  };

  show([
    {
      title: "Just five minutes, you say",
      text: "You open a site to take a short break. The feed never ends.",
      act: "Turn on SkillGate",
      after: "The site is locked. Learn one small idea to open it.",
      paper: "You choose the sites that distract you, and a goal to learn towards.",
      run: (s) => bang(s, board.W / 2, 160, C.cyan, 34),
      draw(s, W, dt, t) {
        const w = Math.min(520, W);
        const x = W / 2 - w / 2;
        const k = s.done ? ease(s.since * 2) : 0;
        page(s, x, 4, w, 300, calm || s.done ? 0 : t);
        if (k) card(s, x + 2, 34, w - 4, 266 * k, { fill: "#0d1530f2", stroke: C.cyan, r: 6, width: 2 });
        if (k === 1) lock(s, W / 2, 142, 34, C.cyan), s.text("One idea first", W / 2, 232, { size: 24 });
      },
    },
    {
      title: "First, one idea",
      text: "You have $100. It grows 10% a year. What happens?",
      act: "Wait a year",
      after: "The second year grows the whole $110, so it adds $11 and not $10.",
      paper: "Each lesson has seven short scenes. This page shows one of them.",
      draw(s, W) {
        const w = Math.min(130, W / 4);
        [[100, "Today"], [110, "Year 1"], [121, "Year 2"]].forEach(([v, n], i) => {
          const x = W / 2 + (i - 1) * Math.min(210, W / 3);
          const k = i === 0 ? 1 : s.done ? ease(s.since * 1.4 - (i - 1) * 0.9) : 0;
          const base = i === 0 ? 200 : i === 1 ? 200 : 220;
          s.text(n, x, 304, { size: 16, color: C.soft });
          if (k <= 0) return card(s, x - w / 2, 284 - 200, w, 200, { fill: null, stroke: "#3a457488" });
          card(s, x - w / 2, 284 - base * k, w, base * k, { fill: C.cyan + "bb", stroke: null, r: 4 });
          if (i) card(s, x - w / 2, 284 - base * k - (v - v / 1.1) * 2 * k, w, (v - v / 1.1) * 2 * k, { fill: C.green, stroke: null, r: 4 });
          if (k === 1) s.text(`$${v}`, x, 284 - v * 2 - 16, { size: 24, color: i ? C.green : C.white });
        });
      },
    },
    {
      title: "Then, one question",
      text: "$100 grows 10% a year. How much do you have after two years?",
      paper: "Every question has a timer. A wrong answer is saved and comes back later.",
      enter() {
        chosen = null;
        left = 90;
      },
      tools: CHOICES.map(([label, say], i) => ({ label, on: () => chosen === i, run(s) {
        chosen = i;
        s.say(say);
        bang(s, board.W / 2, 140, i === 2 ? C.green : C.red, 34);
      } })),
      draw(s, W, dt) {
        const { c } = s;
        if (chosen === null && !calm) left = Math.max(0, left - dt);
        const win = chosen === 2;
        const color = chosen === null ? C.cyan : win ? C.green : C.red;
        c.lineWidth = 13;
        c.strokeStyle = "#1a2140";
        c.beginPath();
        c.arc(W / 2, 145, 108, 0, 7);
        c.stroke();
        s.glow(color);
        c.strokeStyle = color;
        c.beginPath();
        c.arc(W / 2, 145, 108, -Math.PI / 2, -Math.PI / 2 + 6.283 * (win ? 1 : left / 90));
        c.stroke();
        s.flat();
        if (chosen === null) s.text(Math.ceil(left), W / 2, 137, { size: 62 }), s.text("seconds", W / 2, 186, { size: 16, color: C.soft, weight: 400 });
        else {
          lock(s, W / 2, 124, 34, color, win ? ease(s.since * 2) : 0);
          s.text(win ? "5:00" : "Still locked", W / 2, 208, { size: win ? 32 : 18, color });
        }
        s.text(win ? "Enjoy your break" : "", W / 2, 292, { size: 20, color: C.green });
      },
    },
    {
      title: "It keeps you coming back",
      text: "The next question is a little harder. Every fifth one is a boss.",
      act: "Answer five in a row",
      after: "You beat the boss. Points, ranks and daily quests keep it fun.",
      paper: "The free tutor runs on your own computer, so your learning stays private. Twenty core lessons are written in full and do not use AI.",
      enter: () => (level = 0),
      draw(s, W, dt) {
        level = s.done ? near(level, 5, dt, 1.4) : 0;
        const w = W / 5;
        for (let i = 0; i < 5; i++) {
          const boss = i === 4;
          const on = level > i + 0.6;
          const h = 78 + i * 34;
          const color = boss ? C.amber : C.cyan;
          card(s, i * w + 4, 300 - h, w - 8, h, { fill: on ? color + "44" : "#10152a", stroke: on ? color : C.line, width: 2, r: 5 });
          s.text(boss ? "Boss" : i + 1, i * w + w / 2, 300 - h + 24, { size: boss ? 18 : 22, color: on ? color : C.soft });
          if (on) tick(s, i * w + w / 2, 276, 14);
        }
        const at = clamp(level - 0.5, 0, 4);
        const i = Math.floor(at);
        const x = (at + 0.5) * w;
        const y = 300 - (78 + at * 34) - 22 - Math.sin((at - i) * Math.PI) * 26;
        s.glow(C.white);
        dot(s, x, y, 11, C.white);
        s.flat();
      },
    },
  ]);
})();
