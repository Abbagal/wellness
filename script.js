/* Behaviour shared by every page: footer, phone menu, email box, soft arrivals, photo viewer.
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

  /* Email links open a box with choices, because a plain mailto: link does nothing on a computer
     with no mail app. Nothing typed or copied here is sent or stored by the site. */
  const box = el("dialog", "mail");
  box.setAttribute("aria-labelledby", "mailTitle");
  document.body.appendChild(box);
  const copy = (label, text) => {
    const b = el("button", "btn line", label);
    b.type = "button";
    b.addEventListener("click", async () => {
      let done = false;
      try { await navigator.clipboard.writeText(text); done = true; } catch (e) { /* not allowed: use the older way */ }
      if (!done) { const t = el("textarea"); t.value = text; box.appendChild(t); t.select(); done = document.execCommand("copy"); t.remove(); b.focus(); }
      $(".mail-said", box).textContent = done ? "Copied. Paste it into your email." : "Could not copy. Please select the text above.";
    });
    return b;
  };
  const closer = (dialog) => { const b = el("button", "close"); b.type = "button"; b.setAttribute("aria-label", "Close"); b.addEventListener("click", () => dialog.close()); return b; };
  const openMail = (href) => {
    const url = new URL(href), to = decodeURIComponent(url.pathname);
    const subject = url.searchParams.get("subject") || "", body = url.searchParams.get("body") || "";
    const title = el("h2", "", body ? "Book by email" : "Write an email");
    title.id = "mailTitle";
    const line = (name, value) => { const p = el("p", "mail-line", name + ": "); p.appendChild(el("b", "", value)); return p; };
    const phone = matchMedia("(pointer: coarse)").matches; // on phones the mail app comes first
    const gmail = el("a", phone ? "btn line" : "btn", "Open in Gmail");
    gmail.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) + (subject ? "&su=" + encodeURIComponent(subject) : "") + (body ? "&body=" + encodeURIComponent(body) : "");
    gmail.target = "_blank"; gmail.rel = "noopener";
    const app = el("a", phone ? "btn" : "btn line", "Open my mail app");
    app.href = href; app.dataset.direct = "";
    const acts = el("div", "acts");
    acts.append(...(phone ? [app, gmail] : [gmail, app]), copy("Copy address", to));
    if (body) acts.appendChild(copy("Copy message", body));
    const said = el("p", "mail-said"); said.setAttribute("role", "status");
    box.replaceChildren(closer(box), title, line("To", to));
    if (subject) box.appendChild(line("Subject", subject));
    if (body) box.appendChild(el("pre", "", body.replace(/\r/g, "")));
    box.append(acts, el("p", "mail-tip", "Using IITB webmail? Copy the address" + (body ? " and message" : "") + " and paste it into a new email."), said);
    box.showModal();
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (a && !("direct" in a.dataset)) { e.preventDefault(); openMail(a.href); }
  });

  /* Photos open larger, with arrows */
  const shots = $$(".shots a");
  if (shots.length) {
    const view = el("dialog", "view"), img = el("img"), cap = el("p"), n = shots.length;
    view.setAttribute("aria-label", "Photo viewer");
    let at = 0;
    const show = (i) => { at = (i + n) % n; img.src = shots[at].href; img.alt = $("img", shots[at]).alt; cap.textContent = shots[at].dataset.caption + " (" + (at + 1) + " of " + n + ")"; };
    const turn = (d, label) => { const b = el("button", "btn line", label); b.type = "button"; b.addEventListener("click", () => show(at + d)); return b; };
    const acts = el("div", "acts"); acts.append(turn(-1, "Previous"), turn(1, "Next"));
    view.append(closer(view), img, cap, acts);
    document.body.appendChild(view);
    shots.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); show(i); view.showModal(); }));
    view.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  }
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

  /* Blocks below the fold arrive softly, once */
  if (!reduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("here"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".row, .feel, .soft, .says, .msgs, .panels, .cards, .tiles, .part .faces").forEach((node) => {
      if (node.getBoundingClientRect().top < innerHeight) return;
      node.classList.add("arrive");
      io.observe(node);
    });
  }
})();
