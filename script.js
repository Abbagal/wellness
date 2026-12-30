/* Behaviour shared by every page: footer, phone menu, email links, soft arrivals, photo viewer.
   There is no content to edit here. Text lives in the HTML pages; the menu and footer in site-chrome.js. */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("main").insertAdjacentHTML("afterend", window.SITE_FOOTER);

  const greet = $(".hero p");
  if (greet && document.documentElement.classList.contains("late")) greet.textContent = "Still awake? So are we. Someone is here all night.";

  /* Header: solid once the page moves; the menu on phones */
  const top = $(".top"), menu = $(".menu");
  const solid = () => top.classList.toggle("solid", scrollY > 24);
  addEventListener("scroll", solid, { passive: true });
  solid();
  const setMenu = (open) => { menu.setAttribute("aria-expanded", String(open)); top.classList.toggle("open", open); };
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && top.classList.contains("open")) { setMenu(false); menu.focus(); } });
  document.addEventListener("click", (e) => { if (!top.contains(e.target)) setMenu(false); });

  /* Emails are written as "name [at] iitb [dot] ac [dot] in" in the pages, so that spam robots cannot
     collect them (asked by WMC). They become working links here. */
  $$("a.mail").forEach((a) => {
    const to = a.textContent.replace(/\s*\[at\]\s*/g, "@").replace(/\s*\[dot\]\s*/g, ".").trim();
    a.href = "mailto:" + to + (a.dataset.subject ? "?subject=" + encodeURIComponent(a.dataset.subject) : "");
  });

  /* Email links open the mail app. On a computer the address is copied too, because a mailto: link
     does nothing there when no mail app is set up. */
  const said = el("p", "said"); said.setAttribute("role", "status");
  document.body.appendChild(said);
  let saidTimer = 0;
  document.addEventListener("click", async (e) => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (!a || matchMedia("(pointer: coarse)").matches) return;
    const to = decodeURIComponent(new URL(a.href).pathname);
    let done = false;
    try { await navigator.clipboard.writeText(to); done = true; } catch (err) { /* not allowed: use the older way */ }
    if (!done) { const t = el("textarea"); t.value = to; document.body.appendChild(t); t.select(); done = document.execCommand("copy"); t.remove(); a.focus({ preventScroll: true }); }
    if (!done) return;
    said.textContent = "Email address copied"; said.classList.add("on");
    clearTimeout(saidTimer); saidTimer = setTimeout(() => said.classList.remove("on"), 2500);
  });

  const closer = (dialog) => { const b = el("button", "close"); b.type = "button"; b.setAttribute("aria-label", "Close"); b.addEventListener("click", () => dialog.close()); return b; };

  /* Photos open larger, with arrows */
  const groups = $$(".shots").map((g) => $$("a", g));
  if (groups.length) {
    const view = el("dialog", "view"), img = el("img"), cap = el("p");
    view.setAttribute("aria-label", "Photo viewer");
    let at = 0, shots = groups[0]; // each gallery turns through its own photos
    const show = (i) => { const n = shots.length; at = (i + n) % n; img.src = shots[at].href; img.alt = $("img", shots[at]).alt; cap.textContent = shots[at].dataset.caption + " (" + (at + 1) + " of " + n + ")"; };
    const turn = (d, label) => { const b = el("button", "btn line", label); b.type = "button"; b.addEventListener("click", () => show(at + d)); return b; };
    const acts = el("div", "acts"); acts.append(turn(-1, "Previous"), turn(1, "Next"));
    view.append(closer(view), img, cap, acts);
    document.body.appendChild(view);
    groups.forEach((g) => g.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); shots = g; show(i); view.showModal(); })));
    view.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  }
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

  /* A stem grows along the header with the page, a flower at its tip; the home photo drifts behind the words */
  if (!reduced) {
    const stem = el("div", "stem"), tip = el("i"), pic = $(".hero-pic"), words = $(".hero-text");
    stem.setAttribute("aria-hidden", "true"); stem.append(el("b"), tip); top.append(stem);
    let queued = false;
    const move = () => {
      queued = false;
      const room = document.documentElement.scrollHeight - innerHeight, k = room > 0 ? Math.min(1, Math.max(0, scrollY / room)) : 0;
      stem.style.setProperty("--k", k.toFixed(4));
      if (pic && scrollY < innerHeight * 1.1) { pic.style.transform = `translateY(${(scrollY * .22).toFixed(1)}px) scale(${(1 + scrollY / 6000).toFixed(4)})`; words.style.transform = `translateY(${(scrollY * -.1).toFixed(1)}px)`; }
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
    addEventListener("resize", move); move();
  }

  /* Blocks below the fold arrive softly, each time the page comes down to them */
  if (!reduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) e.target.classList.add("here"); else if (e.boundingClientRect.top > innerHeight * .9) e.target.classList.remove("here"); }), { rootMargin: "0px 0px -14% 0px" });
    // at the very end of the page nothing may stay hidden
    addEventListener("scroll", () => { if (scrollY + innerHeight > document.documentElement.scrollHeight - 80) $$(".arrive").forEach((n) => n.classList.add("here")); }, { passive: true });
    $$(".part h2:not(.read), .part .lead, .part .acts, .two > *, .row, .soft, .say, .panels, .card, .tiles li, .shots li, .faces li, .flow > li, .days > *, .bloom, .quotes, .rasa h3, .sub").forEach((node) => {
      if (node.getBoundingClientRect().top < innerHeight || node.parentNode.closest(".arrive, .tree, .panel")) return;
      const near = [...node.parentNode.children].indexOf(node);
      if (node.matches(".two > *, .days > *")) node.classList.add(near ? "from-right" : "from-left");
      if (node.matches(".tiles li, .card, .faces li, .shots li, .flow > li")) node.style.setProperty("--wait", (near % 4) * .1 + "s");
      node.classList.add("arrive");
      io.observe(node);
    });
  }
})();
