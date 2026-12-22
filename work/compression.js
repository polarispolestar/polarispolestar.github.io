// Can neural networks shrink text? The Huffman code, the letter guesses and the arithmetic code are all worked out here.
(() => {
  const WORD = "BANANA BANDANA";
  const count = {};
  for (const l of WORD) count[l] = (count[l] ?? 0) + 1;
  const letters = Object.keys(count).sort((a, b) => count[b] - count[a]);
  const codes = {};
  let nodes = letters.map((l) => ({ n: count[l], l }));
  while (nodes.length > 1) {
    nodes.sort((a, b) => a.n - b.n);
    const [a, b] = nodes.splice(0, 2);
    nodes.push({ n: a.n + b.n, a, b });
  }
  (function give(node, code) {
    if (node.l) codes[node.l] = code;
    else give(node.a, code + "1"), give(node.b, code + "0");
  })(nodes[0], "");
  const small = [...WORD].reduce((t, l) => t + codes[l].length, 0);
  const TINT = [C.cyan, C.pink, C.amber, C.green, C.violet];
  const tint = Object.fromEntries(letters.map((l, i) => [l, TINT[i % 5]]));
  const name = (l) => (l === " " ? "space" : l);

  // A tiny model: which letter followed the last two letters in these lines?
  const BOOK = "the cat sat on the mat. the dog sat on the log. the cat ran to the dog. then the man sat on the mat. ";
  const TEXT = "the cat sat on the mat";
  const guess = (i) => {
    const seen = {};
    const past = TEXT.slice(i - 2, i);
    for (let j = 2; j < BOOK.length; j++) if (BOOK.slice(j - 2, j) === past) seen[BOOK[j]] = (seen[BOOK[j]] ?? 0) + 1;
    const sum = Object.values(seen).reduce((a, b) => a + b);
    return Object.entries(seen).map(([l, n]) => [l, n / sum]).sort((a, b) => b[1] - a[1]);
  };
  let pos = 5;
  let bits = 0;

  const ODDS = [["A", 0.6, C.cyan], ["B", 0.3, C.pink], ["C", 0.1, C.amber]];
  let zones = [[0, 1]];
  let said = "";

  show([
    {
      title: "Every letter costs eight bits",
      text: "On a computer, a plain letter takes eight ones and zeros. Common or rare, it costs the same.",
      act: "Count the letters",
      after: "A appears six times. D appears once. So why pay the same for both?",
      paper: "Classic compression starts here, by counting.",
      draw(s, W) {
        const g = Math.min(44, W / WORD.length);
        [...WORD].forEach((l, i) => {
          const x = W / 2 + (i - WORD.length / 2 + 0.5) * g;
          if (l !== " ") s.text(l, x, 26, { size: g * 0.8, color: s.done ? tint[l] : C.white });
        });
        letters.forEach((l, i) => {
          const x = W / 2 + (i - (letters.length - 1) / 2) * Math.min(110, W / letters.length);
          const k = s.done ? ease(s.since * 1.6 - i * 0.2) : 0;
          const h = count[l] * 30 * k;
          card(s, x - 22, 280 - h, 44, Math.max(2, h), { fill: tint[l], stroke: null, r: 4 });
          s.text(name(l), x, 300, { size: 16, color: C.soft });
          if (k > 0.9) s.text(count[l], x, 266 - h, { size: 17 });
        });
      },
    },
    {
      title: "Give common letters short codes",
      text: `${WORD.length} letters, ${WORD.length * 8} bits.`,
      act: "Hand out new codes",
      after: `Now it takes ${small} bits instead of ${WORD.length * 8}, and nothing is lost.`,
      paper: "This is Huffman coding. Our simplest method pairs it with a neural network that shrinks the text first.",
      run: (s) => bang(s, board.W / 2, 160, C.cyan, 34),
      draw(s, W) {
        const row = 50;
        const left = W > 400 ? 190 : 0;
        letters.forEach((l, i) => {
          const y = 18 + i * row;
          s.text(name(l), left + 40, y + 12, { size: l === " " ? 15 : 24, color: tint[l] });
          const code = s.done ? codes[l] : (l.charCodeAt(0) + 256).toString(2).slice(1);
          const q = Math.min(34, (W - 90) / 8);
          for (let j = 0; j < 8; j++) {
            const k = s.done ? (j < code.length ? 1 : 1 - ease(s.since * 2.4 - (8 - j) * 0.08)) : 1;
            if (k <= 0) continue;
            s.c.globalAlpha = k;
            card(s, left + 84 + j * q, y - 4, q - 5, 32, { stroke: null, fill: j < code.length ? tint[l] + "33" : "#1a2140", r: 4 });
            if (j < code.length) s.text(code[j], left + 84 + j * q + (q - 5) / 2, y + 12, { size: 17 });
            s.c.globalAlpha = 1;
          }
        });
        const total = s.done ? Math.round(lerp(WORD.length * 8, small, ease(s.since * 1.2))) : WORD.length * 8;
        s.text(`${total} bits`, W / 2, 292, { size: 28, color: s.done ? C.green : C.soft });
      },
    },
    {
      title: "A network can guess what is next",
      text: "If you can guess the next letter, you hardly need to store it.",
      paper: "Our best method used a Transformer to make these guesses. This page uses a tiny letter counter, but the idea is the same.",
      enter() {
        pos = 5;
        bits = 0;
      },
      tools: [{
        label: "Show the next letter",
        run(s) {
          if (pos >= TEXT.length) {
            pos = 5;
            bits = 0;
            return s.say("If you can guess the next letter, you hardly need to store it.");
          }
          const cost = -Math.log2(guess(pos).find(([l]) => l === TEXT[pos])[1]);
          bits += cost;
          pos++;
          s.say(pos === TEXT.length ? `Done. ${pos - 5} letters for ${bits.toFixed(1)} bits, instead of ${(pos - 5) * 8}.` : cost < 0.1 ? "It was sure, and it was right. That letter was free." : `Not so sure. That letter cost ${cost.toFixed(1)} bits.`);
        },
      }],
      draw(s, W) {
        const size = W > 400 ? 34 : 24;
        s.text(TEXT.slice(0, pos).replace(/ /g, "\u00a0") + (pos < TEXT.length ? "_" : ""), W / 2, 30, { size });
        if (pos < TEXT.length) guess(pos).slice(0, 4).forEach(([l, p], i) => {
          const y = 76 + i * 46;
          const x1 = W - 170;
          s.text(l === " " ? "space" : l, 50, y + 15, { size: 20, color: TINT[i] });
          card(s, 92, y, x1, 30, { fill: "#1a2140", stroke: null, r: 4 });
          card(s, 92, y, Math.max(4, x1 * p * ease(s.since * 3)), 30, { fill: TINT[i], stroke: null, r: 4 });
          s.text(`${Math.round(p * 100)}%`, W, y + 15, { align: "right", size: 17 });
        });
        s.text(`${bits.toFixed(1)} bits used, ${(pos - 5) * 8} without guessing`, W / 2, 290, { size: 17, color: C.green });
      },
    },
    {
      title: "Hide a message in one number",
      text: "Add a letter. The space gets cut to match how likely that letter is.",
      paper: "This is arithmetic coding. A likely letter keeps a wide slice, so it needs fewer bits.",
      enter() {
        zones = [[0, 1]];
        said = "";
      },
      tools: [
        ...ODDS.map(([l, p], i) => ({
          label: `${l} (${p * 100}%)`,
          run(s) {
            if (said.length > 3) return s.say("Start over to write another message.");
            const [a, b] = zones.at(-1);
            const before = ODDS.slice(0, i).reduce((t, o) => t + o[1], 0);
            zones.push([a + (b - a) * before, a + (b - a) * (before + p)]);
            said += l;
            s.say(`“${said}” is now any number between ${zones.at(-1)[0].toFixed(4)} and ${zones.at(-1)[1].toFixed(4)}.`);
          },
        })),
        { label: "Start over", run(s) { zones = [[0, 1]]; said = ""; s.say("Add a letter. The space gets cut to match how likely that letter is."); } },
      ],
      draw(s, W) {
        zones.forEach(([a, b], r) => {
          const y = 10 + r * 62;
          const k = r === zones.length - 1 && r ? ease(s.since * 2.5) : 1;
          const prev = zones[r - 1];
          const x0 = prev ? ((a - prev[0]) / (prev[1] - prev[0])) * W : 0;
          const x1 = prev ? ((b - prev[0]) / (prev[1] - prev[0])) * W : W;
          const L = lerp(x0, 0, k);
          const R = lerp(x1, W, k);
          if (prev) {
            s.c.fillStyle = "#5fe7ff14";
            s.c.beginPath();
            s.c.moveTo(x0, y - 26);
            s.c.lineTo(x1, y - 26);
            s.c.lineTo(R, y);
            s.c.lineTo(L, y);
            s.c.fill();
          }
          let x = L;
          ODDS.forEach(([l, p, color]) => {
            const w = (R - L) * p;
            const on = said[r] === l;
            card(s, x, y, w - 2, 36, { fill: color + (on ? "aa" : "2a"), stroke: on ? C.white : color, r: 4 });
            if (w > 14) s.text(l, x + w / 2, y + 18, { size: 17 });
            x += w;
          });
        });
      },
    },
    {
      title: "The smallest file took the longest",
      text: "Size after compression, and the time it took. Lower and further left is better.",
      paper: "The Transformer shrank the text to 35% of its size, but took 3.5 seconds. The fastest method took 1.2 seconds and reached 42%.",
      draw(s, W) {
        plot(s, W, [
          { x: 1.2, y: 42, r: 13, color: C.cyan, label: "Autoencoder", note: "42%, 1.2 s" },
          { x: 1.8, y: 40, r: 13, color: C.violet, label: "PCA + VAE", note: "40%, 1.8 s" },
          { x: 2.8, y: 36, r: 13, color: C.amber, at: "left", label: "Pre-trained", note: "36%, 2.8 s" },
          { x: 3.5, y: 35, r: 17, color: C.pink, at: "down", label: "Transformer", note: "35%, 3.5 s" },
        ], { x: [0.6, 4], y: [30, 44], xl: "Slower", yl: "Bigger file" });
      },
    },
  ]);
})();
