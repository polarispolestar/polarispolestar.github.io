// A defense that knows when to stop. The scan is drawn by code, and the filters on it are real.
(() => {
  const N = 72;
  const rnd = dice(11);
  const clean = new Float32Array(N * N);
  const noise = new Float32Array(N * N);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const a = Math.atan2(x - 36, y + 8);
      const d = Math.hypot(x - 36, y + 8);
      const e = Math.hypot((x - 36) / 22, (y - 38) / 16);
      let v = 0.24 + 0.16 * Math.sin(d * 0.7) * Math.cos(a * 5);
      if (e < 1.12) v = 0.12;
      if (Math.abs(e - 1.05) < 0.11) v = 0.92;
      if (e < 0.9 && Math.abs(y - 38) < 1.2) v = 0.62;
      if (Math.hypot((x - 27) / 5, (y - 33) / 3) < 1 || Math.hypot((x - 45) / 5, (y - 43) / 3) < 1) v = 0.42;
      const inside = Math.abs(a) < 0.66 && d > 14 && d < 78;
      clean[y * N + x] = inside ? clamp(v * (0.72 + 0.56 * rnd())) : 0.02;
      noise[y * N + x] = (rnd() < 0.5 ? -1 : 1) * 0.045;
    }
  const hit = clean.map((v, i) => clamp(v + noise[i]));
  const at = (a, x, y) => a[clamp(y, 0, N - 1) * N + clamp(x, 0, N - 1)];
  const blur = (a) => a.map((_, i) => {
    let t = 0;
    for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) t += at(a, (i % N) + p, Math.floor(i / N) + q) * (2 - Math.abs(p)) * (2 - Math.abs(q));
    return t / 16;
  });
  const bits = (a) => a.map((v) => Math.round(v * 15) / 15);
  // The heart of JPEG: turn each 8 by 8 block into waves and round the small ones away
  const wave = Array.from({ length: 8 }, (_, u) => Array.from({ length: 8 }, (_, x) => Math.cos(((2 * x + 1) * u * Math.PI) / 16) * (u ? 0.5 : Math.SQRT1_2 / 2)));
  const jpeg = (a) => {
    const out = new Float32Array(N * N);
    for (let by = 0; by < N; by += 8)
      for (let bx = 0; bx < N; bx += 8)
        for (let v = 0; v < 8; v++)
          for (let u = 0; u < 8; u++) {
            let f = 0;
            for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) f += a[(by + y) * N + bx + x] * wave[u][x] * wave[v][y];
            const q = 0.06 + (u + v) * 0.035;
            f = Math.round(f / q) * q;
            if (f) for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) out[(by + y) * N + bx + x] += f * wave[u][x] * wave[v][y];
          }
    return out.map((v) => clamp(v));
  };
  const picture = (a) => {
    const e = document.createElement("canvas");
    e.width = e.height = N;
    const x = e.getContext("2d");
    const d = x.createImageData(N, N);
    a.forEach((v, i) => d.data.set([v * 235, v * 245, v * 255, 255], i * 4));
    x.putImageData(d, 0, 0);
    return e;
  };
  const P = { clean: picture(clean), hit: picture(hit), noise: picture(noise.map((v) => 0.5 + v * 8)), blur: picture(blur(blur(clean))), jpeg: picture(jpeg(hit)), bits: picture(bits(hit)) };
  const scan = (s, img, x, y, q, label, color = C.line) => {
    s.c.imageSmoothingEnabled = false;
    s.c.drawImage(img, x, y, q, q);
    card(s, x, y, q, q, { fill: null, stroke: color, r: 3, width: 2 });
    if (label) s.text(label, x + q / 2, y + q + 18, { size: 15, color: color === C.line ? C.soft : color });
  };

  let work, chain, over; // the picture you are cleaning
  const TOOLS = { "Compress": jpeg, "Fewer shades": bits, "Blur": blur };
  const use = (name) => ({
    label: name,
    run(s) {
      if (over || chain.length > 4) return;
      work = TOOLS[name](work);
      chain.push([name, picture(work)]);
      bang(s, board.W / 2, 110, C.cyan, 14, 0.5);
      if (chain.length === 5) s.say("Five steps is the limit. Time to stop.");
    },
  });
  let attack = 0;

  show([
    {
      title: "Two scans that look the same",
      text: "The AI reads the first one correctly. Now an attacker changes every pixel a little.",
      act: "Attack the scan",
      after: "You can hardly see it. The AI now gives the wrong answer.",
      paper: "One attack, called CW, cut the model's accuracy from 86.0% to 0.2%.",
      run: (s) => bang(s, board.W / 2, 140, C.red, 34),
      draw(s, W) {
        const q = W > 400 ? 210 : 158;
        const k = s.done ? ease(s.since * 1.5) : 0;
        const gap = W > 400 ? 90 : 16;
        const x = W / 2 - q - gap / 2;
        scan(s, s.done ? P.hit : P.clean, x, 16, q, s.done ? "AI says: abdomen" : "AI says: brain", s.done ? C.red : C.green);
        s.c.globalAlpha = k;
        scan(s, P.noise, W / 2 + gap / 2, 16, q, W > 400 ? "The change, made stronger" : "The change, louder");
        s.c.globalAlpha = 1;
      },
    },
    {
      title: "One filter for everything",
      text: "A common fix is to run the same filter on every image.",
      act: "Blur them all",
      after: "This scan was fine. Now its details are softer for no reason.",
      paper: "The paper calls this unconditional: the filter runs whether the image needs it or not.",
      draw(s, W) {
        const q = W > 400 ? 210 : 158;
        const gap = W > 400 ? 90 : 16;
        scan(s, P.clean, W / 2 - q - gap / 2, 16, q, "A clean scan", C.green);
        const x = W / 2 + gap / 2;
        const k = s.done ? ease(s.since) : 0;
        scan(s, P.clean, x, 16, q);
        s.c.save();
        s.c.beginPath();
        s.c.rect(x, 16, q, q * k);
        s.c.clip();
        scan(s, P.blur, x, 16, q);
        s.c.restore();
        if (k > 0 && k < 1) line(s, x, 16 + q * k, x + q, 16 + q * k, C.cyan, 3);
        s.text(s.done ? "After the filter" : "The same scan", x + q / 2, 16 + q + 18, { size: 15, color: C.soft });
      },
    },
    {
      title: "Now you are the agent",
      text: "Clean this attacked scan. You have up to five steps, and you can stop at any time.",
      paper: "In training, a right answer earned 1 point and each step cost 0.1. So the agent learned to do no more than it needed.",
      enter() {
        work = hit;
        chain = [];
        over = false;
      },
      tools: [
        ...Object.keys(TOOLS).map(use),
        {
          label: "Stop",
          run(s) {
            if (over) return;
            over = true;
            bang(s, board.W / 2, 110, C.green, 30);
            s.say(`You used ${chain.length} ${chain.length === 1 ? "step" : "steps"}. A right answer would now earn ${(1 - chain.length * 0.1).toFixed(1)} points.`);
          },
        },
        {
          label: "Start over",
          run(s) {
            work = hit;
            chain = [];
            over = false;
            s.say("Clean this attacked scan. You have up to five steps, and you can stop at any time.");
          },
        },
      ],
      draw(s, W) {
        const q = 214;
        scan(s, chain.length ? chain.at(-1)[1] : P.hit, W / 2 - q / 2, 4, q, null, over ? C.green : C.cyan);
        const w = (W - 32) / 5;
        for (let i = 0; i < 5; i++) {
          const x = i * (w + 8);
          const on = chain[i];
          card(s, x, 246, w, 48, { stroke: on ? C.cyan : C.line, fill: on ? "#5fe7ff1f" : "#10152a" });
          if (on) para(s, on[0], x + w / 2, on[0].includes(" ") && w < 90 ? 262 : 270, w - 4, { size: w < 90 ? 12 : 15, align: "center", weight: 600 });
          else s.text(i + 1, x + w / 2, 270, { size: 15, color: C.soft, weight: 400 });
        }
      },
    },
    {
      title: "It learned its own habits",
      text: "Pick an attack to see the tool the agent used most.",
      paper: "It took 2.35 steps on average for DeepFool and CW, and about 1.6 for PGD and BIM.",
      enter: () => (attack = 0),
      tools: ["DeepFool", "CW", "PGD", "BIM"].map((label, i) => ({ label, on: () => attack === i, run: () => (attack = i) })),
      draw(s, W) {
        const fine = attack < 2;
        const q = W > 400 ? 190 : 118;
        const k = ease(s.since * 0.9);
        const y = W > 400 ? 26 : 60;
        scan(s, P.hit, 0, y, q, "Attacked", C.red);
        scan(s, k > 0.98 ? (fine ? P.jpeg : P.bits) : P.hit, W - q, y, q, "Cleaned", C.green);
        line(s, q + 8, y + q / 2, W - q - 8, y + q / 2, C.line, 2, [5, 5]);
        const x = lerp(q + 20, W - q - 20, k);
        s.glow(C.cyan);
        dot(s, x, y + q / 2, 6, C.cyan);
        s.flat();
        s.text(fine ? "Compress" : "Fewer shades", W / 2, y + q / 2 - 28, { size: W > 400 ? 20 : 14, color: C.cyan });
        s.text(fine ? "for very precise changes" : "for changes made step by step", W / 2, 296, { size: 15, color: C.soft, weight: 400 });
      },
    },
    {
      title: "Much better at two, worse at two",
      text: "Accuracy under attack. Pink is our agent, gray is the best fixed defense.",
      paper: "Models trained on PGD still did better against PGD and BIM. The test used 500 images for each attack.",
      draw(s, W) {
        const rows = [["DeepFool", 28.97, 94], ["CW", 82.7, 94.6], ["PGD", 73.96, 70.4], ["BIM", 73.63, 66.4]];
        rows.forEach(([name, fixed, ours], i) => {
          const y = 8 + i * 79;
          const x1 = W - 78;
          s.text(name, 0, y + 8, { align: "left", size: 16 });
          [[fixed, C.soft], [ours, C.pink]].forEach(([v, color], j) => {
            const k = ease(s.since * 1.5 - i * 0.2 - j * 0.15);
            if (j) s.glow(color, 10);
            card(s, 0, y + 21 + j * 23, Math.max(4, (x1 * v * k) / 100), 17, { fill: color, stroke: null, r: 4 });
            s.flat();
            s.text(v.toFixed(1) + "%", (x1 * v * k) / 100 + 10, y + 30 + j * 23, { align: "left", size: 15, color });
          });
        });
      },
    },
  ]);
})();
