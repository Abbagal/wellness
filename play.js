/* Text and pictures that answer the visitor. Everything here is an extra: without it, or with reduced
   motion, every page still shows all its words and photos.
   1 headings whose letters lift   2 sentences that light up while scrolling   3 panels that open
   5 the growing timeline   6 cards that lean   8 the home page tree
   9 numbers that count up   10 headings that arrive word by word */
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
    // Spans inside the text (a line in handwriting, say) are kept; only their words are split.
    const cut = (from, to) => from.childNodes.forEach((c) => {
      if (c.nodeType === 1) { const same = c.cloneNode(false); to.append(same); cut(c, same); return; }
      c.textContent.split(/[ \n\t]+/).forEach((w, i) => {
        if (i) to.append(" ");
        if (!w) return;
        const word = el("span", "w", letters ? "" : w);
        if (letters) for (const ch of w) { const l = el("span", "l", ch); word.append(l); bits.push(l); } else bits.push(word);
        to.append(word);
      });
    });
    cut(node, show);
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

  /* 10: section headings, word by word; script.js says when they come into view */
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

  /* 6 */
  if (hover && !reduced) $$(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      card.classList.add("lean");
      const b = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - b.left) / b.width - .5) * 12 + "deg");
      card.style.setProperty("--rx", (.5 - (e.clientY - b.top) / b.height) * 12 + "deg");
    });
    card.addEventListener("pointerleave", () => card.classList.remove("lean"));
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

  /* 9: numbers count up when they come into view */
  if (!reduced) $$("[data-count]").forEach((n) => {
    const to = parseInt(n.textContent, 10), plus = n.textContent.replace(/\d/g, ""); let raf = 0;
    onScreen(n, (seen) => {
      cancelAnimationFrame(raf);
      if (!seen) return;
      const t0 = performance.now(), step = (t) => { const k = clamp((t - t0) / 1100, 0, 1); n.textContent = Math.max(1, Math.round(to * (1 - (1 - k) ** 3))) + plus; if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    });
  });
})();
