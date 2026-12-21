// The opening: the name lights up in the middle, letter by letter, and then the city wakes up behind it.
// A click or a key skips it. It does not run when a story link is opened or when the visitor prefers less motion.
(() => {
  const city = document.getElementById("city");
  const name = city.querySelector("h1");
  const text = name.textContent;
  const lights = ["#5fe7ff", "#ff5fb4", "#ffbf47", "#5dffa8", "#a88bff"];
  name.setAttribute("aria-label", text);
  name.replaceChildren(
    ...[...text].map((letter, i) => {
      const s = document.createElement("span");
      s.setAttribute("aria-hidden", "true");
      s.className = letter === " " ? "gap" : "letter";
      s.textContent = letter === " " ? "\u00a0" : letter;
      s.style.setProperty("--light", lights[i % lights.length]);
      return s;
    })
  );
  if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const letters = [...name.querySelectorAll(".letter")];
  const road = document.createElement("div");
  road.className = "road";
  road.setAttribute("aria-hidden", "true");
  road.innerHTML = '<i class="done"></i><i class="cab"></i>';
  city.append(road);
  city.classList.add("loading");

  let lit = 0;
  const timer = setInterval(() => {
    if (lit < letters.length) {
      letters[lit++].classList.add("on");
      road.style.setProperty("--k", lit / letters.length);
    } else if (city.dataset.ready || document.body.classList.contains("flat") || ++lit > letters.length + 30) {
      clearInterval(timer);
      setTimeout(finish, 450);
    }
  }, 150);

  function finish() {
    clearInterval(timer);
    removeEventListener("pointerdown", finish);
    removeEventListener("keydown", finish);
    city.classList.remove("loading");
    setTimeout(() => road.remove(), 500);
  }
  addEventListener("pointerdown", finish);
  addEventListener("keydown", finish);
})();
