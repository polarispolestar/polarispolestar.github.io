// Cleaning noisy images: a real, tiny network (net.js) that runs in the browser.
(() => {
  const bytes = (s) => Uint8Array.from(atob(s), (x) => x.charCodeAt(0));
  const weights = NET.w.map((s, i) => Float32Array.from(new Int8Array(bytes(s).buffer), (v) => v * NET.scale[i]));
  const bias = NET.b.map((s) => new Float32Array(bytes(s).buffer));
  const shape = [(v) => Math.max(0, v), Math.tanh, (v) => Math.max(0, v), (v) => 1 / (1 + Math.exp(-v))];
  const layer = (x, l) => {
    const n = NET.size[l];
    const m = NET.size[l + 1];
    const out = Float32Array.from(bias[l]);
    for (let i = 0; i < n; i++) if (x[i]) for (let j = 0; j < m; j++) out[j] += x[i] * weights[l][i * m + j];
    return out.map((v) => shape[l](v));
  };
  const squeeze = (x) => layer(layer(x, 0), 1);
  const rebuild = (z) => layer(layer(z, 2), 3);
  const clothes = CLOTHES.map((s) => Float32Array.from(bytes(s), (v) => v / 255));
  const NAMES = ["Shirt", "Trousers", "Shoe", "Bag", "Dress"];
  const grain = Float32Array.from({ length: 784 }, () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283 * Math.random()));
  const show = { in: new Float32Array(784), out: new Float32Array(784), code: new Float32Array(16) };
  const paint = new Float32Array(784);
  let kind = 0;
  let amount = 0;
  let input, code, output;
  let see = { code: 0, out: 0 };
  let bits = []; // pixels in flight
  const photo = new Image();
  photo.src = "/images/denoising.png";

  const work = () => {
    input = clothes[kind].map((v, i) => clamp(v + amount * grain[i] + paint[i]));
    code = squeeze(input);
    output = rebuild(code);
  };
  const set = (noise, withCode, withOut) => {
    amount = noise;
    paint.fill(0);
    see = { code: withCode, out: withOut };
    bits = [];
    work();
  };
  const spots = (A) => {
    const tall = A.w < 620;
    const q = tall ? Math.min(A.w * 0.44, A.h * 0.56) : Math.min(A.w * 0.31, A.h * 0.86);
    const y = A.y + 6 + (tall ? 0 : (A.h - q - 30) / 2);
    const g = tall ? { x: A.x + A.w * 0.06, y: y + q + 40, w: A.w * 0.88, h: Math.max(40, A.h - q - 74) } : { x: A.x + q + A.w * 0.045, y, w: A.w - 2 * q - A.w * 0.09, h: q };
    return { tall, q, p: q / 28, g, in: { x: A.x + 6, y }, out: { x: A.x + A.w - q - 6, y } };
  };
  const mid = (b, q) => [b.x + q / 2, b.y + q / 2];
  const pieces = NAMES.map((n, i) => ({
    label: n,
    on: () => kind === i,
    run() {
      kind = i;
      paint.fill(0);
      work();
    },
  }));
  const bar = (g, i) => ({ x: g.x + (g.w / 16) * (i + 0.5), w: (g.w / 16) * 0.62, y: g.y + g.h / 2 });
  const fly = (s, box, values, back) => {
    if (calm) return;
    const { p, g } = spots(s.A);
    for (let i = 0; i < 784; i += 2) {
      const a = [box.x + (i % 28) * p, box.y + ((i / 28) | 0) * p];
      const b = [bar(g, i % 16).x, bar(g, i % 16).y];
      const [[x, y], [X, Y]] = back ? [b, a] : [a, b];
      bits.push({ x, y, X, Y, t: -Math.random() * 0.5, v: values[i] });
    }
  };

  stage({
    steps: [
      { paper: "We used Fashion MNIST, a public set of small grayscale pictures of shirts, shoes, bags and more.", title: "Pick something to wear", text: "A tiny picture, 28 by 28 dots. That is the size we used in the study.", enter: () => set(0, 0, 0), tools: pieces },
      {
        paper: "We added random noise to every picture at a strength of 0.5, the same as here.",
        title: "Bad light",
        text: "Photos taken in the dark come out grainy.",
        act: "Add noise",
        after: "Now it is hard to read, even for you.",
        enter: () => set(0, 0, 0),
        run(s) {
          set(0.5, 0, 0);
          s.boom(s.A.W / 2, s.A.y + s.A.h / 2, C.pink, 50);
        },
      },
      {
        paper: "Our network looked for edges and textures with small 3 by 3 filters, and shrank the picture step by step.",
        title: "Squeeze",
        text: "A small network must describe the picture in only 16 numbers.",
        act: "Squeeze it",
        after: "Random noise is hard to summarize, so most of it is left behind.",
        enter: () => set(0.5, 0, 0),
        run(s) {
          see.code = 1;
          fly(s, spots(s.A).in, input);
        },
      },
      {
        paper: "Training had two parts. First the network rebuilt clean pictures. Then it was given noisy ones and had to return the clean version.",
        title: "Rebuild",
        text: "Now it draws the picture again, from those 16 numbers alone.",
        act: "Rebuild it",
        after: "The noise did not fit through, so a cleaner picture comes out.",
        enter: () => set(0.5, 1, 0),
        run(s) {
          see.out = 1;
          const { out, q } = spots(s.A);
          fly(s, out, output, true);
          s.boom(...mid(out, q), C.green, 40);
        },
      },
      {
        paper: "We scored each result by the average squared difference between its dots and the original.",
        title: "Try to break it",
        text: "Add more noise, or draw on the left picture.",
        enter: () => set(0.5, 1, 1),
        tools: [
          {
            label: "Noise",
            value: 50,
            range(v) {
              amount = v / 100;
              work();
            },
          },
          ...pieces,
        ],
      },
      { paper: "This middle part is called the latent representation. It is the picture in short form.", title: "Turn the 16 knobs", text: "Drag the bars. You are drawing with the network's own summary.", enter: () => set(0, 1, 1), tools: pieces },
      { paper: "The average error was 0.018, and 95.4% of pictures passed our limit of 0.035. We chose that limit ourselves, so similarity is the fairer guide.", title: "What gets lost", text: "Shapes come back, but patterns and logos do not. Similarity to the original was 0.62 out of 1.", enter: () => set(0.5, 1, 1) },
    ],
    draw(s, dt) {
      const { c, A } = s;
      if (s.step === 6) {
        if (!photo.complete || !photo.naturalWidth) return;
        const k = Math.min((A.w - 90) / photo.naturalWidth, (A.h - 10) / photo.naturalHeight) * lerp(0.9, 1, pop(s.since * 2));
        const w = photo.naturalWidth * k;
        const h = photo.naturalHeight * k;
        const x = A.x + 40 + (A.w - w) / 2;
        const y = A.y + (A.h - h) / 2;
        c.drawImage(photo, x, y, w, h);
        ["Original", "Noisy", "Cleaned"].forEach((n, i) => s.text(n, x - 12, y + (h * (i + 0.5)) / 3, { align: "right", color: [C.white, C.pink, C.green][i] }));
        return;
      }
      const { tall, q, p, g, ...box } = spots(A);
      const picture = (b, now, goal, name, color, on) => {
        c.fillStyle = C.band;
        c.strokeStyle = on ? color : C.line;
        c.lineWidth = 2;
        c.beginPath();
        c.roundRect(b.x - 6, b.y - 6, q + 12, q + 12, 6);
        c.fill();
        c.stroke();
        for (let i = 0; i < 784; i++) {
          now[i] = near(now[i], on ? goal[i] : 0, dt, 9);
          if (now[i] < 0.02) continue;
          const z = p * (0.35 + 0.6 * now[i]);
          c.fillStyle = `rgba(${lerp(95, 236, now[i])},${lerp(130, 245, now[i])},255,${0.25 + 0.75 * now[i]})`;
          c.fillRect(b.x + ((i % 28) + 0.5) * p - z / 2, b.y + (((i / 28) | 0) + 0.5) * p - z / 2, z, z);
        }
        if (name) s.text(name, b.x + q / 2, b.y + q + 21, { color: C.soft, size: 14, weight: 400 });
      };
      if (s.step < 2) return picture({ x: A.x + (A.w - q) / 2, y: box.in.y }, show.in, input, "", C.pink, true);
      picture(box.in, show.in, input, s.step === 4 ? "Draw here" : "Goes in", C.pink, true);
      picture(box.out, show.out, output, "Comes out", C.green, see.out && (s.step !== 3 || s.since > 0.7));
      for (let i = 0; i < 16; i++) {
        show.code[i] = near(show.code[i], see.code && (s.step !== 2 || s.since > 0.6) ? code[i] : 0, dt, 8);
        const b = bar(g, i);
        const h = (show.code[i] * g.h) / 2;
        c.fillStyle = "#1b2344";
        c.fillRect(b.x - b.w / 2, g.y, b.w, g.h);
        c.fillStyle = h > 0 ? C.amber : C.violet;
        c.fillRect(b.x - b.w / 2, b.y - Math.max(h, 0), b.w, Math.max(2, Math.abs(h)));
      }
      s.text(s.step === 5 ? "Drag the bars" : "16 numbers", g.x + g.w / 2, g.y + g.h + (tall ? 15 : 21), { color: C.soft, size: 14, weight: 400 });
      bits = bits.filter((b) => (b.t += dt * 1.5) < 1);
      for (const b of bits) {
        const k = ease(b.t);
        c.fillStyle = `rgba(95,231,255,${0.25 + b.v * 0.75})`;
        c.fillRect(lerp(b.x, b.X, k), lerp(b.y, b.Y, k) - Math.sin(k * 3.14) * 30, 3, 3);
      }
    },
    tap(s, X, Y) {
      this.drag(s, X, Y);
    },
    drag(s, X, Y) {
      const { p, g, in: b } = spots(s.A);
      if (s.step === 4) {
        const x = Math.floor((X - b.x) / p);
        const y = Math.floor((Y - b.y) / p);
        for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (x + i >= 0 && x + i < 28 && y + j >= 0 && y + j < 28) paint[(y + j) * 28 + x + i] = 1;
        work();
      }
      if (s.step === 5 && X > g.x && X < g.x + g.w && Y > g.y - 20 && Y < g.y + g.h + 20) {
        code[Math.floor(((X - g.x) / g.w) * 16)] = clamp((g.y + g.h / 2 - Y) / (g.h / 2), -1, 1);
        output = rebuild(code);
      }
    },
    over(s, X, Y) {
      const { q, g, in: b } = spots(s.A);
      const on = (x, y, w, h) => X > x && X < x + w && Y > y && Y < y + h;
      return (s.step === 4 && on(b.x, b.y, q, q)) || (s.step === 5 && on(g.x, g.y, g.w, g.h));
    },
  });
})();
