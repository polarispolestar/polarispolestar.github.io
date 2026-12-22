// SkillGate: learn one idea, answer one question, then the site opens
(() => {
  let chosen = null;
  let left = 90;
  let level = 0;
  let move = 0; // the change in the house price, in %
  let shown = 0;
  let api = null;
  let pick = 0;
  const usd = (v) => (v < 0 ? "-$" : "$") + Math.abs(Math.round(v)).toLocaleString("en-US");
  const CHOICES = [["$66,000", "Not quite. The loan does not grow, so the whole $30,000 rise is yours. SkillGate saves this and asks again later."], ["$90,000", "Correct. The site opens for five minutes, and then it locks again."], ["$330,000", "That is the whole house. The bank still has $240,000 of it. SkillGate saves this and asks again later."]];
  // The real questions for this lesson in the extension
  const LEVELS = [
    ["Beginner", "A company has assets of $500 million and debts of $350 million. Its assets rise in value by 10%. What is its equity now?", "$200 million. Assets are now $550 million, and the debt is still $350 million."],
    ["Elementary", "You buy a $200,000 flat with $50,000 of your own money and a loan for the rest. The price rises 10%. How much does your own money grow?", "40%. The $20,000 gain is all yours, and you put in $50,000."],
    ["Intermediate", "A company has assets of $800 million and equity of $200 million. Its assets lose 15% of their value. What is its equity now?", "$80 million. Assets fall to $680 million, and the debt is still $600 million."],
    ["Advanced", "A bank holds $20 of assets for every $1 of equity. What fall in its assets wipes out all of its equity?", "5%. That is $1 out of every $20."],
    ["Professional", "A firm has $1,000 million of assets and $600 million of debt at 5% interest. Its assets earn 8% a year. Ignoring tax, what is its return on equity?", "12.5%. It earns $80 million, pays $30 million in interest, and keeps $50 million on $400 million of equity."],
  ];
  const choose = (s, i) => {
    pick = i;
    s.again();
    s.say(LEVELS[i][1]);
  };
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
      title: "First, one idea you can move",
      text: "You buy a $300,000 house with a $240,000 loan. Drag the price down until nothing is yours.",
      paper: "All twenty written lessons have a picture like this one, with small missions to complete.",
      enter(s) {
        api = s;
        move = shown = 0;
      },
      tools: [{ label: "House price", value: 50, range(v) {
        const was = move;
        move = Math.round((v - 50) * 0.4);
        if (move === was) return;
        if (move === -20) {
          api.say("The price fell 20%, and all of your money is gone. The loan did not shrink.");
          bang(api, board.W / 2, 150, C.red, 30);
        } else if (was === -20) api.say("Now raise the price by 10%. Your own money grows by 50%.");
      } }],
      draw(s, W, dt) {
        shown = near(shown, move, dt, 12);
        if (Math.abs(shown - move) < 0.05) shown = move;
        const wide = W > 600;
        const w = wide ? 190 : 130;
        const x = wide ? W / 2 - 230 : 8;
        const loan = 180;
        const mine = Math.max(0, 45 + shown * 2.25);
        const base = 286;
        const tx = x + w + (wide ? 60 : 28);
        line(s, x - 8, base - 225, x + w + 8, base - 225, C.soft, 1.5, [6, 5]);
        card(s, x, base - loan, w, loan, { fill: C.violet + "bb", stroke: null, r: 4 });
        s.text("Loan", x + w / 2, base - loan / 2 - 10, { size: 17 });
        s.text("$240,000", x + w / 2, base - loan / 2 + 14, { size: 16, weight: 400 });
        if (mine > 0.5) {
          s.glow(C.green);
          card(s, x, base - loan - mine, w, mine, { fill: C.green, stroke: null, r: 4 });
          s.flat();
        }
        s.text(`House: ${usd(300000 + shown * 3000)}`, x + w / 2, base + 20, { size: 15, color: C.soft });
        const color = move < 0 ? C.red : C.green;
        s.text("Yours", tx, 98, { align: "left", size: 18, color: C.soft, weight: 400 });
        s.text(usd(60000 + shown * 3000), tx, 134, { align: "left", size: wide ? 40 : 30, color });
        s.text(`House ${move > 0 ? "+" : ""}${move}%`, tx, 184, { align: "left", size: 17, color: C.soft });
        s.text(`Your money ${move > 0 ? "+" : ""}${move * 5}%`, tx, 210, { align: "left", size: 17, color });
      },
    },
    {
      title: "Then, one question",
      text: "The same house rises 10%. The loan is still $240,000. How much is yours now?",
      paper: "Every question has a timer. A wrong answer is saved and comes back later.",
      enter() {
        chosen = null;
        left = 90;
      },
      tools: CHOICES.map(([label, say], i) => ({ label, on: () => chosen === i, run(s) {
        chosen = i;
        s.say(say);
        bang(s, board.W / 2, 140, i === 1 ? C.green : C.red, 34);
      } })),
      draw(s, W, dt) {
        const { c } = s;
        if (chosen === null && !calm) left = Math.max(0, left - dt);
        const win = chosen === 1;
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
      title: "From beginner to professional",
      text: LEVELS[0][1],
      paper: "Every written lesson has a real question at each of the five levels. That makes 100 questions.",
      enter: () => (pick = 0),
      tools: [
        { label: "Show the answer", run: (s) => s.say(LEVELS[pick][2]) },
        { label: "Next level", run: (s) => choose(s, (pick + 1) % 5) },
      ],
      draw(s, W) {
        const w = W / 5;
        LEVELS.forEach(([name], i) => {
          const h = 84 + i * 40;
          const on = i === pick;
          const color = [C.green, C.cyan, C.violet, C.pink, C.amber][i];
          if (on) s.glow(color, 18);
          card(s, i * w + 4, 290 - h, w - 8, h, { fill: color + (on ? "66" : "1c"), stroke: on ? color : color + "66", width: on ? 3 : 1.5, r: 5 });
          s.flat();
          s.text(i + 1, i * w + w / 2, 290 - h + 28, { size: 26, color: on ? C.white : color });
          s.text(name, i * w + w / 2, 308, { size: W > 600 ? 17 : 11.5, color: on ? C.white : C.soft });
        });
      },
      tap(s, X, Y) {
        if (X >= 0 && X < board.W && Y > 0 && Y < H) choose(s, Math.floor(X / (board.W / 5)));
      },
      over: (s, X, Y) => X >= 0 && X < board.W && Y > 0 && Y < H,
    },
    {
      title: "It keeps you coming back",
      text: "Your level rises as you improve. Every fifth question is a boss.",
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
