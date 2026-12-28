/* Home page only: the water scene at the top, and the ring of initiatives.
   Plain WebGL and CSS 3D, no libraries, nothing loaded from other sites.
   When the visitor prefers less motion, or WebGL is missing, the still lakeside drawing and a plain list are shown. */
(function () {
  "use strict";
  const calm = document.querySelector(".calm");
  const flat = () => { if (calm) calm.classList.add("flat"); };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { flat(); return; }

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;

  /* ---------- The ring ---------- */
  const ring = document.querySelector(".ring");
  if (ring) {
    const stage = ring.parentNode, cards = [...ring.children], step = 24, count = cards.length;
    const groups = [...document.querySelectorAll(".ring-groups button")];
    let index = 0, at = 0, extra = 0, raf = 0, drag = null, moved = 0;
    document.querySelector(".h-work").classList.add("turning");
    const paint = () => {
      const r = (cards[0].offsetWidth + 30) / (2 * Math.tan(step * Math.PI / 360));
      const goal = index - extra;
      at += (goal - at) * .09;
      if (Math.abs(goal - at) < .001) at = goal;
      cards.forEach((c, i) => {
        const off = (((i - at + count / 2) % count) + count) % count - count / 2; // steps from the front, the short way
        const a = off * step, near = Math.cos(a * Math.PI / 180);
        c.style.transform = "translate(-50%, 0) translateZ(" + -r + "px) rotateY(" + a + "deg) translateZ(" + r + "px)";
        c.style.opacity = smooth(.12, .72, near).toFixed(3);
        c.style.pointerEvents = near > .35 ? "" : "none";
        c.style.zIndex = Math.round(near * 100) + 100;
      });
      raf = at === goal ? 0 : requestAnimationFrame(paint);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const mark = () => {
      const n = ((index % cards.length) + cards.length) % cards.length;
      groups.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.group === cards[n].dataset.group)));
    };
    const go = (n) => { index = n; mark(); wake(); };
    const goNear = (i) => { // the shorter way round
      const n = cards.length, d = (((i - index) % n) + n) % n;
      go(index + (d > n / 2 ? d - n : d));
    };
    groups.forEach((b) => b.addEventListener("click", () => goNear(cards.findIndex((c) => c.dataset.group === b.dataset.group))));
    document.querySelectorAll(".ring-turn button").forEach((b) => b.addEventListener("click", () => go(index + Number(b.dataset.turn))));
    cards.forEach((c, i) => c.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) goNear(i); }));
    stage.addEventListener("pointerdown", (e) => { if (e.button === 0) { drag = { x: e.clientX }; moved = 0; } });
    addEventListener("pointermove", (e) => {
      if (!drag) return;
      moved = e.clientX - drag.x;
      extra = clamp(moved / (cards[0].offsetWidth * .9), -4, 4);
      wake();
    });
    const drop = () => {
      if (!drag) return;
      drag = null;
      const turns = Math.round(-extra) || (Math.abs(moved) > 40 ? -Math.sign(moved) : 0);
      extra = 0;
      go(index + turns);
    };
    addEventListener("pointerup", drop);
    addEventListener("pointercancel", drop);
    stage.addEventListener("click", (e) => { if (Math.abs(moved) > 8) e.preventDefault(); }, true);
    addEventListener("resize", wake);
    // arrives with a slow half turn, once
    at = -2.6;
    paint(); cancelAnimationFrame(raf); raf = -1;
    new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { io.disconnect(); raf = 0; wake(); } }, { threshold: .25 }).observe(stage);
    mark();
  }

  /* ---------- The water ---------- */
  if (!calm) return;
  const canvas = document.createElement("canvas");
  canvas.className = "calm-water";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) { flat(); return; }

  const FRAG = `
precision highp float;
uniform vec2 R; uniform float T, day, wide; uniform vec3 eye, aim; uniform vec4 A, B; uniform vec4 rip; uniform float mist;
const vec3 SUN = vec3(.30, .125, .945);
float hill(float a, float s, float k){ return .5 + .5 * sin(a * k + s) * (.6 + .4 * sin(a * k * .43 + s * 2.)) + .06 * sin(a * k * 5.1 + s); }
vec3 sky(vec3 d){
  float h = max(d.y, 0.);
  vec3 low = mix(vec3(.985, .945, .885), vec3(1., .975, .93), day);
  vec3 midc = mix(vec3(.80, .885, .965), vec3(.90, .95, .995), day);
  vec3 top = mix(vec3(.56, .72, .90), vec3(.70, .84, .97), day);
  vec3 c = mix(low, midc, smoothstep(0., .22, h));
  c = mix(c, top, smoothstep(.16, .85, h));
  vec3 s = normalize(SUN + vec3(0., .10 * day, 0.));
  float g = max(dot(d, s), 0.);
  c = mix(c, vec3(1., .945, .835), pow(g, 14.) * .62);
  c = mix(c, vec3(1., .985, .935), pow(g, 160.) * .7);
  c = mix(c, vec3(1., .998, .975), smoothstep(.99885, .9993, g));
  float a = atan(d.x, d.z);
  float h1 = .035 + .085 * hill(a, 1.3, 3.1), h2 = .016 + .050 * hill(a, 4.2, 5.3), h3 = .008 + .012 * hill(a, 2.2, 23.);
  float w = .0016;
  c = mix(c, mix(vec3(.74, .845, .945), c, .30), smoothstep(h1 + w, h1 - w, d.y));
  c = mix(c, mix(vec3(.60, .75, .895), c, .22), smoothstep(h2 + w, h2 - w, d.y));
  c = mix(c, vec3(.47, .645, .83), smoothstep(h3 + w, h3 - w, d.y) * .8);
  float m = exp(-abs(d.y - .012) * 46.) * (.55 + .25 * sin(a * 3. + T * .05));
  return mix(c, vec3(1.), clamp(m, 0., 1.) * .72);
}
float ringWave(vec2 p, vec2 c, float age){
  if (age <= 0.) return 0.;
  float r = length(p - c), f = r - age * 1.5;
  return sin(f * 13.) * exp(-abs(f) * 1.15) * smoothstep(.35, -.05, f) * .030 / (1. + r * .55) * smoothstep(3.2, 1.2, age);
}
float water(vec2 p){
  float t = T * .55, n = 1. / (1. + dot(p - eye.xz, p - eye.xz) * .012);
  float h = sin(p.x * 1.7 + p.y * .9 + t) * .0040 + sin(p.x * -1.1 + p.y * 2.3 + t * 1.3) * .0034
          + sin(p.x * 3.9 + p.y * 3.1 - t * 1.7) * .0013 + sin(p.y * 6.2 - p.x * 2.2 + t * 2.1) * .0008;
  return h * n + ringWave(p, vec2(rip.w, 0.), rip.x) + ringWave(p, B.xz, rip.y);
}
float ball(vec3 o, vec3 d, vec4 s){
  vec3 q = o - s.xyz; float b = dot(q, d), c = dot(q, q) - s.w * s.w, k = b * b - c;
  if (k < 0.) return -1.;
  return -b - sqrt(k);
}
vec4 bead(float i){
  float a = i * 2.399 + .6, r = .80 + .42 * fract(i * .618), k = clamp(rip.z * 1.5 - .5 * fract(i * .37), 0., 1.);
  k = k * k * (3. - 2. * k);
  vec3 mid = (A.xyz + B.xyz) * .5;
  return vec4(mid.x + cos(a) * r * mix(.62, 1., wide), -.12 + k * (.28 + .48 * fract(i * .731)) + .016 * sin(T * .7 + i * 2.), sin(a) * r * .8, (.018 + .035 * fract(i * .417)) * step(.001, k));
}
vec3 deep(vec3 d){ return mix(vec3(.66, .815, .94), vec3(.24, .475, .74), smoothstep(.0, .95, -d.y)); }
vec3 plain(vec3 o, vec3 d){ // what a drop sees: the sky, or simple water
  if (d.y > 0.) return sky(d);
  vec3 r = vec3(d.x, -d.y, d.z);
  return mix(deep(d), sky(normalize(r)), .35 + .5 * pow(1. + d.y, 4.));
}
vec3 glass(vec3 p, vec3 d, vec4 s){
  vec3 n = normalize(p - s.xyz);
  float f = .03 + .97 * pow(1. - max(dot(-d, n), 0.), 4.5);
  vec3 i = refract(d, n, 1. / 1.33);
  vec3 q = p + i * (-2. * dot(i, p - s.xyz)), m = normalize(s.xyz - q);
  vec3 e = refract(i, m, 1.33);
  if (dot(e, e) < .1) e = reflect(i, m);
  vec3 c = plain(q, e) * vec3(.86, .945, 1.);
  c = mix(c, sky(normalize(reflect(d, n) * vec3(1., 1., 1.) + vec3(0., .02, 0.))), f * .8);
  c *= 1. - .30 * smoothstep(.62, 1., 1. - dot(-d, n)) * (1. - f);
  vec3 l = normalize(vec3(-.55, .75, -.55));
  c += vec3(1., .985, .95) * (pow(max(dot(reflect(d, n), l), 0.), 90.) * .95);
  return c;
}
void main(){
  vec2 u = (gl_FragCoord.xy * 2. - R) / R.y;
  vec3 w = normalize(aim - eye), r = normalize(cross(vec3(0., 1., 0.), w)), v = cross(w, r);
  vec3 d = normalize(u.x * r + u.y * v + 2.1 * w), o = eye, c;
  float best = 1e5; vec4 hit = vec4(0.);
  float t = ball(o, d, A); if (t > 0. && t < best) { best = t; hit = A; }
  t = ball(o, d, B); if (t > 0. && t < best) { best = t; hit = B; }
  if (rip.z > 0.) for (int i = 0; i < 9; i++) { vec4 s = bead(float(i)); if (s.w > 0.) { t = ball(o, d, s); if (t > 0. && t < best) { best = t; hit = s; } } }
  float g = d.y < -.0005 ? -o.y / d.y : 1e5;
  if (best < g && best < 1e4) c = glass(o + d * best, d, hit);
  else if (g < 1e4) {
    vec3 p = o + d * g;
    float e = .012 + g * .0025;
    float h = water(p.xz);
    vec3 n = normalize(vec3(h - water(p.xz + vec2(e, 0.)), e, h - water(p.xz + vec2(0., e))));
    vec3 f = reflect(d, n); f.y = abs(f.y);
    float F = .04 + .96 * pow(1. - max(dot(-d, n), 0.), 3.2);
    vec3 s = sky(f);
    float a = 1e5, k; vec4 rs = vec4(0.);
    k = ball(p, f, A); if (k > 0.) { a = k; rs = A; }
    k = ball(p, f, B); if (k > 0. && k < a) { a = k; rs = B; }
    if (a < 1e4) s = glass(p + f * a, f, rs) * .95;
    c = mix(deep(d), s, clamp(F, 0., 1.));
    vec3 sd = normalize(SUN + vec3(0., .10 * day, 0.));
    c += vec3(1., .93, .78) * pow(max(dot(f, sd), 0.), 600.) * .30;
    c += vec3(1.) * clamp(-n.z * 3.2 + n.x * 1.4, 0., 1.) * .16 * smoothstep(0., .3, rip.x);
    vec2 sa = (p.xz - A.xz) / A.w, sb = (p.xz - B.xz) / B.w;
    c *= 1. - .20 * exp(-dot(sa, sa) * .8) * smoothstep(1.3, .1, A.y) * step(0., A.y);
    c *= 1. - .20 * exp(-dot(sb, sb) * .8) * smoothstep(1.3, .1, B.y) * step(0., B.y);
    c = mix(c, sky(normalize(vec3(d.x, .004, d.z))), smoothstep(14., 70., g) * .85);
  } else c = sky(d);
  c = mix(c, vec3(1.), mist);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.;
  gl_FragColor = vec4(c, 1.);
}`;
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }"));
  const frag = shader(gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(prog, frag);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("Water scene:", gl.getShaderInfoLog(frag)); flat(); return; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  const slot = {};
  ["R", "T", "day", "wide", "eye", "aim", "A", "B", "rip", "mist"].forEach((n) => { slot[n] = gl.getUniformLocation(prog, n); });

  const stage = calm.querySelector(".calm-stage"), copy = calm.querySelector(".calm-copy");
  const lines = [...calm.querySelectorAll(".calm-line")];
  const open = document.createElement("div");
  open.className = "calm-open";
  stage.prepend(canvas);
  stage.append(open);
  calm.classList.add("on");

  let quality = 1, s = 0, last = 0, on = false, raf = 0, slow = 0, frames = 0, tick = 0;
  const goal = () => clamp(-calm.getBoundingClientRect().top / innerHeight, 0, 3.2);
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const k = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1500000 / (w * h))) * quality;
    canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  const words = (n, a, y) => { n.style.opacity = a.toFixed(3); n.style.translate = "0 " + y.toFixed(1) + "px"; };

  function draw(now) {
    const t = now / 1000, ratio = canvas.width / canvas.height, wide = smooth(.8, 1.35, ratio);
    const x = mix(0, .92, wide), r = mix(.2, .27, wide), gap = mix(.2, .265, wide);
    const pair = smooth(1.25, 1.75, s), fall = clamp((s - .3) / .5, 0, 1), up = smooth(1.0, 1.55, s);
    const bob = Math.sin(t * .8) * .018, high = mix(.26, 1.0, wide);
    const ay = up > 0 ? mix(-.4, .62, up) + bob : mix(high + bob, -.4, fall * fall);
    const by = mix(3.4, wide * .04 + .54, smooth(1.15, 1.75, s)) + Math.sin(t * .8 + 1.4) * .018;
    const first = x + mix(.36, 0, wide), ax = mix(first, x - gap, pair), bx = x + gap;
    const push = smooth(.35, 1.5, s), over = smooth(2.0, 2.65, s);
    const eye = [mix(0, x * .55, push), mix(mix(.62, .46, push), 3.1, over), mix(mix(-4.3, -3.1, push), -1.0, over)];
    eye[0] = mix(eye[0], x, over);
    const aim = [mix(eye[0] * .9, x, over), mix(mix(mix(.95, .84, push), mix(.80, .70, push), wide), 0, over), 0];
    gl.uniform2f(slot.R, canvas.width, canvas.height);
    gl.uniform1f(slot.T, t % 4000);
    gl.uniform1f(slot.day, smooth(0, 1.9, s));
    gl.uniform1f(slot.wide, wide);
    gl.uniform3fv(slot.eye, eye);
    gl.uniform3fv(slot.aim, aim);
    gl.uniform4f(slot.A, ax, ay, 0, r);
    gl.uniform4f(slot.B, bx, by, 0, r * .86);
    gl.uniform4f(slot.rip, Math.max(0, (s - .66) * 1.35), Math.max(0, (s - 1.95) * 1.5), smooth(.95, 1.9, s), first);
    gl.uniform1f(slot.mist, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const out = smooth(.14, .42, s);
    words(copy, 1 - out, -36 * out);
    copy.style.visibility = out === 1 ? "hidden" : "";
    words(lines[0], smooth(.5, .74, s) * (1 - smooth(1.06, 1.28, s)), 24 - 24 * smooth(.5, .8, s) - 24 * smooth(1.06, 1.3, s));
    words(lines[1], smooth(1.42, 1.68, s) * (1 - smooth(1.98, 2.18, s)), 24 - 24 * smooth(1.42, 1.72, s) - 24 * smooth(1.98, 2.2, s));
    const c = smooth(2.22, 2.7, s);
    open.style.clipPath = "circle(" + (c * c * 78).toFixed(2) + "vmax at 50% 52%)";
  }
  function frame(now) {
    raf = on ? requestAnimationFrame(frame) : 0;
    const g = goal(), dt = clamp(now - last, 1, 60);
    const idle = Math.abs(g - s) < .0008;
    if (idle && (tick++ & 1)) return; // half the frames are enough when nobody is scrolling
    // steps down in resolution on a slow graphics chip
    if (last && !idle) { slow += now - last > 30 ? 1 : 0; if (++frames === 30) { if (slow > 15 && quality > .45) { quality *= .75; size(); } frames = slow = 0; } }
    last = now;
    s += (g - s) * (1 - Math.exp(-dt / 170));
    if (Math.abs(g - s) < .0008) s = g;
    draw(now);
  }
  size();
  s = goal();
  draw(performance.now());
  addEventListener("resize", () => { size(); draw(performance.now()); });
  canvas.addEventListener("webglcontextlost", () => { on = false; calm.classList.remove("on"); flat(); });
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); }
  }).observe(calm);
})();
