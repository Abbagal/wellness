/* The lake: misty hills, still water and lotuses, after Powai in the morning.
   Any <canvas class="garden" data-flowers="cosmos daisy"> becomes one; inside .head it has hills and a sun,
   elsewhere only water. A lotus opens when the visitor's pointer or finger comes near, and stays open; a touch makes a ripple.
   Lotus colours by name: cosmos pink, daisy white, marigold gold, violet mauve.
   Drawn in the browser, no libraries. With reduced motion it is a still picture. */
(function () {
  "use strict";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2;
  const LOTUS = {
    cosmos: ["#FBE9EB", "#EFC6CD", "#DFA3AE"], daisy: ["#FFFFFF", "#F6F1EC", "#E2DCD3"],
    marigold: ["#FDF3D9", "#F4DFAE", "#E2C383"], violet: ["#F3EDF8", "#DCD0E8", "#BDADD0"]
  };
  const place = [...location.pathname].reduce((n, ch) => n + ch.charCodeAt(0) * 37, 0); // every page has its own hills
  const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
  const blend = (a, b, t) => a.map((v, i) => Math.round(mix(v, b[i], t)));
  const ink = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  function petal(c, len, wide) {
    c.beginPath(); c.moveTo(0, 0);
    c.bezierCurveTo(wide, -len * .3, wide * .8, -len * .75, 0, -len);
    c.bezierCurveTo(-wide * .8, -len * .75, -wide, -len * .3, 0, 0);
    c.fill();
  }
  function lotus(c, r, bloom, [pale, mid, deep]) {
    const b = ease(bloom), fan = (n, spread, len, wide, colour) => {
      for (let i = 0; i < n; i++) { // from the outside in, so the middle petal lies on top
        const s = i % 2 ? 1 : -1, a = (1 - (i >> 1) / Math.max(1, (n - 1) / 2)) * s * (i === n - 1 ? 0 : 1);
        c.save(); c.rotate(a * spread * mix(.36, 1, b)); c.fillStyle = colour; petal(c, r * len * mix(.86, 1, b), r * wide); c.restore();
      }
    };
    fan(7, 1.38, .98, .2, deep); fan(7, 1.06, 1.02, .2, mid); fan(5, .62, .9, .21, pale);
  }

  function lake(canvas, number) {
    const c = canvas.getContext("2d"), area = canvas.parentElement, wide = area.matches(".hero, .head");
    const night = wide && document.documentElement.classList.contains("night");
    const kinds = (canvas.dataset.flowers || "cosmos daisy").split(" ");
    const hillFar = night ? [58, 84, 76] : [205, 222, 214], hillNear = night ? [22, 44, 38] : [104, 145, 130];
    const waterTop = night ? [44, 68, 61] : [218, 232, 225], waterLow = night ? [24, 46, 40] : [171, 201, 188];
    let W, H, k, line, back, plants = [], glints = [], rings = [], raf = 0, seen = false, odd = 0, active = 0, next = 0;

    function build() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === W && h === H)) return;
      W = w; H = h; k = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * k; canvas.height = H * k;
      line = wide ? H * .5 : H * .2;
      const r = random(977 + number * 131 + place);
      back = document.createElement("canvas"); back.width = W * k; back.height = H * k;
      const x = back.getContext("2d"); x.scale(k, k);
      if (wide) for (let row = 0; row < 4; row++) { // the hills, far to near, each standing in its own mist
        const t = row / 3, top = line * mix(.5, .84, t), swell = line * mix(.28, .13, t), p = [r() * 9, r() * 9, r() * 9], stretch = Math.max(W, 700);
        const height = (px) => { const u = px / stretch * TAU; return top - swell * (.55 * Math.sin(u * (1 + t) + p[0]) + .3 * Math.sin(u * (2.3 + t) + p[1]) + .1 * Math.sin(u * 6.1 + p[2])); };
        const colour = blend(hillFar, hillNear, t * .82);
        for (const flip of [0, 1]) {
          const at = (px) => flip ? line + (line - height(px)) * .5 : height(px);
          const g = x.createLinearGradient(0, flip ? line : top - swell, 0, flip ? line + (line - top + swell) * .5 : line);
          g.addColorStop(0, ink(colour, flip ? .34 : 1)); g.addColorStop(1, ink(flip ? colour : blend(colour, waterTop, .72), flip ? 0 : 1));
          x.fillStyle = g; x.beginPath(); x.moveTo(0, line);
          for (let px = 0; px <= W + 8; px += 8) x.lineTo(px, at(px));
          x.lineTo(W, line); x.fill();
        }
      }
      x.globalCompositeOperation = "destination-over";
      const g = x.createLinearGradient(0, line, 0, H);
      g.addColorStop(0, ink(waterTop, wide ? 1 : 0)); g.addColorStop(1, ink(waterLow, wide ? 1 : .75));
      x.fillStyle = g; x.fillRect(0, line, W, H - line);

      glints = Array.from({ length: Math.round(W / 26) }, () => { const d = r(); return { x: r() * W, y: mix(line + 4, H, d * d), w: mix(16, 110, r()) * mix(.4, 1.2, d), p: r() * TAU }; });
      const old = plants, n = wide ? Math.max(5, Math.round(W / 165)) : Math.max(4, Math.round(W / 130));
      plants = Array.from({ length: n }, (_, i) => {
        const d = r(), kind = kinds[Math.floor(r() * kinds.length)], open = old[i] ? old[i].want : r() < (still ? .85 : .45) ? 1 : 0;
        // the middle is left clear, so that the water stays open
        return { x: (i + .5 + (r() - .5) * .7) / n * W, y: mix(line + (H - line) * .3, H * (wide ? .8 : .9), d), r: mix(19, 46, d) * (W < 600 ? .72 : 1) * (wide ? 1 : .9), set: LOTUS[kind], p: r() * TAU, pads: r() < .7 ? 2 : 1, side: r() < .5 ? -1 : 1, want: open, bloom: open };
      }).sort((a, b) => a.y - b.y);
      draw(0);
    }

    function pad(x, y, r, turn) {
      c.beginPath(); c.moveTo(x, y); c.ellipse(x, y, r, r * .3, 0, turn, turn + TAU * .93); c.closePath(); c.fill();
    }

    function draw(t) {
      c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H);
      if (wide) { // the sun behind the hills breathes: about four seconds in, six out
        const cycle = t % 10, breath = still ? .6 : cycle < 4 ? ease(cycle / 4) : 1 - ease((cycle - 4) / 6);
        const sx = W * (W < 700 ? .74 : .5), sy = line * .42, sr = Math.min(64, H * .11), tone = night ? [246, 236, 205] : [255, 250, 236];
        for (const [size, a] of [[1.8, night ? .06 : .18], [1.4, night ? .1 : .26], [1, night ? .9 : .95]]) { c.fillStyle = ink(tone, a); c.beginPath(); c.arc(sx, sy, sr * (1 + (size - 1) * mix(.55, 1, breath)), 0, TAU); c.fill(); }
      }
      c.drawImage(back, 0, 0, W, H);
      c.fillStyle = night ? "#C9DDD2" : "#FFFFFF";
      for (const q of glints) {
        c.globalAlpha = (.12 + .16 * Math.sin(t * .5 + q.p)) * (night ? .4 : 1.5); if (c.globalAlpha <= 0) continue;
        c.beginPath(); c.ellipse(q.x + Math.sin(t * .12 + q.p) * 18, q.y, q.w, 1.1, 0, 0, TAU); c.fill();
      }
      c.strokeStyle = night ? "#C9DDD2" : "#FFFFFF"; c.lineWidth = 1.4;
      for (const q of rings) for (let i = 0; i < 3; i++) {
        const a = q.age - i * .5; if (a <= 0 || a > 4) continue;
        c.globalAlpha = (1 - a / 4) * .7; c.beginPath(); c.ellipse(q.x, q.y, a * q.s, a * q.s * .28, 0, 0, TAU); c.stroke();
      }
      for (const p of plants) {
        const y = p.y + Math.sin(t * .6 + p.p) * 1.4, x = p.x + Math.sin(t * .23 + p.p) * 2;
        c.globalAlpha = night ? .8 : .92;
        c.fillStyle = night ? "#2F5A4C" : "#6E9C88"; pad(x - p.side * p.r * 1.35, y + p.r * .18, p.r * 1.25, p.p);
        if (p.pads > 1) { c.fillStyle = night ? "#3B6A5A" : "#86B09D"; pad(x + p.side * p.r * 1.7, y + p.r * .4, p.r * .9, p.p + 2); }
        c.fillStyle = night ? "#3B6A5A" : "#7DA894"; pad(x, y + 1, p.r * 1.05, p.p + 4);
        c.save(); c.translate(x, y + 2); c.globalAlpha = .2; c.scale(1, -.55); lotus(c, p.r, p.bloom, p.set); c.restore();
        c.save(); c.translate(x, y); c.rotate(Math.sin(t * .5 + p.p) * .03); c.globalAlpha = night ? .88 : 1; lotus(c, p.r, p.bloom, p.set); c.restore();
      }
      c.globalAlpha = 1;
    }

    let last = 0;
    function step(now) {
      raf = seen ? requestAnimationFrame(step) : 0;
      if (now - active > 1500 && (odd++ & 1)) return; // half the frames when nobody is touching it
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (now > next) { // now and then a drop falls and one more lotus opens
        if (next) { rings.push({ x: W * mix(.12, .88, Math.random()), y: mix(line + (H - line) * .2, H * .85, Math.random()), s: 26, age: 0 }); const shut = plants.filter((p) => !p.want); if (shut.length) shut[0].want = 1; }
        next = now + 4200;
      }
      for (const p of plants) if (p.bloom < p.want) p.bloom = Math.min(1, p.bloom + dt * .55);
      rings = rings.filter((q) => (q.age += dt) < 5);
      draw(now / 1000);
    }

    if (!still) {
      const at = (e) => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height]; };
      area.addEventListener("pointermove", (e) => { const [x, y] = at(e); active = performance.now(); for (const p of plants) if (Math.abs(p.x - x) < 90 && y > line * .6) p.want = 1; }, { passive: true });
      area.addEventListener("pointerdown", (e) => { const [x, y] = at(e); active = performance.now(); if (y > line) rings.push({ x, y, s: 44, age: 0 }); for (const p of plants) if (Math.abs(p.x - x) < 120) p.want = 1; }, { passive: true });
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }).observe(canvas);
    }
    new ResizeObserver(build).observe(canvas);
    build();
  }

  document.querySelectorAll("canvas.garden").forEach(lake);
})();
