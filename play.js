/* Text and pictures that answer the visitor. Everything here is an extra: without it, or with reduced
   motion, every page still shows all its words and photos.
   1 headings whose letters lift   2 sentences that light up while scrolling   3 panels that open
   4 the flower with petals to touch   5 the growing timeline   6 cards that lean   8 the home page tree
   9 the two messages   10 numbers that count up
   11 headings that arrive word by word */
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
    letters.forEach((l, i) => { l.style.animationDelay = i * 45 + "ms"; });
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
      card.style.setProperty("--ry", ((e.clientX - b.left) / b.width - .5) * 5 + "deg");
      card.style.setProperty("--rx", (.5 - (e.clientY - b.top) / b.height) * 5 + "deg");
    });
    card.addEventListener("pointerleave", () => card.classList.remove("lean"));
  });

  /* 9: the messages turn by themselves until someone takes over */
  $$(".quotes").forEach((track) => {
    const all = $$(".quote", track), dots = el("div", "dots"); let at = 0, timer = 0, taken = reduced;
    const mark = () => { at = clamp(Math.round(track.scrollLeft / track.clientWidth), 0, all.length - 1); buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === at))); };
    const go = (i) => track.scrollTo({ left: (i % all.length) * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
    const stop = () => { taken = true; clearInterval(timer); };
    const buttons = all.map((q, i) => { const b = el("button", "dot"); b.type = "button"; b.setAttribute("aria-label", "Message " + (i + 1) + ": " + $("b", q).textContent); b.addEventListener("click", () => { stop(); go(i); }); dots.append(b); return b; });
    track.after(dots); track.addEventListener("scroll", mark, { passive: true }); mark();
    ["pointerdown", "pointerenter", "focus", "wheel", "touchstart"].forEach((n) => track.addEventListener(n, stop, { passive: true }));
    onScreen(track, (seen) => { clearInterval(timer); if (seen && !taken) timer = setInterval(() => go(at + 1), 7000); });
  });

  /* 8: the tree on the home page. Branches are drawn from box to box and follow the scroll, down and up */
  const tree = $(".tree");
  if (tree) {
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true"); tree.prepend(svg); tree.classList.add("alive");
    const root = $(".root", tree), others = $(".others", tree), sets = $$(".leaves", tree).map((u) => $$(".leaf", u));
    let limbs = [], queued = false;
    const draw = () => {
      const T = tree.getBoundingClientRect();
      const box = (n) => { let x = n.offsetLeft, y = n.offsetTop; return { x, y, w: n.offsetWidth, h: n.offsetHeight, cx: x + n.offsetWidth / 2 }; };
      svg.setAttribute("viewBox", "0 0 " + T.width + " " + T.height); svg.replaceChildren(); limbs = [];
      const limb = (d, y0, y1, node, cls) => {
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", d); p.setAttribute("pathLength", "1"); if (cls) p.setAttribute("class", cls);
        svg.append(p); limbs.push({ p, y0, y1, node });
      };
      const R = box(root), O = box(others), a = sets[0].map(box), b = sets[1].map(box), rb = R.y + R.h;
      if (a[0].y === a[4].y) {
        const curve = (x, y, B) => { const m = (y + B.y) / 2; return `M${x} ${y}C${x} ${m + 14} ${B.cx} ${m - 14} ${B.cx} ${B.y + 4}`; };
        a.forEach((B, i) => limb(curve(R.cx, rb, B), rb, B.y, sets[0][i]));
        const gap = (a[2].x + a[2].w + a[3].x) / 2, low = a[2].y + a[2].h;
        limb(`M${R.cx} ${rb}C${R.cx} ${rb + 46} ${gap} ${rb + 30} ${gap} ${a[2].y}V${low}C${gap} ${low + 30} ${O.cx} ${O.y - 30} ${O.cx} ${O.y + 4}`, rb, O.y, others);
        b.forEach((B, i) => limb(curve(O.cx, O.y + O.h, B), O.y + O.h, B.y, sets[1][i], "bloomy"));
      } else {
        const x = 12, twig = (B) => { const y = B.y + 44; return `M${x} ${y - 34}C${x} ${y} ${x + 8} ${y} ${B.x + 4} ${y}`; };
        const end = (B) => B.y + 20;
        limb(`M${x} ${rb - 8}V${end(O)}`, rb, end(O));
        limb(`M${x} ${end(O)}V${b[3].y + 14}`, end(O), b[3].y + 14, null, "bloomy");
        a.forEach((B, i) => limb(twig(B), B.y + 10, B.y + 70, sets[0][i]));
        limb(`M${x} ${end(O)}H${O.x + 4}`, O.y, O.y + 20, others);
        b.forEach((B, i) => limb(twig(B), B.y + 10, B.y + 70, sets[1][i], "bloomy"));
      }
      grow();
    };
    const grow = () => {
      queued = false;
      const y = reduced ? 1e9 : innerHeight * .8 - tree.getBoundingClientRect().top;
      limbs.forEach(({ p, y0, y1, node }) => {
        const t = clamp((y - y0) / (y1 - y0 + 30), 0, 1);
        p.style.strokeDashoffset = 1 - t; p.style.opacity = t ? 1 : 0;
        if (node) node.classList.toggle("on", t > .92);
      });
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(grow); } }, { passive: true });
    new ResizeObserver(draw).observe(tree);
    document.fonts.ready.then(draw);
  }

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
