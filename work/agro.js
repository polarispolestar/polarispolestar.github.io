// AgroAI: farming advice in a farmer's own language
(() => {
  const rnd = dice(7);
  const DROPS = Array.from({ length: 46 }, () => [rnd(), rnd()]);
  const SPOTS = [[-62, -14, 13], [-14, 24, 16], [40, -22, 11], [78, 12, 9]];
  const CHAT = [
    ["What is wrong with my tomato plant?", "என் தக்காளிச் செடிக்கு என்ன பிரச்சனை?"],
    ["Please send a photo of the leaf.", "இலையின் படத்தை அனுப்புங்கள்."],
  ];
  let tamil = 0;
  let jobs = [];
  const leaf = (s, x, y, q) => {
    const { c } = s;
    c.save();
    c.translate(x, y);
    c.scale(q, q);
    c.beginPath();
    c.moveTo(-140, 0);
    c.bezierCurveTo(-80, -100, 60, -100, 140, 0);
    c.bezierCurveTo(60, 100, -80, 100, -140, 0);
    c.fillStyle = "#1f7a4d";
    c.fill();
    c.strokeStyle = "#5dffa8";
    c.lineWidth = 3;
    c.stroke();
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(-180, 0);
    c.lineTo(134, 0);
    for (const v of [-90, -45, 0, 45, 88]) for (const d of [-1, 1]) c.moveTo(v, 0), c.quadraticCurveTo(v + 18, d * 20, v + 34, d * (Math.abs(v) > 60 ? 34 : 54));
    c.strokeStyle = "#5dffa888";
    c.stroke();
    for (const [a, b, r] of SPOTS) {
      dot(s, a, b, r, "#c98a2b");
      dot(s, a, b, r * 0.55, "#5b3512");
    }
    c.restore();
  };

  show([
    {
      title: "Something is wrong with this leaf",
      text: "A disease is easier to treat early. But an expert may be far away.",
      act: "Take a photo",
      after: "The AI looks for signs of disease and marks what it finds.",
      paper: "The farmer uploads a photo, and AI checks it. The leaf here is a drawing.",
      run: (s) => bang(s, board.W / 2, 150, C.white, 30),
      draw(s, W) {
        const q = W > 400 ? 1.35 : 0.92;
        leaf(s, W / 2, 152, q);
        if (!s.done) return;
        const w = 190 * q;
        const scan = clamp(s.since * 0.7);
        if (scan < 1) s.glow(C.cyan), line(s, W / 2 - w + scan * w * 2, 14, W / 2 - w + scan * w * 2, 290, C.cyan, 3), s.flat();
        SPOTS.forEach(([a, b, r]) => {
          if (scan * w * 2 - w < a * q) return;
          card(s, W / 2 + (a - r - 7) * q, 152 + (b - r - 7) * q, (r + 7) * 2 * q, (r + 7) * 2 * q, { fill: null, stroke: C.amber, width: 3, r: 4 });
        });
        if (scan === 1) s.text("4 spots found", W / 2, 304, { size: 20, color: C.amber });
      },
    },
    {
      title: "Advice you can read",
      text: "Much of the help online is in English. Change the language.",
      paper: "The chat assistant answers in Tamil. The messages here are examples written for this page.",
      enter: () => (tamil = 0),
      tools: ["English", "தமிழ்"].map((label, i) => ({ label, on: () => tamil === i, run(s) {
        tamil = i;
        s.say(i ? "Good advice only helps if you can understand it." : "Much of the help online is in English. Change the language.");
      } })),
      draw(s, W) {
        const w = Math.min(520, W);
        const x = W / 2 - w / 2;
        CHAT.forEach((m, i) => {
          const k = pop(s.since * 2.4 - i * 0.9);
          if (k <= 0) return;
          const bw = w * 0.8;
          const bx = i ? x + w - bw : x;
          s.c.globalAlpha = clamp(k);
          card(s, bx, 22 + i * 140 + (1 - k) * 20, bw, 112, { fill: i ? "#5dffa81f" : "#1a2140", stroke: i ? C.green : C.line, r: 16, width: 2 });
          s.text(i ? "AgroAI" : "Farmer", bx + 20, 46 + i * 140, { align: "left", size: 14, color: i ? C.green : C.soft });
          para(s, m[tamil], bx + 20, 78 + i * 140, bw - 40, { size: W > 400 ? 21 : 16 });
          s.c.globalAlpha = 1;
        });
      },
    },
    {
      title: "Plan the work",
      text: "Every job has a date and a priority. Tap a job when it is done.",
      paper: "Working with farmers taught me that a tool has to fit their day. The jobs here are examples.",
      enter: () => (jobs = [["Remove the sick leaves", "Today", "High", C.red], ["Water the tomatoes", "Tomorrow", "Medium", C.amber], ["Buy new seeds", "Friday", "Low", C.cyan]].map((j) => ({ j, done: false, k: 0 }))),
      tools: [{ label: "Finish the next job", run(s) {
        const o = jobs.find((j) => !j.done);
        if (o) o.done = true;
        if (jobs.every((j) => j.done)) s.say("All done for today.");
      } }],
      draw(s, W, dt) {
        const w = Math.min(600, W);
        const x = W / 2 - w / 2;
        jobs.forEach((o, i) => {
          const [name, day, level, color] = o.j;
          o.k = near(o.k, o.done ? 1 : 0, dt, 9);
          const y = 14 + i * 98;
          card(s, x, y, w, 82, { stroke: o.done ? C.green : C.line, fill: o.done ? "#5dffa814" : "#10152a", width: 2 });
          card(s, x, y, 7, 82, { fill: o.done ? C.green : color, stroke: null, r: 3 });
          dot(s, x + 42, y + 41, 17, null, o.done ? C.green : "#5a679c");
          if (o.done) tick(s, x + 42, y + 41, 17 * o.k);
          s.text(name, x + 76, y + 29, { align: "left", size: W > 400 ? 20 : 17, color: o.done ? C.soft : C.white });
          s.text(`${day}, ${level.toLowerCase()} priority`, x + 76, y + 56, { align: "left", size: 15, color: o.done ? C.soft : color, weight: 400 });
          if (o.k > 0.02) line(s, x + 76, y + 29, x + 76 + (w - 130) * o.k * 0.6, y + 29, C.green, 2);
        });
      },
      tap(s, X, Y) {
        const o = jobs[Math.floor((Y - 14) / 98)];
        if (!o || X < 0 || X > board.W) return;
        o.done = !o.done;
        if (o.done) bang(s, clamp(X, 0, board.W), Y, C.green, 18, 0.5);
        if (jobs.every((j) => j.done)) s.say("All done for today.");
      },
      over: (s, X, Y) => X > 0 && X < board.W && Y > 14 && Y < 300,
    },
    {
      title: "Watch the sky",
      text: "Tomorrow's plan says: water the tomatoes.",
      act: "Check the forecast",
      after: "Rain is coming, so there is no need to water. Save it for a dry day.",
      paper: "The forecast comes with farming suggestions. The day shown here is an example.",
      draw(s, W, dt, t) {
        const { c } = s;
        const k = s.done ? ease(s.since * 0.9) : 0;
        s.glow(C.amber, 30);
        dot(s, W / 2 - 60 * k, 70 + 10 * k, 40, C.amber);
        s.flat();
        c.globalAlpha = k;
        for (const [a, b, r] of [[-46, 8, 30], [-8, -10, 40], [38, 4, 34]]) dot(s, W / 2 + 30 + a + (1 - k) * 160, 82 + b, r, "#7c88b5");
        card(s, W / 2 - 40 + (1 - k) * 160, 84, 140, 34, { fill: "#7c88b5", stroke: null, r: 17 });
        for (const [x, y] of DROPS) {
          const f = (y + (calm ? 0 : t * 0.9)) % 1;
          line(s, W * x, 124 + f * 130, W * x - 3, 124 + f * 130 + 12, C.cyan, 2);
        }
        c.globalAlpha = 1;
        line(s, 0, 280, W, 280, "#8a5a2b", 5);
        const n = W > 400 ? 9 : 5;
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.5) / n) * W;
          line(s, x, 280, x, 240 - k * 8, "#5dffa8", 3);
          for (const d of [-1, 1]) {
            c.beginPath();
            c.ellipse(x + d * 11, 252 - k * 6, 12, 5.5, d * -0.5, 0, 7);
            c.fillStyle = "#2fa66c";
            c.fill();
          }
          dot(s, x, 236 - k * 8, 7, C.red);
        }
        s.text(s.done ? "Skip watering" : "Water the tomatoes", W / 2, 304, { size: 19, color: s.done ? C.green : C.amber });
      },
    },
  ]);
})();
