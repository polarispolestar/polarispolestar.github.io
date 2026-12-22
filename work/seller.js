// What should an online seller launch in a new country? The two formulas are the ones in the paper.
(() => {
  const GOODS = [["Headphones", 0.92, 0.95], ["Phone case", 0.86, 0.9], ["Smart plug", 0.8, 0.45], ["Desk lamp", 0.72, 0.3], ["Radio kit", 0.66, 0.08]];
  const TINT = [C.cyan, C.pink, C.amber, C.green, C.violet];
  const WEIGHTS = [["Competitive price", 0.35], ["Sales speed", 0.25], ["Stock health", 0.2], ["Storage", 0.15], ["Category", 0.05]];
  const SCORES = [["Smart plug", [0.8, 0.7, 0.9, 0.6, 0.5]], ["Desk lamp", [0.6, 0.35, 0.7, 0.4, 0.6]], ["Radio kit", [0.9, 0.3, 0.5, 0.9, 0.2]]];
  let market = 0;
  let pick = 0;
  let grown = [0, 0, 0, 0, 0];
  let fresh = 0;
  let place = [0, 1, 2, 3, 4];
  const shelf = (s, x, w, name, color, full) => {
    s.text(name, x + w / 2, 14, { size: 17, color });
    for (let r = 0; r < 3; r++) {
      line(s, x, 104 + r * 80, x + w, 104 + r * 80, "#5a679c", 4);
      for (let i = 0; i < 4; i++) {
        const k = full ? pop(s.since * 2 - (r * 4 + i) * 0.08) : 0;
        const b = w / 4;
        const h = 24 + ((i * 7 + r * 13) % 5) * 7;
        if (full) card(s, x + i * b + 5, 102 + r * 80 - h * k, b - 10, h * k, { fill: TINT[(i + r * 2) % 5] + "cc", stroke: null, r: 3 });
        else s.text("?", x + i * b + b / 2, 80 + r * 80, { size: 24, color: "#5a679c" });
      }
    }
  };

  show([
    {
      title: "You sell well at home",
      text: "You have years of sales in the United States.",
      act: "Open a shop in the UK",
      after: "Empty shelves and no sales history. What should you stock first?",
      paper: "The data covers electronics sold on Amazon in both countries from 2014 to 2018.",
      draw(s, W) {
        const w = W > 400 ? 300 : 155;
        const k = s.done ? ease(s.since * 1.4) : 0;
        shelf(s, lerp(W / 2 - w / 2, 0, k), w, "United States", C.cyan, true);
        if (s.done) (s.c.globalAlpha = k), shelf(s, W - w, w, "United Kingdom", C.pink, false), (s.c.globalAlpha = 1);
      },
    },
    {
      title: "Read the pattern, change the lens",
      text: "The model reads the last 15 products and decides which ones matter for the next.",
      paper: "A small adapter changes that focus for each country. Without it, accuracy fell from 45.05% to 42.8%.",
      enter: () => (market = 0),
      tools: ["United States", "United Kingdom"].map((label, i) => ({ label, on: () => market === i, run: () => (market = i) })),
      draw(s, W) {
        const { c } = s;
        const gap = W / 15.5;
        const color = market ? C.pink : C.cyan;
        const focus = [[0.2, 0.1, 0.5, 0.1, 0.9, 0.2, 0.1, 0.3, 0.7, 0.1, 0.2, 0.9, 0.3, 1], [0.6, 0.1, 0.2, 0.9, 0.1, 0.3, 0.8, 0.1, 0.2, 0.7, 0.1, 0.3, 0.9, 0.4]][market];
        const end = gap * 14.75;
        focus.forEach((f, i) => {
          const x = gap * (i + 0.75);
          const k = ease(s.since * 1.6 - i * 0.04);
          c.strokeStyle = color;
          c.globalAlpha = f * k;
          c.lineWidth = 1 + f * 5;
          c.beginPath();
          c.moveTo(end, 210);
          c.quadraticCurveTo((x + end) / 2, 210 - (end - x) * (W > 400 ? 0.55 : 1), x, 210);
          c.stroke();
          c.globalAlpha = 1;
        });
        for (let i = 0; i < 15; i++) {
          const x = gap * (i + 0.75);
          const r = Math.min(17, gap * 0.42);
          if (i === 14) card(s, x - r, 214, r * 2, r * 2, { stroke: color, fill: "#10152a", width: 2.5, r: 4 }), s.text("?", x, 214 + r, { size: r * 1.3, color });
          else card(s, x - r, 214, r * 2, r * 2, { fill: TINT[(i * 3) % 5] + "bb", stroke: null, r: 4 });
        }
        s.text("Oldest sale", 4, 276, { align: "left", size: 14, color: C.soft, weight: 400 });
        s.text("Next", W - 4, 276, { align: "right", size: 14, color });
      },
    },
    {
      title: "Think like a seller",
      text: "Five business facts become one score. Try a product.",
      paper: "These are the weights the paper chose after testing several mixes. The products are made up.",
      enter() {
        pick = 0;
        grown = [0, 0, 0, 0, 0];
      },
      tools: SCORES.map(([label], i) => ({ label, on: () => pick === i, run: () => (pick = i) })),
      draw(s, W, dt) {
        const x0 = W > 400 ? 220 : 128;
        let total = 0;
        WEIGHTS.forEach(([name, w], i) => {
          grown[i] = near(grown[i], SCORES[pick][1][i], dt, 6);
          total += grown[i] * w;
          const y = 14 + i * 42;
          s.text(name, 0, y + 11, { align: "left", size: W > 400 ? 16 : 13, weight: 400 });
          card(s, x0, y, W - x0 - 56, 22, { fill: "#1a2140", stroke: null, r: 4 });
          card(s, x0, y, (W - x0 - 56) * grown[i], 22, { fill: TINT[i], stroke: null, r: 4 });
          s.text(`x ${w.toFixed(2)}`, W, y + 11, { align: "right", size: 14, color: C.soft, weight: 400 });
        });
        s.text("Score", W / 2 - 14, 276, { align: "right", size: 20, color: C.soft, weight: 400 });
        s.text(total.toFixed(2), W / 2, 275, { align: "left", size: 40, color: C.cyan });
      },
    },
    {
      title: "Not only the bestsellers",
      text: "Move the slider to favor products that fewer people sell.",
      paper: "We used 0.3. It cost a little accuracy, 45.05% instead of 46.2%, but suggested 27.3% of the catalog instead of 8.4%.",
      enter() {
        fresh = 0;
        place = [0, 1, 2, 3, 4];
      },
      tools: [{ label: "Novelty", value: 0, range: (v) => (fresh = v / 200) }],
      draw(s, W, dt) {
        const list = GOODS.map(([name, y, p], i) => ({ name, i, score: (1 - fresh) * y + fresh * (1 - p) }));
        [...list].sort((a, b) => b.score - a.score).forEach((g, r) => (place[g.i] = near(place[g.i], r, dt, 8)));
        s.text(`Novelty ${fresh.toFixed(2)}`, W, 10, { align: "right", size: 15, color: C.cyan });
        s.text("Top suggestions", 0, 10, { align: "left", size: 15, color: C.soft, weight: 400 });
        list.forEach((g) => {
          const y = 28 + place[g.i] * 57;
          const top = place[g.i] < 2.5;
          card(s, 0, y, W, 48, { stroke: top ? TINT[g.i] : C.line, fill: top ? TINT[g.i] + "1c" : "#10152a" });
          card(s, 12, y + 11, 26, 26, { fill: TINT[g.i], stroke: null, r: 5 });
          s.text(g.name, 52, y + 16, { align: "left", size: 16 });
          s.text(GOODS[g.i][2] > 0.8 ? "Everyone sells it" : GOODS[g.i][2] > 0.25 ? "Some sell it" : "Few sell it", 52, y + 35, { align: "left", size: 13, color: C.soft, weight: 400 });
          s.text(g.score.toFixed(2), W - 14, y + 24, { align: "right", size: 18, color: top ? C.white : C.soft });
        });
      },
    },
    {
      title: "Smaller and faster, not the most accurate",
      text: "A bigger circle is a bigger model. Ours runs without a graphics card.",
      paper: "CrossGR is more accurate at 63.0%, but it has 52 million parameters. Ours has 9.8 million.",
      draw(s, W) {
        plot(s, W, [
          { x: 1890, y: 63, r: 46, color: C.violet, at: "down", label: "CrossGR", note: "63.0%, 1,890 ms" },
          { x: 950, y: 60.8, r: 27, color: C.amber, at: "up", label: "SASRec", note: "60.8%, 950 ms" },
          { x: 487, y: 45.05, r: 20, color: C.pink, label: "CAT-SR (ours)", note: "45.05%, 487 ms" },
        ], { x: [0, 2150], y: [36, 70], xl: "Slower", yl: "More accurate" });
      },
    },
  ]);
})();
