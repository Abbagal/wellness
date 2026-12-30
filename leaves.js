/* In the shade of a peepal tree. Everything is drawn here by code: no pictures, no libraries.
   1 the shade: soft leaf shadows and spots of sun behind the whole page, swaying slowly
   2 the branches: peepal leaves at the top of every page and at the edge of some sections. They tremble even
     in still air, as peepal leaves do, and more when the pointer or a finger passes; a touch lets one leaf go.
   With reduced motion both are still pictures. */
(function () {
  "use strict";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, TAU = Math.PI * 2;
  const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const mix = (a, b, t) => a + (b - a) * t;
  const page = [...location.pathname].reduce((n, ch) => n + ch.charCodeAt(0) * 37, 101); // every page has its own branches
  // old leaves are deep green, young ones light, the youngest copper
  const TONES = [["#3F7A4D", "#4F8C5B", "#A9CBA6"], ["#5B975F", "#6EA86F", "#C2DDB8"], ["#86B377", "#9AC389", "#DCECCB"], ["#C9917C", "#D8A690", "#F2DACD"]];

  // one half of a peepal leaf: heart-shaped at the stalk, broad, with a long thin tip. It hangs from 0,0 downwards
  function half(c, s) {
    c.moveTo(0, .05); c.bezierCurveTo(s * .08, -.07, s * .34, -.08, s * .43, .16); c.bezierCurveTo(s * .5, .4, s * .2, .62, s * .075, .8); c.bezierCurveTo(s * .035, .88, s * .02, 1, 0, 1.2);
  }
  function leaf(c, size, tone) {
    c.save(); c.scale(size, size);
    if (typeof tone === "string") { c.fillStyle = tone; c.beginPath(); half(c, 1); half(c, -1); c.fill(); c.restore(); return; }
    c.fillStyle = tone[0]; c.beginPath(); half(c, 1); c.closePath(); c.fill();
    c.fillStyle = tone[1]; c.beginPath(); half(c, -1); c.closePath(); c.fill();
    c.strokeStyle = tone[2]; c.lineCap = "round"; c.lineWidth = .013;
    c.beginPath(); c.moveTo(0, .04); c.lineTo(0, 1.02); c.stroke();
    c.lineWidth = .007; c.beginPath();
    for (const s of [1, -1]) for (let i = 0; i < 6; i++) { const y = .1 + i * .11, w = [.33, .37, .33, .24, .14, .08][i]; c.moveTo(0, y); c.quadraticCurveTo(s * w * .6, y + .03, s * w, y - .05 + i * .012); }
    c.stroke(); c.restore();
  }

  // a branch is a curve with leaves on both sides, big ones first; returns the leaves and the twig
  function branch(r, x, y, angle, length, size) {
    const bend = mix(.25, .6, r()) * (Math.cos(angle) > 0 ? 1 : -1), pts = [], leaves = [], n = Math.max(5, Math.round(length / (size * .46)));
    let px = x, py = y, a = angle;
    for (let i = 0; i <= 30; i++) { pts.push([px, py]); a += bend / 30; px += Math.cos(a) * length / 30; py += Math.sin(a) * length / 30; }
    for (let i = 1; i <= n; i++) {
      const t = i / n, p = pts[Math.round(mix(3, 30, t))], side = i === n ? 0 : i % 2 ? 1 : -1;
      const tone = t > .93 ? 3 : t > .72 ? 2 : r() < .45 ? 0 : 1;
      leaves.push({ x: p[0], y: p[1], stalk: size * mix(.2, .36, r()), a: side * mix(.3, 1, r()) + (r() - .5) * .3, size: size * mix(1.08, .5, t * t) * mix(.85, 1.1, r()), tone, p: r() * TAU, f: mix(.7, 1.3, r()), stir: 0 });
    }
    return { pts, leaves, size };
  }
  function twig(c, b, colour, width) {
    c.strokeStyle = colour; c.lineCap = "round";
    for (let i = 1; i < b.pts.length; i++) { c.lineWidth = Math.max(.8, width * (1 - i / b.pts.length * .8)); c.beginPath(); c.moveTo(...b.pts[i - 1]); c.lineTo(...b.pts[i]); c.stroke(); }
  }

  /* 1 */
  const shade = document.createElement("div");
  shade.className = "shade"; shade.setAttribute("aria-hidden", "true");
  [[1, 0, 2.5, 1], [0, 0, .6, .8], [1, 1, 3.7, .9], [0, 1, -.6, 1]].forEach(([right, low, angle, scale], i) => {
    const sharp = document.createElement("canvas"), r = random(page * 7 + i * 389), S = 640, x = sharp.getContext("2d");
    sharp.width = sharp.height = S;
    const ox = right ? S * .96 : S * .04, oy = low ? S * .9 : S * .06;
    for (let k = 0; k < 4; k++) {
      const b = branch(r, ox, oy, angle + (k - 1.5) * .34, S * mix(.55, .85, r()) * scale, 84);
      twig(x, b, "#3E6B4A", 7);
      b.leaves.forEach((l) => { x.save(); x.translate(l.x, l.y); x.rotate(l.a); x.translate(0, l.stalk * .6); leaf(x, l.size, "#3E6B4A"); x.restore(); });
    }
    x.globalCompositeOperation = "destination-out"; // where the sun gets through
    for (let k = 0; k < 16; k++) { x.globalAlpha = mix(.4, .9, r()); x.beginPath(); x.arc(r() * S, r() * S, mix(8, 26, r()), 0, TAU); x.fill(); }
    // softened once, by shrinking and growing it again: a live blur would be heavy for phones
    let soft = sharp;
    for (const size of [320, 160, 80, i % 3 ? 34 : 46, 80, 160, 320]) { const o = document.createElement("canvas"), y = o.getContext("2d"); o.width = o.height = size; y.imageSmoothingQuality = "high"; y.drawImage(soft, 0, 0, size, size); soft = o; }
    soft.className = "s" + (i + 1); shade.append(soft);
  });
  document.body.prepend(shade);

  /* 2 */
  function grow(area, number, first) {
    const canvas = document.createElement("canvas"), c = canvas.getContext("2d");
    canvas.className = first ? "branches" : "branches side" + (number % 2 ? "" : " left"); canvas.setAttribute("aria-hidden", "true");
    area.prepend(canvas);
    let W = 0, H = 0, k = 1, all = [], loose = [], raf = 0, seen = false, odd = 0, active = 0, last = 0;
    const cache = new Map();
    // each size and colour of leaf is drawn once and reused
    function stamp(l) {
      const key = l.tone + "-" + Math.round(l.size / 6);
      if (!cache.has(key)) { const s = Math.round(l.size / 6) * 6, o = document.createElement("canvas"), x = o.getContext("2d"); o.width = s * 1.1 * k; o.height = s * 1.36 * k; x.scale(k, k); x.translate(s * .55, s * .1); leaf(x, s, TONES[l.tone]); cache.set(key, { o, s }); }
      return cache.get(key);
    }
    function put(l, x, y, a, squash) { const { o, s } = stamp(l); c.save(); c.translate(x, y); c.rotate(a); c.scale(squash, 1); c.drawImage(o, -s * .55, -s * .1, s * 1.1, s * 1.36); c.restore(); }

    function build() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === W && h === H)) return;
      W = w; H = h; k = Math.min(devicePixelRatio || 1, 2); canvas.width = W * k; canvas.height = H * k; cache.clear();
      const r = random(page * 13 + number * 977);
      if (first) {
        const small = W < 700, s = small ? 62 : Math.min(112, 62 + W / 28), words = document.createRange(); words.selectNodeContents(area.querySelector("h1"));
        const free = (W - words.getBoundingClientRect().width) / 2, reach = small ? W * .62 : Math.min(W * .27, free * .92); // the branches stop short of the heading
        all = [branch(r, W + 12, H * .02, 2.72, reach * 1.18, s), branch(r, W + 12, H * (small ? .16 : .2), 2.5, reach * (small ? .6 : .8), s * .86), branch(r, -12, H * .0, .5, reach * (small ? .62 : .95), s * .86)];
        if (!small) all.push(branch(r, -12, H * .3, .7, reach * .5, s * .72));
      } else { // these stand at the outer edge, right or left
        const s = Math.min(78, W * .3), right = number % 2;
        all = [branch(r, right ? W + 8 : -8, H * .05, right ? 2.55 : .6, W * .9, s), branch(r, right ? W + 8 : -8, H * .34, right ? 2.3 : .85, W * .55, s * .85)];
      }
      draw(0);
    }
    function draw(t) {
      c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H);
      const gust = still ? 0 : Math.sin(t * .37) * .5 + Math.sin(t * .23 + 1.7) * .5; // the slow wind
      all.forEach((b, i) => {
        c.save(); c.translate(...b.pts[0]); c.rotate(gust * .018 + Math.sin(t * .5 + i * 2) * .008 * (still ? 0 : 1)); c.translate(-b.pts[0][0], -b.pts[0][1]);
        twig(c, b, "#8A9A78", b.size * .06);
        for (const l of b.leaves) {
          
          const shake = still ? 0 : gust * .09 + Math.sin(t * 1.5 * l.f + l.p) * .045 + Math.sin(t * 8 * l.f + l.p) * (.012 + l.stir * .16);
          const a = l.a + shake, ex = l.x - Math.sin(a * .7) * l.stalk, ey = l.y + Math.cos(a * .7) * l.stalk;
          c.strokeStyle = "#9DAF87"; c.lineWidth = Math.max(1, l.size * .018); c.beginPath(); c.moveTo(l.x, l.y); c.lineTo(ex, ey); c.stroke();
          put(l, ex, ey, a, still ? .96 : .93 + .07 * Math.sin(t * 1.1 * l.f + l.p * 2));
        }
        c.restore();
      });
      for (const q of loose) { c.globalAlpha = Math.min(1, q.life); put(q.l, q.x + Math.sin(q.t * 1.5) * 34, q.y, Math.sin(q.t * 1.5 + 1) * .7, .55 + .45 * Math.cos(q.t * 1.9)); }
      c.globalAlpha = 1;
    }
    function step(now) {
      raf = seen ? requestAnimationFrame(step) : 0;
      if (now - active > 1500 && !loose.length && (odd++ & 1)) return; // half the frames when nobody is near
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      for (const b of all) for (const l of b.leaves) l.stir *= 1 - dt * 1.3;
      loose = loose.filter((q) => { q.t += dt; q.y += dt * 58; if (q.y > H - 120) q.life -= dt * 1.4; return q.life > 0; });
      draw(now / 1000);
    }
    if (!still) {
      const near = (e, reach, fn) => { const o = canvas.getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top; active = performance.now(); for (const b of all) for (const l of b.leaves) { const d = Math.hypot(l.x - x, l.y + l.size * .6 - y); if (d < reach) fn(l, 1 - d / reach, b); } };
      area.addEventListener("pointermove", (e) => near(e, 170, (l, n) => { l.stir = Math.max(l.stir, n); }), { passive: true });
      area.addEventListener("pointerdown", (e) => { let best = null, m = 0; near(e, 150, (l, n) => { l.stir = 1; if (n > m) { m = n; best = l; } }); if (best && loose.length < 3) loose.push({ l: best, x: best.x, y: best.y + best.stalk, t: 0, life: 1 }); }, { passive: true });
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }).observe(canvas);
    }
    new ResizeObserver(build).observe(canvas);
    build();
  }
  document.querySelectorAll(".hero, .head").forEach((n) => grow(n, 0, true));
  document.querySelectorAll("main > .part").forEach((n, i) => { if (i % 2 && n.offsetHeight > 420) grow(n, (i + 1) / 2, false); });
})();
