/* A numbered list becomes a small living picture, a different one on each page:
   plant (Flourishing Hub), paths (CARE), lamps (SHINE), sun (RISE), mandala (Navarasa on Events).
   Which one is set by data-scene on the <ol class="shops">. Everything is drawn here: no images, no library.
   Without this file the page still shows the plain numbered list. */
(function () {
  "use strict";
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, hover = matchMedia("(hover: hover)").matches;
  const each = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const around = (deg, r, cx = 240, cy = 240) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];

  /* Every scene is drawn on a 480 x 480 sheet. spots: where the numbered buttons sit. set: what changes with the choice. */
  const SCENES = {
    /* one more leaf for each item; the last one is the flower */
    plant(n) {
      const last = n - 1, y = (i) => 402 - i * 252 / (last - 1), side = (i) => i % 2 ? -1 : 1;
      const spots = Array.from({ length: n }, (_, i) => i === last ? [240, 76] : [240 + side(i) * 78, y(i) - 26]);
      return {
        spots, hover: true,
        art: `<circle cx="240" cy="240" r="236" fill="#FBFCF8"/>
          <g class="blades">${each(14, (i) => `<path d="M${70 + i * 26} 436q${i % 2 ? 6 : -6} -18 ${i % 3 * 5 - 5} -${22 + i * 7 % 17}"/>`)}</g>
          <path d="M66 436Q240 398 414 436Q240 474 66 436Z" fill="#B98E66"/><path d="M120 432Q240 408 360 432" fill="none" stroke="#D2AC86" stroke-width="5" stroke-linecap="round"/>
          <g class="sway"><path class="stalk" pathLength="1" d="M240 426C230 350 250 300 240 240S234 130 240 96"/>
          ${each(last, (i) => `<g transform="translate(240 ${y(i)}) scale(${side(i)} 1)"><g class="part"><path d="M0 0C24 -54 92 -70 150 -52C124 -4 60 18 0 0Z" fill="${i % 3 === 1 ? "#7FAE74" : "#5F9A66"}"/><path d="M0 0C48 -16 96 -36 138 -48" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.500"/></g></g>`)}
          <g transform="translate(240 76)"><circle r="13" fill="#7FAE74"/><g class="part">${each(8, (i) => `<ellipse cy="-41" rx="18" ry="30" fill="${i % 2 ? "#C9B4EA" : "#AE94DA"}" transform="rotate(${i * 45})"/>`)}<circle r="24" fill="#F6B73C"/></g></g></g>
          <g class="fly"><g class="wings"><path d="M0 0C-6 -20 -26 -22 -24 -6C-23 4 -10 6 0 0ZM0 0C-8 4 -18 10 -12 17C-6 21 0 10 0 0Z"/><path d="M0 0C6 -20 26 -22 24 -6C23 4 10 6 0 0ZM0 0C8 4 18 10 12 17C6 21 0 10 0 0Z"/></g><path d="M0 -8V9" stroke="#1D3B2C" stroke-width="3" stroke-linecap="round"/></g>`,
        set(box, i) {
          const [x, yy] = spots[i];
          box.style.setProperty("--grow", (i + 1) / n);
          box.style.setProperty("--fx", (i === last ? 308 : x + side(i) * 48) + "px"); box.style.setProperty("--fy", yy - 44 + "px");
        }
      };
    },
    /* one student, several ways, all of them reach CARE */
    paths(n) {
      const xs = Array.from({ length: n }, (_, i) => 48 + i * 384 / (n - 1)), mid = (x) => 240 + (x - 240) * .6;
      const way = (x) => `M240 414C${mid(x)} 376 ${x} 336 ${x} 250S${mid(x)} 124 240 80`;
      return {
        spots: xs.map((x) => [x, 250]), hover: true,
        art: `${xs.map((x) => `<path class="lane" d="${way(x)}"/>`).join("")}
          ${xs.map((x) => `<g class="part"><path class="lit" pathLength="1" d="${way(x)}"/><path class="stones" d="${way(x)}"/><circle class="walker" r="10"><animateMotion dur="3s" repeatCount="indefinite" begin="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .4 1" path="${way(x)}"/></circle></g>`).join("")}
          ${[[96, 96], [388, 92], [70, 396], [408, 400], [104, 312], [374, 180], [192, 186], [288, 322]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M0 6V26" stroke="#5B8A58" stroke-width="3.500" stroke-linecap="round"/>${each(5, (k) => `<circle cy="-7" r="5.500" fill="${["#E98BA0", "#F6B73C", "#B9A2DC"][i % 3]}" transform="rotate(${k * 72})"/>`)}<circle r="4" fill="#fff"/></g>`).join("")}
          <circle class="halo" cx="240" cy="66" r="50"/><circle cx="240" cy="66" r="50" fill="#1D3B2C"/><text x="240" y="75" fill="#fff">CARE</text>
          <circle cx="240" cy="426" r="36" fill="#fff" stroke="#A93A5E" stroke-width="3"/><text x="240" y="435" fill="#1D3B2C">You</text>`,
        set(box, i) { if (!reduced) box.querySelectorAll("animateMotion")[i].beginElement(); }
      };
    },
    /* each one touched lights a lamp, and it stays lit */
    lamps(n) {
      const cols = Math.ceil(n / 2), at = Array.from({ length: n }, (_, i) => [240 + (i % cols - (cols - 1) / 2) * 142, i < cols ? 170 : 366]);
      return {
        spots: at.map(([x, y]) => [x, y + 28]), hover: true, stays: true,
        art: `<defs><radialGradient id="glow"><stop offset="0" stop-color="#FFD98A" stop-opacity=".85"/><stop offset=".45" stop-color="#F6B73C" stop-opacity=".28"/><stop offset="1" stop-color="#F6B73C" stop-opacity="0"/></radialGradient><linearGradient id="fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F08A2E"/><stop offset=".5" stop-color="#FFC94D"/><stop offset="1" stop-color="#FFF3C9"/></linearGradient></defs>
          <rect width="480" height="480" fill="#1D3B2C"/><g class="dots">${each(26, (i) => `<circle cx="${18 + i * 17.800}" cy="${32 + Math.sin(i * .75) * 9}" r="2.600"/><circle cx="${18 + i * 17.800}" cy="${452 - Math.sin(i * .75) * 9}" r="2.600"/>`)}</g>
          ${at.map(([x, y], i) => `<g transform="translate(${x} ${y})"><circle class="glow" cy="-30" r="104" fill="url(#glow)"/><g class="part"><path class="flame" style="--d:${-i * .37}s" d="M0 2C-20 -14 -13 -38 0 -66C13 -38 20 -14 0 2Z" fill="url(#fire)"/></g><path class="bowl" d="M-58 -4C-54 38 -30 58 0 58S54 38 58 -4C36 10 -36 10 -58 -4Z"/><path d="M-58 -4C-36 10 36 10 58 -4C36 -14 -36 -14 -58 -4Z" fill="#7C3517"/></g>`).join("")}`
      };
    },
    /* the sun climbs, one ray brighter each time */
    sun(n) {
      const turn = (i) => -72 + i * 144 / (n - 1);
      return {
        spots: Array.from({ length: n }, (_, i) => around(turn(i), 178, 240, 376)),
        art: `<defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6DDF3"/><stop offset="1" stop-color="#F8DDE0"/></linearGradient><linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D2"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient><radialGradient id="disc"><stop offset="0" stop-color="#FFE9A8"/><stop offset="1" stop-color="#F6A93B"/></radialGradient></defs>
          <rect width="480" height="480" fill="url(#dawn)"/><rect class="day" width="480" height="480" fill="url(#day)"/>
          <g class="climb"><g transform="translate(240 376)"><circle class="halo" r="92" fill="#FFE3A0"/>${each(n, (i) => `<g transform="rotate(${turn(i)})"><rect x="-21" y="-224" width="42" height="134" rx="21" fill="#fff" opacity=".55"/><g class="part"><rect x="-21" y="-224" width="42" height="134" rx="21" fill="#F6B73C"/></g></g>`)}<circle r="76" fill="url(#disc)"/></g></g>
          <path d="M0 372C90 330 170 336 260 366S420 392 480 352V480H0Z" fill="#8DB583"/><path d="M0 420C110 372 230 392 320 414S440 424 480 404V480H0Z" fill="#5B8A58"/>
          <g class="blades">${each(16, (i) => `<path d="M${14 + i * 30} 480q${i % 2 ? 7 : -7} -22 ${i % 3 * 6 - 6} -${30 + i * 11 % 26}"/>`)}</g>`,
        set(box, i) { box.style.setProperty("--k", i / (n - 1)); }
      };
    },
    /* the mandala turns until the chosen colour stands at the top */
    mandala(n) {
      const step = 360 / n, C = ["#E98BA0", "#F6B73C", "#A9B8A6", "#C8503F", "#EE8A3C", "#7A5A8E", "#9AA35A", "#F9D265", "#A9D3A0"];
      let turned = 0;
      return {
        spots: Array.from({ length: n }, (_, i) => around(i * step, 160)), pace: 3200,
        art: `<g class="wheel">${each(n, (i) => `<g transform="translate(240 240) rotate(${i * step})"><circle cy="-226" r="5" fill="${C[i % C.length]}" transform="rotate(${step / 2})"/><circle cy="-196" r="4" fill="#5B8A58" transform="rotate(${step / 2})"/><g class="part" style="--i:${i}"><path d="M0 -84C-64 -122 -58 -194 0 -232C58 -194 64 -122 0 -84Z" fill="${C[i % C.length]}"/><path d="M0 -98C-44 -128 -42 -184 0 -214C42 -184 44 -128 0 -98Z" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.500" stroke-dasharray="1 7" stroke-linecap="round"/></g></g>`)}</g>
          <g class="inner">${each(n * 2, (i) => `<ellipse cx="240" cy="172" rx="10" ry="20" fill="${i % 2 ? "#D8E6CD" : "#8DB583"}" transform="rotate(${i * step / 2} 240 240)"/>`)}</g>
          <circle cx="240" cy="240" r="48" fill="#FBFCF8"/><circle class="heart" cx="240" cy="240" r="36"/><g fill="#fff">${each(8, (i) => `<circle cx="240" cy="218" r="3" transform="rotate(${i * 45} 240 240)"/>`)}</g>`,
        set(box, i) {
          const want = -i * step; turned += ((want - turned) % 360 + 540) % 360 - 180; // the short way round
          box.style.setProperty("--turn", turned + "deg"); box.style.setProperty("--now", C[i % C.length]);
        }
      };
    }
  };

  document.querySelectorAll(".shops[data-scene]").forEach((list) => {
    const items = [...list.children].map((li) => ({ name: (li.querySelector("span") || li).textContent, note: (li.querySelector("small") || {}).textContent || "" })), n = items.length;
    const kind = list.dataset.scene, word = list.dataset.word === "" ? "" : "Workshop ", scene = SCENES[kind](n);
    const box = el("div", "bloom"), art = el("div", "scene " + kind), say = el("div", "bloom-say"), spots = el("div", "spots");
    const count = el("p", "bloom-count"), title = el("p", "bloom-title"), note = el("p", "bloom-note");
    art.innerHTML = `<svg viewBox="0 0 480 480" aria-hidden="true">${scene.art}</svg>`; // our own drawing, no outside text goes in here
    const parts = [...art.querySelectorAll(".part")], done = new Set();
    let now = 0, timer = 0, touched = false;
    const buttons = items.map(({ name, note: more }, i) => {
      const b = el("button", "spot"), [x, y] = scene.spots[i];
      b.type = "button"; b.setAttribute("aria-label", word + (i + 1) + ": " + name + (more ? ". " + more : ""));
      b.style.left = x / 4.8 + "%"; b.style.top = y / 4.8 + "%"; b.append(el("span", "", String(i + 1)));
      const pick = () => { touched = true; clearInterval(timer); if (now !== i) show(i); };
      b.addEventListener("click", pick);
      b.addEventListener("focus", () => { if (b.matches(":focus-visible")) pick(); });
      if (hover && scene.hover) b.addEventListener("pointerenter", pick);
      spots.append(b);
      return b;
    });
    say.append(count, title); if (items[0].note) say.append(note);
    art.append(spots); box.append(art, say);
    function show(i) {
      now = i; done.add(i);
      buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      parts.forEach((p, k) => { p.classList.toggle("on", scene.stays ? done.has(k) : k <= i); p.classList.toggle("at", k === i); });
      if (scene.set) scene.set(art, i);
      count.textContent = word + (i + 1) + " of " + n; title.textContent = items[i].name; note.textContent = items[i].note;
      if (!reduced) [title, note].forEach((t) => { t.classList.remove("in"); void t.offsetWidth; t.classList.add("in"); });
    }
    list.replaceWith(box);
    show(0);
    // plays through once when it comes into view, then rests; a touch hands it to the visitor
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      art.classList.toggle("live", e.isIntersecting); if (e.isIntersecting) art.classList.add("seen");
      if (reduced || touched || !e.isIntersecting) return;
      done.clear(); show(0);
      timer = setInterval(() => { if (now < n - 1) show(now + 1); else clearInterval(timer); }, scene.pace || 2600);
    }, { threshold: .3 }).observe(box);
  });
})();
