// Teaching a model to write its own prompts. The short training demo really runs gradient descent.
(() => {
  const GOALS = [
    { label: "Inform", color: C.cyan, prompt: "Write a clear blog post on climate change. Use a neutral tone. Give three facts, and explain any hard words." },
    { label: "Persuade", color: C.pink, prompt: "Write a blog post that makes a strong case for acting on climate change. End with one thing the reader can do today." },
    { label: "Entertain", color: C.amber, prompt: "Write a playful blog post in which the planet writes a letter to its landlord. Surprise the reader." },
  ];
  const TASKS = [[0.24, 0.24, C.cyan], [0.76, 0.2, C.pink], [0.8, 0.76, C.amber], [0.28, 0.8, C.green]];
  const OLD = [0.08, 0.5];
  let goal = 0;
  let from = OLD;
  let liked = 0;
  let level = 0.3;
  // Three small steps downhill towards a task
  const walk = ([x, y], [a, b]) => {
    const path = [[x, y]];
    for (let i = 0; i < 3; i++) path.push([(x += (a - x) * 0.45), (y += (b - y) * 0.45)]);
    return path;
  };
  const answer = (s, x, y, w, name, text, color) => {
    card(s, x, y, w, 158, { stroke: color, width: 2 });
    s.text(name, x + 14, y + 20, { align: "left", size: 15, color });
    para(s, text, x + 14, y + 46, w - 26, { size: w < 200 ? 13 : 15 });
  };

  show([
    {
      title: "One prompt does not fit all",
      text: "You ask an AI for a blog post. You use the same prompt every time.",
      act: "Use it for three goals",
      after: "It fits one goal. The other two miss the point.",
      paper: "People spend a lot of time changing prompts by hand, and a good one often fails on the next task.",
      run: (s) => bang(s, board.W / 2, 50, C.white, 20),
      draw(s, W) {
        card(s, W / 2 - 150, 8, 300, 62, { stroke: C.white });
        s.text("“Write a blog post on climate change.”", W / 2, 39, { size: 15 });
        const w = Math.min(180, W / 3 - 8);
        GOALS.forEach((g, i) => {
          const x = W / 2 + (i - 1) * (W / 3);
          const k = s.done ? ease(s.since * 1.6 - i * 0.35) : 0;
          line(s, W / 2, 70, x, 150, "#3a457466", 2, [4, 5]);
          if (k > 0 && k < 1) dot(s, lerp(W / 2, x, k), lerp(70, 150, k), 6, C.white);
          card(s, x - w / 2, 152, w, 130, { stroke: k === 1 ? (i ? C.red : C.green) : C.line });
          s.text(g.label, x, 178, { size: 17, color: g.color });
          if (k === 1) tick(s, x, 224, 20, !i);
          if (k === 1) s.text(i ? "Misses" : "Fits", x, 264, { size: 14, color: C.soft, weight: 400 });
        });
      },
    },
    {
      title: "Tell MINT what you want",
      text: "Keep the task and change the goal. MINT writes a new prompt each time.",
      paper: "MINT reads three things: the task, the goal and the type of content. These prompts are examples written for this page.",
      enter: () => (goal = 0),
      tools: GOALS.map((g, i) => ({ label: g.label, on: () => goal === i, run: () => (goal = i) })),
      draw(s, W) {
        const g = GOALS[goal];
        const w = (W - 20) / 3;
        [["Task", "Climate change", C.white], ["Goal", g.label, g.color], ["Type", "Blog post", C.white]].forEach(([a, b, color], i) => {
          const x = i * (w + 10);
          card(s, x, 4, w, 64, { stroke: i === 1 ? g.color : C.line, width: 2 });
          s.text(a, x + w / 2, 22, { size: 13, color: C.soft, weight: 400 });
          s.text(b, x + w / 2, 46, { size: W > 400 ? 18 : 14, color });
          line(s, x + w / 2, 68, W / 2, 104, i === 1 ? g.color : C.line);
        });
        s.glow(g.color, 14);
        dot(s, W / 2, 106, 9, g.color);
        s.flat();
        card(s, 0, 126, W, 176, { stroke: g.color, fill: g.color + "12", width: 2 });
        s.text("The prompt", 18, 148, { align: "left", size: 14, color: C.soft, weight: 400 });
        const typed = calm ? g.prompt : g.prompt.slice(0, Math.floor(s.since * 60));
        para(s, typed, 18, 176, W - 36, { size: W > 400 ? 20 : 16 });
      },
    },
    {
      title: "Learn how to learn",
      text: "Each corner is a new kind of task. From a bad start, three steps are not enough.",
      act: "Find a better start",
      after: "From here, every task is only a few steps away. That is meta-learning.",
      paper: "With meta-learning, people rated how personal the text felt at 4.26 out of 5. Without it, 3.84.",
      enter: () => (from = OLD),
      run(s) {
        from = [0.52, 0.5];
        bang(s, board.W / 2, 160, C.green, 34);
      },
      draw(s, W) {
        const px = (x) => W / 2 + (x - 0.5) * Math.min(W, 560);
        const py = (y) => y * H;
        TASKS.forEach(([x, y, color], i) => {
          for (let r = 1; r < 4; r++) dot(s, px(x), py(y), r * 19, color + "12", color + "30");
          const path = walk(from, [x, y]);
          const k = clamp(s.since * 1.4 - 0.4) * 3;
          for (let j = 0; j < 3; j++) {
            const q = clamp(k - j);
            if (q <= 0) break;
            const [a, b] = [path[j], path[j + 1]];
            const X = lerp(px(a[0]), px(b[0]), q);
            const Y = lerp(py(a[1]), py(b[1]), q);
            line(s, px(a[0]), py(a[1]), X, Y, color, 3);
            dot(s, X, Y, 4.5, color);
          }
          dot(s, px(x), py(y), 6, null, color);
          const left = Math.round(Math.hypot(path[3][0] - x, path[3][1] - y) * 100);
          if (k >= 3) s.text(`${left} away`, px(x), py(y) + (y < 0.5 ? -26 : 28), { size: 14, color });
        });
        s.glow(C.white);
        dot(s, px(from[0]), py(from[1]), 10, C.white);
        s.flat();
        s.text("Start", px(from[0]), py(from[1]) - 22, { size: 14 });
      },
    },
    {
      title: "Now ask people",
      text: "The goal is to persuade. Which answer is better?",
      paper: "People ranked pairs of answers. A model learned their taste, and MINT practiced against it.",
      enter() {
        liked = 0;
        level = 0.3;
      },
      tools: [
        { label: "The first", run(s) { liked = 1; s.say("It gives a fact, but it asks for nothing. MINT learns less from this choice."); } },
        { label: "The second", run(s) { liked = 2; bang(s, board.W * 0.75, 80, C.green, 26); s.say("Yes. It asks the reader to act. MINT will write more prompts like that."); } },
      ],
      draw(s, W, dt) {
        const w = (W - 16) / 2;
        answer(s, 0, 4, w, "First", "The planet has warmed. Scientists have measured it for many years.", liked === 1 ? C.amber : C.line);
        answer(s, w + 16, 4, w, "Second", "You can cut your share this week. Start with one trip by train.", liked === 2 ? C.green : C.line);
        level = near(level, liked === 2 ? 0.92 : liked ? 0.4 : 0.3, dt, 3);
        s.text("How well MINT knows what people prefer", W / 2, 204, { size: 15, color: C.soft, weight: 400 });
        card(s, W * 0.1, 224, W * 0.8, 24, { fill: "#1a2140", stroke: null, r: 5 });
        card(s, W * 0.1, 224, W * 0.8 * level, 24, { fill: liked === 2 ? C.green : C.amber, stroke: null, r: 5 });
      },
    },
    {
      title: "Closer to what people write",
      text: "BLEU measures how closely a text matches a good example. Higher is better.",
      paper: "The strongest baseline asked GPT-4 to write the prompts, with no feedback and no meta-learning.",
      draw(s, W) {
        bars(s, W, [
          { label: "Fixed prompt", v: 22.3, color: C.soft },
          { label: "Tuned by hand", v: 24.6, color: C.soft },
          { label: "Soft prompt tuning", v: 27.8, color: C.soft },
          { label: "Prompts from GPT-4", v: 29.5, color: C.soft },
          { label: "MINT (ours)", v: 34.2, color: C.pink },
        ], { max: 38 });
      },
    },
  ]);
})();
