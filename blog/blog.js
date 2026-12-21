// The stage of a blog post. Each step has a short text and a scene, and each click makes something happen.
// A post calls stage({ steps, draw, tap, drag, over }).
const C = { cyan: "#5fe7ff", pink: "#ff5fb4", amber: "#ffbf47", green: "#5dffa8", violet: "#a88bff", red: "#ff6b5e", white: "#eceffc", soft: "#a5aecd", line: "#3a4574", band: "#10152a" };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (k) => ((k = clamp(k)), k * k * (3 - 2 * k));
const pop = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2);
// Move a value towards its goal. The speed does not depend on the frame rate.
const near = (a, b, dt, speed = 7) => (calm ? b : b + (a - b) * Math.exp(-dt * speed));

function stage(post) {
  const $ = (id) => document.getElementById(id);
  const box = $("stage");
  const canvas = $("art");
  const c = canvas.getContext("2d");
  const sparks = [];
  let W, H, A;
  let step = -1;
  let done = false;
  let since = 0; // seconds since the last thing that happened
  let shake = 0;
  let last = 0;
  let seen = true;

  const api = {
    c,
    get A() { return A; },
    get step() { return step; },
    get done() { return done; },
    get since() { return calm ? 99 : since; },
    again() { since = 0; },
    say(text) { $("text").textContent = text; layout(); },
    boom(x, y, color = C.cyan, n = 26, power = 1) {
      if (calm) return;
      shake = Math.min(1, shake + 0.35 * power);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 7;
        const v = (60 + Math.random() * 300) * power;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color, r: 1.5 + Math.random() * 2.5 });
      }
      sparks.push({ x, y, ring: true, life: 1, color, r: 90 * power });
    },
    text(s, x, y, { size = 15, color = C.white, align = "center", weight = 600 } = {}) {
      c.font = `${weight} ${size}px "Segoe UI",system-ui,sans-serif`;
      c.textAlign = align;
      c.textBaseline = "middle";
      c.fillStyle = color;
      c.fillText(s, x, y);
    },
    glow(color, blur = 14) { c.shadowColor = color; c.shadowBlur = blur; },
    flat() { c.shadowBlur = 0; },
  };

  function showTools(list = []) {
    const press = () => [...$("tools").children].forEach((e, i) => list[i].on && e.setAttribute("aria-pressed", !!list[i].on()));
    $("tools").replaceChildren(
      ...list.map((t) => {
        if (t.range) {
          const l = document.createElement("label");
          const i = document.createElement("input");
          Object.assign(i, { type: "range", min: 0, max: 100, value: t.value });
          i.addEventListener("input", () => t.range(+i.value));
          l.append(t.label, i);
          return l;
        }
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = t.label;
        b.addEventListener("click", () => {
          since = 0;
          t.run(api);
          press();
        });
        return b;
      })
    );
    press();
    layout();
  }
  const dots = post.steps.map((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dot";
    b.setAttribute("aria-label", `Step ${i + 1}: ${s.title}`);
    b.addEventListener("click", () => go(i));
    $("dots").append(b);
    return b;
  });
  function label() {
    const s = post.steps[step];
    $("next").textContent = s.act && !done ? s.act : step === post.steps.length - 1 ? "Start again" : "Next";
  }
  function go(i) {
    step = i;
    done = false;
    since = 0;
    const s = post.steps[i];
    $("title").textContent = s.title;
    $("text").textContent = s.text;
    $("paper").textContent = s.paper;
    $("words").classList.remove("in");
    void $("words").offsetWidth; // start the animation again
    $("words").classList.add("in");
    $("back").disabled = i === 0;
    dots.forEach((d, n) => (n === i ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current")));
    s.enter?.(api);
    showTools(s.tools);
    label();
  }
  function next() {
    const s = post.steps[step];
    if (s.act && !done) {
      done = true;
      since = 0;
      s.run(api);
      if (s.after) api.say(s.after);
      label();
    } else go((step + 1) % post.steps.length);
  }
  $("next").addEventListener("click", next);
  $("back").addEventListener("click", () => go(Math.max(0, step - 1)));
  box.addEventListener("keydown", (e) => {
    if (e.target.matches("input")) return;
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft" && step) go(step - 1);
  });

  const at = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  let held = false;
  canvas.addEventListener("pointerdown", (e) => {
    held = true;
    post.tap?.(api, ...at(e));
  });
  canvas.addEventListener("pointermove", (e) => {
    const on = post.over?.(api, ...at(e));
    if (held) post.drag?.(api, ...at(e));
    canvas.style.cursor = on ? "pointer" : "default";
  });
  // A finger on something that can be drawn on or dragged does not scroll the page
  canvas.addEventListener("touchstart", (e) => {
    const r = canvas.getBoundingClientRect();
    const f = e.touches[0];
    if (post.drag && post.over?.(api, f.clientX - r.left, f.clientY - r.top)) e.preventDefault();
  }, { passive: false });
  for (const n of ["pointerup", "pointercancel"]) addEventListener(n, () => (held = false));

  // The free space between the text and the buttons
  function layout() {
    W = box.clientWidth;
    H = box.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) {
      canvas.width = Math.round(W * d);
      canvas.height = Math.round(H * d);
    }
    c.setTransform(d, 0, 0, d, 0, 0);
    const top = $("words").offsetTop + $("words").offsetHeight + 20;
    const w = Math.min(W - 32, 860);
    A = { x: (W - w) / 2, y: top, w, h: Math.max(120, $("deck").offsetTop - 18 - top), W, H };
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!seen || document.hidden) return;
    since += dt;
    shake = Math.max(0, shake - dt * 3);
    c.clearRect(0, 0, W, H);
    c.save();
    if (shake) c.translate((Math.random() - 0.5) * 9 * shake, (Math.random() - 0.5) * 9 * shake);
    post.draw(api, dt, now / 1000);
    c.restore();
    for (let i = sparks.length; i--; ) {
      const p = sparks[i];
      p.life -= dt * 1.7;
      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      c.globalAlpha = p.life;
      if (p.ring) {
        c.strokeStyle = p.color;
        c.lineWidth = 3 * p.life;
        c.beginPath();
        c.arc(p.x, p.y, p.r * (1 - p.life * p.life), 0, 7);
        c.stroke();
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 340 * dt;
        c.fillStyle = p.color;
        c.fillRect(p.x, p.y, p.r, p.r);
      }
      c.globalAlpha = 1;
    }
  }
  new ResizeObserver(layout).observe(box);
  new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(box);
  layout();
  go(0);
  requestAnimationFrame(frame);
}
