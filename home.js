/* Home page only: the flower to breathe with, and the button that changes the sky.
   Nothing here is saved or sent. Without this file the page simply does not show them. */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1: one minute with the flower. Six breaths: 4 seconds in, 6 seconds out */
  const room = $(".breath");
  if (room) {
    const IN = 4000, OUT = 6000, ROUNDS = 6;
    const ring = (n, size, colour, turn, cls) => `<g class="ring ${cls}">${Array.from({ length: n }, (_, i) => `<path transform="rotate(${turn + i * 360 / n}) scale(${size})" fill="${colour}" d="M0 0C-46 -56 -50 -140 0 -206C50 -140 46 -56 0 0Z"/>`).join("")}</g>`;
    const flower = $(".breath-flower", room), word = $(".breath-word", room), button = $("button", room), first = word.textContent, start = button.textContent;
    // our own drawing, no outside text goes in here
    flower.insertAdjacentHTML("afterbegin", `<svg viewBox="-240 -240 480 480" aria-hidden="true"><circle r="228" fill="none" stroke="#fff" stroke-width="5"/><circle class="minute" pathLength="1" r="228" transform="rotate(-90)"/>${ring(10, 1, "#E98BA0", 18, "a")}${ring(10, .86, "#F2A7B5", 0, "b")}${ring(8, .68, "#F9CDD3", 22, "c")}<circle r="70" fill="#FBFCF8"/></svg>`);
    let timer = 0, running = false;
    const say = (text, open, time) => { word.textContent = text; flower.style.setProperty("--time", time + "ms"); flower.classList.toggle("open", open); };
    const stop = (text) => {
      clearTimeout(timer); running = false; room.classList.remove("on");
      say(text, false, 1500); button.textContent = text === first ? start : "Once more";
    };
    const breathe = (round) => {
      if (round === ROUNDS) return stop("Well done");
      say("Breathe in", true, IN);
      timer = setTimeout(() => { say("Breathe out", false, OUT); timer = setTimeout(() => breathe(round + 1), OUT); }, IN);
    };
    button.addEventListener("click", () => {
      if (running) return stop(first);
      running = true; button.textContent = "Stop"; say("Ready", false, 800);
      timer = setTimeout(() => { room.style.setProperty("--minute", (IN + OUT) * ROUNDS + "ms"); room.classList.add("on"); breathe(0); }, 1200);
    });
    new IntersectionObserver(([e]) => { room.classList.toggle("near", e.isIntersecting); if (!e.isIntersecting && running) stop(first); }).observe(flower);
    room.hidden = false;
  }

  /* 2: morning, day, evening, night. The page opens with the visitor's own hour; the button only changes the picture */
  const hero = $(".hero"), root = document.documentElement;
  if (hero) {
    const SKY = ["morning", "day", "evening", "night"], NAME = ["Morning", "Day", "Evening", "Night"];
    const ICON = [
      '<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 5v3.500M4.500 9.500l2 2M19.500 9.500l-2 2"/>',
      '<circle cx="12" cy="12" r="4.200"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800"/>',
      '<path d="M3 16h18M6.500 16a5.500 5.500 0 0 1 11 0M7 20h10"/>',
      '<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>'
    ];
    const button = document.createElement("button");
    button.type = "button"; button.className = "sky";
    let now = root.classList.contains("night") ? 3 : Math.max(0, SKY.findIndex((s) => root.classList.contains(s)));
    const label = () => {
      button.innerHTML = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[now]}</svg><span>${NAME[now]}</span>`;
      button.setAttribute("aria-label", "Sky: " + NAME[now] + ". Change to " + NAME[(now + 1) % 4]);
    };
    button.addEventListener("click", () => {
      if (!reduced) { // the old sky fades away over the new one
        const old = document.createElement("i");
        old.className = "old-sky"; old.style.background = getComputedStyle(hero).backgroundImage;
        hero.prepend(old); setTimeout(() => old.remove(), 1500);
      }
      root.classList.remove(...SKY, "late");
      now = (now + 1) % 4;
      root.classList.add(SKY[now]);
      label();
      dispatchEvent(new Event("skychange")); // garden.js repaints its flowers
    });
    label(); hero.append(button);
  }
})();
