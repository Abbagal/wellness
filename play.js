/* Text and pictures that answer the visitor. Everything here is an extra: without it, or with reduced
   motion, every page still shows all its words and photos.
   1 headings whose letters lift   2 sentences that light up while scrolling   3 panels that open
   4 the flower with petals to touch   5 the growing timeline   6 cards that lean   8 the team strip   9 the feelings
   10 numbers that count up   11 headings that arrive word by word */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hover = matchMedia("(hover: hover)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const onScreen = (node, fn) => new IntersectionObserver(([e]) => fn(e.isIntersecting)).observe(node);

  // splits a node's text into words (and letters); screen readers get the plain sentence
  function split(node, letters) {
    const text = node.textContent;
    const show = el("span"); show.setAttribute("aria-hidden", "true");
    const bits = [];
    text.split(/\s+/).forEach((w, i) => {
      if (i) show.append(" ");
      const word = el("span", "w", letters ? "" : w);
      if (letters) for (const ch of w) { const l = el("span", "l", ch); word.append(l); bits.push(l); } else bits.push(word);
      show.append(word);
    });
    node.replaceChildren(el("span", "sr", text), show);
    return bits;
  }

  /* 1 */
  const h1 = $("h1");
  if (h1 && !reduced) {
    const letters = split(h1, true), area = h1.closest("section");
    let at = [], frame = 0, wait = 0;
    letters.forEach((l, i) => { l.style.animationDelay = i * 28 + "ms"; });
    h1.classList.add("lively");
    const measure = () => { at = letters.map((l) => { const b = l.getBoundingClientRect(); return [b.left + b.width / 2 + scrollX, b.top + b.height / 2 + scrollY]; }); };
    const lift = (x, y) => letters.forEach((l, i) => {
      const d = Math.hypot(at[i][0] - x, (at[i][1] - y) * .8), p = clamp(1 - d / 190, 0, 1);
      l.style.setProperty("--p", (p * p).toFixed(3));
    });
    const rest = () => letters.forEach((l) => l.style.setProperty("--p", 0));
    area.addEventListener("pointermove", (e) => {
      clearTimeout(wait);
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; if (!at.length) measure(); lift(e.pageX, e.pageY); });
    }, { passive: true });
    area.addEventListener("pointerleave", () => { wait = setTimeout(rest, 60); });
    addEventListener("resize", () => { at = []; });
  }

  /* 2 and 5: both follow the scroll */
  const reads = reduced ? [] : $$(".read").map((n) => ({ n, words: split(n, false) }));
  const grows = $$(".grow");
  if (!reduced && (reads.length || grows.length)) {
    let queued = false;
    const follow = () => {
      queued = false;
      const H = innerHeight;
      reads.forEach(({ n, words }) => {
        const b = n.getBoundingClientRect(), t = clamp((H * .92 - b.top) / (H * .42 + b.height * .5), 0, 1) * (words.length + 2);
        words.forEach((w, i) => { w.style.opacity = clamp(t - i, .35, 1); });
      });
      grows.forEach((g) => {
        const b = g.getBoundingClientRect(), y = clamp(H * .72 - b.top, 0, b.height);
        g.style.setProperty("--g", (y / b.height).toFixed(4));
        [...g.children].forEach((li) => li.classList.toggle("open", li.offsetTop + 20 < y));
      });
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(follow); } }, { passive: true });
    addEventListener("resize", follow);
    follow();
  } else grows.forEach((g) => { g.style.setProperty("--g", 1); [...g.children].forEach((li) => li.classList.add("open")); });

  /* 11: section headings, word by word; script.js says when they come into view */
  if (!reduced) $$("h2.arrive:not(.sr)").forEach((h) => { split(h, false).forEach((w, i) => w.style.setProperty("--i", i)); h.classList.add("words"); });

  /* 3 */
  $$(".panels").forEach((set, s) => {
    const all = $$(".panel", set);
    const open = (p) => all.forEach((o) => { o.classList.toggle("open", o === p); $("button", o).setAttribute("aria-expanded", String(o === p)); });
    all.forEach((p, i) => {
      const b = $("button", p), body = $(".panel-body", p);
      body.id = "panel-" + s + "-" + i; b.setAttribute("aria-controls", body.id);
      p.addEventListener("click", () => open(p));
      b.addEventListener("focus", () => { if (b.matches(":focus-visible")) open(p); });
      if (hover) p.addEventListener("pointerenter", () => { if (innerWidth >= 1000) open(p); });
    });
    set.classList.add("live");
    open(all[0]);
  });

  /* 4: a numbered list becomes a flower, one petal for each item */
  $$(".shops").forEach((list) => {
    const names = $$("li", list).map((li) => ($("span", li) || li).textContent), notes = $$("li", list).map((li) => ($("small", li) || {}).textContent), n = names.length;
    const word = list.dataset.word === "" ? "" : "Workshop ";
    const box = el("div", "bloom"), flower = el("div", "bloom-flower"), say = el("div", "bloom-say");
    const count = el("p", "bloom-count"), title = el("p", "bloom-title"), note = el("p", "bloom-note");
    let now = 0, timer = 0, touched = false;
    const petals = names.map((name, i) => {
      const b = el("button", "petal");
      b.type = "button"; b.setAttribute("aria-label", word + (i + 1) + ": " + name + (notes[i] ? ". " + notes[i] : ""));
      b.style.setProperty("--a", i * 360 / n + "deg");
      b.append(el("span", "", String(i + 1)));
      const pick = () => { touched = true; clearInterval(timer); show(i); };
      b.addEventListener("click", pick);
      b.addEventListener("focus", () => { if (b.matches(":focus-visible")) pick(); });
      if (hover) b.addEventListener("pointerenter", pick);
      flower.append(b);
      return b;
    });
    flower.append(el("i"));
    say.append(count, title); if (notes[0]) say.append(note);
    box.append(flower, say);
    function show(i) {
      now = i;
      petals.forEach((p, k) => p.setAttribute("aria-pressed", String(k === i)));
      note.textContent = notes[i] || "";
      count.textContent = word + (i + 1) + " of " + n;
      title.textContent = names[i];
      if (!reduced) { title.classList.remove("in"); void title.offsetWidth; title.classList.add("in"); }
    }
    list.replaceWith(box);
    show(0);
    if (!reduced) onScreen(box, (seen) => { clearInterval(timer); if (seen && !touched) timer = setInterval(() => show((now + 1) % n), 2600); });
  });

  /* 6 */
  if (hover && !reduced) $$(".tilt, .faces li").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      card.classList.add("lean");
      const b = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - b.left) / b.width - .5) * 12 + "deg");
      card.style.setProperty("--rx", (.5 - (e.clientY - b.top) / b.height) * 12 + "deg");
    });
    card.addEventListener("pointerleave", () => card.classList.remove("lean"));
  });

  /* 8: drifts by itself; rests under the mouse, and a tap stops or starts it on a phone */
  const strip = $(".strip");
  if (strip && !reduced) {
    const ul = $("ul", strip), copy = ul.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    strip.append(copy);
    strip.classList.add("moving");
    onScreen(strip, (s) => strip.classList.toggle("off", !s));
    if (!hover) strip.addEventListener("click", () => strip.classList.toggle("paused")); // on a computer it rests under the mouse
  }

  /* 9: feelings, one answer at a time; nothing is remembered */
  $$(".feels").forEach((list) => {
    const all = $$("li", list), box = el("div", "feel"), chips = el("div", "feel-chips"), card = el("div", "feel-card");
    card.setAttribute("role", "status");
    const buttons = all.map((li, i) => {
      const b = el("button", "chip", $("h3", li).textContent);
      b.type = "button";
      b.addEventListener("click", () => pick(i));
      chips.append(b);
      return b;
    });
    function pick(i) {
      buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      card.replaceChildren(...[...all[i].children].slice(1).map((n) => n.cloneNode(true)));
      if (!reduced) { card.classList.remove("in"); void card.offsetWidth; card.classList.add("in"); }
    }
    const frame = el("div", "feel-frame"), art = el("canvas", "garden");
    art.dataset.flowers = "cosmos daisy"; art.setAttribute("aria-hidden", "true");
    frame.append(card, art);
    box.append(chips, frame);
    list.replaceWith(box);
    pick(document.documentElement.classList.contains("late") ? 0 : 3);
  });

  /* 10: numbers count up when they come into view */
  if (!reduced) $$("[data-count]").forEach((n) => {
    const to = +n.textContent; let raf = 0;
    onScreen(n, (seen) => {
      cancelAnimationFrame(raf);
      if (!seen) return;
      const t0 = performance.now(), step = (t) => { const k = clamp((t - t0) / 1100, 0, 1); n.textContent = Math.max(1, Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    });
  });
})();
