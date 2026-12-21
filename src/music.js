// Quiet music made in the browser: a tanpura drone, a plucked melody in the raga Mohanam and a soft drum.
// Nothing is downloaded, and nothing plays until the visitor presses the Music button.
const SA = 146.83;
const BEAT = 0.36;
const STEP = { S: 0, R: 2, G: 4, P: 7, D: 9, s: 12, r: 14, g: 16, p: 19, d: -3, q: -5 };
// One letter for each half beat. A dot is a rest, and a dash holds the note.
const LINES = ["S.R.G-P-G.R.S---", "G.P.D-s-D.P.G---", "s-r-s.D.P.D.P-G-", "R.G.P-G-R-S-d-S-", "G-P-D.s.r-s-D-P-", "g-r-s.D.s.r.s---", "D.P.G.R.G-P-G-R-", "S-d-q.d.S-R-S---"];

export function makeMusic() {
  let ctx, out, wet, timer, next, count;
  function build() {
    ctx = new AudioContext();
    out = ctx.createGain();
    out.gain.value = 0;
    out.connect(ctx.destination);
    // A hall: noise that dies away
    const hall = ctx.createConvolver();
    const n = ctx.sampleRate * 2.6;
    const b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) for (let i = 0, d = b.getChannelData(c); i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
    hall.buffer = b;
    wet = ctx.createGain();
    wet.gain.value = 0.28;
    wet.connect(hall).connect(out);
  }
  function tone(freq, t, { type = "sawtooth", vol, len, cut, end = cut * 0.25, from = freq, rise = 0.006 }) {
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.09);
    f.type = "lowpass";
    f.frequency.setValueAtTime(cut, t);
    f.frequency.exponentialRampToValueAtTime(end, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + rise);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(f).connect(g);
    g.connect(out);
    g.connect(wet);
    o.start(t);
    o.stop(t + len + 0.05);
  }
  function half(i, t) {
    const drone = [[0, 0.75], [4, 1], [8, 1], [12, 0.5]].find(([k]) => k === i % 16);
    if (drone) tone(SA * drone[1], t, { vol: 0.05, len: 4.2, cut: 1500, end: 500, rise: 0.05 });
    const line = LINES[Math.floor(i / 16) % LINES.length];
    const c = line[i % 16];
    if (i >= 16 && c !== "." && c !== "-") {
      let len = 1;
      while (line[(i % 16) + len] === "-") len++;
      const freq = SA * 2 * 2 ** (STEP[c] / 12);
      tone(freq, t, { vol: 0.12, len: 0.9 + len * 0.3, cut: 2600, end: 380, from: freq * (len > 1 ? 0.944 : 1) });
    }
    if (i >= 32) {
      const k = i % 16;
      if ([0, 6, 8, 14].includes(k)) tone(73, t, { type: "sine", vol: k ? 0.16 : 0.24, len: 0.42, cut: 600, from: 116 });
      if ([3, 4, 10, 12, 13].includes(k)) tone(294, t, { type: "triangle", vol: 0.035, len: 0.13, cut: 1800, from: 310 });
    }
  }
  function tick() {
    while (next < ctx.currentTime + 0.5) {
      half(count++, next);
      next += BEAT;
    }
  }
  function set(on) {
    if (on && !ctx) build();
    if (!ctx) return;
    clearInterval(timer);
    out.gain.cancelScheduledValues(ctx.currentTime);
    if (on) {
      ctx.resume();
      next = ctx.currentTime + 0.1;
      count = 0;
      out.gain.setTargetAtTime(1.5, ctx.currentTime, 0.6);
      tick();
      timer = setInterval(tick, 120);
    } else out.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
  }
  return { set, level: () => (ctx ? [ctx.state, out.gain.value, count] : null) };
}
