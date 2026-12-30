/* The garden: flowers that open where the visitor's pointer or finger passes, and stay open.
   Any <canvas class="garden" data-flowers="cosmos daisy"> becomes one. Kinds: cosmos, daisy, marigold, violet.
   Drawn in the browser, no libraries. With reduced motion it is a still picture, already in bloom. */
(function () {
  "use strict";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2;
  const COLOURS = {
    cosmos: [["#F2A7B5", "#D9738A"], ["#F7C6CC", "#E08E9D"], ["#E98BA0", "#C25C77"]],
    daisy: [["#FFFFFF", "#E3E8D8"], ["#FFF8E8", "#EADFC0"]],
    marigold: [["#F6B73C", "#DE8A1E"], ["#F9CB5F", "#E5A02C"], ["#F09A3E", "#CF6F1F"]],
    violet: [["#B9A2DC", "#8E74BD"], ["#CDBBE8", "#A08ACB"]]
  };

  function random(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);

  function petal(c, len, wide, tip) {
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(wide * .5, -len * .25, wide, -len * .8, wide * tip, -len);
    c.quadraticCurveTo(0, -len * (tip > .3 ? .93 : 1.06), -wide * tip, -len);
    c.bezierCurveTo(-wide, -len * .8, -wide * .5, -len * .25, 0, 0);
    c.fill();
  }

  function head(c, p, r) {
    const b = ease(p.bloom), [light, dark] = p.colour;
    if (b < .98) { // the bud, which gives way to the petals
      c.fillStyle = "#6E9A62";
      c.beginPath(); c.ellipse(0, -r * .1, r * .2 * (1 - b * .4), r * .32 * (1 - b * .4), 0, 0, TAU); c.fill();
      c.fillStyle = light;
      c.beginPath(); c.ellipse(0, -r * .3, r * .1, r * .15, 0, 0, TAU); c.fill();
    }
    if (b < .02) return;
    c.save();
    c.scale(1, mix(.5, .84, b));
    const ring = (n, len, wide, tip, colour, turn) => {
      c.fillStyle = colour;
      for (let i = 0; i < n; i++) { c.save(); c.rotate(i / n * TAU + turn); petal(c, len, wide, tip); c.restore(); }
    };
    const l = r * b;
    if (p.kind === "cosmos") {
      ring(8, l, l * .36, .55, dark, p.turn + .39);
      ring(8, l * .97, l * .31, .55, light, p.turn);
    } else if (p.kind === "daisy") {
      ring(13, l * .95, l * .15, .25, dark, p.turn + .24);
      ring(13, l, l * .14, .25, light, p.turn);
    } else if (p.kind === "violet") {
      ring(5, l * .92, l * .5, .5, dark, p.turn + .3);
      ring(5, l * .82, l * .42, .5, light, p.turn);
    } else {
      ring(12, l * .9, l * .27, .5, dark, p.turn);
      ring(11, l * .72, l * .25, .5, light, p.turn + .2);
      ring(9, l * .48, l * .2, .5, dark, p.turn + .5);
      ring(7, l * .3, l * .15, .5, light, p.turn);
    }
    if (p.kind !== "marigold") {
      c.fillStyle = "#E9A93A"; c.beginPath(); c.arc(0, 0, l * .19, 0, TAU); c.fill();
      c.fillStyle = "#F7CF72"; c.beginPath(); c.arc(-l * .04, -l * .05, l * .11, 0, TAU); c.fill();
    }
    c.restore();
  }

  function plant(canvas, number) {
    const c = canvas.getContext("2d");
    const kinds = (canvas.dataset.flowers || "cosmos daisy marigold violet").split(" ");
    const big = canvas.hasAttribute("data-big");
    let night, mist, shade;
    const look = () => {
      night = document.documentElement.classList.contains("night") && canvas.parentElement.matches(".hero, .head");
      mist = night ? [44, 68, 56] : [214, 228, 204]; shade = night ? .62 : 1;
    };
    look();
    let flies = [];
    let W, H, k, plants, grass, petals = [], raf = 0, seen = false, active = 0, skip = 0;
    const hand = { x: -999, y: 0, on: false }, breeze = { x: 0 };

    // three rows, back to front: size, haze, how many per 100px, tallest share of the canvas
    const ROWS = big ? [[.5, .62, 5.2, .62], [.78, .3, 3.6, .7], [1.15, 0, 2.1, .66]] : [[.42, .55, 6, .66], [.62, .25, 4.2, .74], [.86, 0, 2.4, .74]];

    function build() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === W && h === H)) return;
      const old = plants;
      W = w; H = h;
      k = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * k; canvas.height = H * k;
      const r = random(977 + number * 131);
      plants = []; grass = [];
      ROWS.forEach(([size, haze, count, tall], row) => {
        const g = document.createElement("canvas"), x = g.getContext("2d");
        g.width = W * k; g.height = H * k; x.scale(k, k);
        const green = (t) => "rgb(" + [mix(mix(74, 128, t) * shade, mist[0], haze), mix(mix(122, 168, t) * shade, mist[1], haze), mix(mix(78, 104, t) * shade, mist[2], haze)].map(Math.round) + ")";
        for (let i = 0, n = W / (3.6 + size * 2.4); i < n; i++) {
          const bx = r() * W, bh = H * mix(.10, .32, r()) * mix(.8, 1.1, size), lean = (r() - .5) * 34 * size;
          x.fillStyle = green(r());
          x.beginPath(); x.moveTo(bx - 2.6 * size, H); x.quadraticCurveTo(bx + lean * .2, H - bh * .6, bx + lean, H - bh);
          x.quadraticCurveTo(bx + lean * .3 + 3 * size, H - bh * .55, bx + 2.6 * size, H); x.fill();
        }
        grass.push(g);
        const n = Math.round(W / 100 * count);
        for (let i = 0; i < n; i++) {
          const kind = kinds[Math.floor(r() * kinds.length)], set = COLOURS[kind];
          plants.push({
            row, size, haze, kind, colour: set[Math.floor(r() * set.length)],
            x: (i + .5 + (r() - .5) * .9) / n * W, h: H * tall * mix(.5, 1, r()), r: mix(20, 31, r()) * size * (big ? Math.min(1, .62 + W / 2600) : 1),
            lean: (r() - .5) * 30 * size, phase: r() * TAU, turn: r() * TAU, tilt: (r() - .5) * .5, leaf: r(),
            bloom: 0, want: r() < (still ? .82 : .4) ? 1 : 0
          });
          if (still) plants[plants.length - 1].bloom = plants[plants.length - 1].want;
        }
      });
      flies = night ? Array.from({ length: Math.round(W / 60) }, () => ({ x: r() * W, y: H * mix(.04, .75, r()), p: r() * TAU, s: mix(.3, .8, r()) })) : [];
      if (old && !still) { const share = old.filter((p) => p.want).length / old.length; plants.forEach((p) => { if (r() < share) p.bloom = p.want = 1; }); }
      draw(0);
    }

    function draw(t) {
      c.setTransform(k, 0, 0, k, 0, 0);
      c.clearRect(0, 0, W, H);
      let row = -1;
      for (const p of plants) {
        if (p.row !== row) { row = p.row; c.globalAlpha = 1; c.drawImage(grass[row], 0, 0, W, H); }
        const near = hand.on ? Math.max(0, 1 - Math.abs(hand.x - p.x) / 160) * Math.sign(p.x - hand.x || 1) : 0;
        p.push = mix(p.push || 0, near * 9 * p.size, .06);
        const sway = (Math.sin(t * .7 + p.phase + p.x * .006) * 6 + Math.sin(t * .31 + p.x * .003) * 5) * p.size + p.push;
        const x = p.x + p.lean + sway, y = H - p.h;
        c.globalAlpha = 1 - p.haze * .62;
        c.strokeStyle = c.fillStyle = night ? "#3F6B4A" : "#5B8A58";
        c.lineWidth = 2.6 * p.size;
        c.beginPath(); c.moveTo(p.x, H); c.quadraticCurveTo(p.x + p.lean * .1, H - p.h * .55, x, y); c.stroke();
        for (const s of [1, -1]) {
          c.save(); c.translate(mix(p.x, x, .28) , H - p.h * (.38 + .16 * (s > 0 ? p.leaf : 1 - p.leaf)));
          c.rotate(s * (1.02 + sway * .006)); petal(c, 40 * p.size, 7 * p.size, .1); c.restore();
        }
        c.save(); c.translate(x, y); c.rotate(p.tilt + sway * .012);
        if (p.bloom === 1) { // an open flower no longer changes, so it is drawn once and reused
          const m = Math.ceil(p.r * 1.1);
          if (!p.open) { p.open = document.createElement("canvas"); p.open.width = p.open.height = m * 2 * k; const o = p.open.getContext("2d"); o.scale(k, k); o.translate(m, m); head(o, p, p.r); }
          c.drawImage(p.open, -m, -m, m * 2, m * 2);
        } else head(c, p, p.r);
        c.restore();
      }
      for (const f of flies) { // fireflies, at night only
        const x = f.x + Math.sin(t * f.s * .5 + f.p) * 26, y = f.y + Math.cos(t * f.s * .7 + f.p) * 14, glow = still ? .7 : .5 + .5 * Math.sin(t * f.s * 1.6 + f.p);
        c.fillStyle = "#FBE08A";
        c.globalAlpha = glow * .16; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill();
        c.globalAlpha = glow; c.beginPath(); c.arc(x, y, 2.2, 0, TAU); c.fill();
      }
      c.globalAlpha = 1;
      for (const q of petals) {
        c.save(); c.globalAlpha = Math.min(1, q.life); c.translate(q.x, q.y); c.rotate(q.a); c.fillStyle = q.colour; petal(c, 11, 5, .5); c.restore();
      }
      c.globalAlpha = 1;
    }

    function wakeNear(x, y, reach) {
      for (const p of plants) if (!p.want) {
        const dx = p.x + p.lean - x, dy = (H - p.h - y) * .55;
        if (dx * dx + dy * dy < reach * reach) p.want = 1;
      }
    }

    function step(now) {
      raf = seen ? requestAnimationFrame(step) : 0;
      if (now - active > 1500 && (skip++ & 1)) return; // half the frames when nobody is touching it
      // until someone joins in, a slow breeze walks through and wakes a flower here and there
      if (!hand.on) {
        breeze.x = (breeze.x + W / 620) % W;
        if (skip % 6 === 0) { const p = plants[Math.floor(Math.random() * plants.length)]; if (Math.abs(p.x - breeze.x) < W * .16) p.want = 1; }
      }
      for (const p of plants) if (p.bloom < p.want) p.bloom = Math.min(1, p.bloom + .016 + p.bloom * .012);
      petals = petals.filter((q) => (q.life -= .008) > 0);
      petals.forEach((q) => { q.vy += .012; q.x += q.vx + Math.sin(now / 500 + q.a) * .5; q.y += q.vy; q.a += q.s; });
      draw(now / 1000);
    }

    const area = canvas.parentElement;
    const reach = () => (big ? 150 : 95);
    function follow(e) {
      const b = canvas.getBoundingClientRect();
      hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; hand.on = true; active = performance.now();
      wakeNear(hand.x, Math.max(hand.y, H * .3), reach());
    }
    if (!still) {
      area.addEventListener("pointermove", follow, { passive: true });
      area.addEventListener("pointerleave", () => { hand.on = false; });
      area.addEventListener("pointerdown", (e) => {
        follow(e);
        if (hand.y < 0) return;
        const set = COLOURS[kinds[0]];
        for (let i = 0; i < 9; i++) petals.push({ x: hand.x, y: hand.y, vx: (Math.random() - .5) * 3.4, vy: -1.2 - Math.random() * 1.6, a: Math.random() * TAU, s: (Math.random() - .5) * .09, life: 1.6, colour: set[i % set.length][0] });
      }, { passive: true });
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(step); }).observe(canvas);
    }
    // the sky button on the home page: same garden, same open flowers, new light
    addEventListener("skychange", () => {
      const before = night, was = plants; look();
      if (night === before || !was) return;
      W = 0; build();
      plants.forEach((p, i) => { if (was[i]) { p.bloom = was[i].bloom; p.want = was[i].want; } });
      draw(performance.now() / 1000);
    });
    new ResizeObserver(build).observe(canvas);
    build();
  }

  document.querySelectorAll("canvas.garden").forEach(plant);
})();
