/* ---- Update the site here. Values stay null until the SWC office confirms them. ---- */
// Counselling is booked by email (sir, 28 Dec 2026). The button opens a draft; the site stores nothing.
const BOOKING_EMAIL = "wellness@iitb.ac.in";
const BOOKING_DRAFT = [
  "Dear Student Wellness team,", "",
  "I would like to book a counselling session.", "",
  "Name: ", "Roll number: ", "Contact number: ", "Preferred days and times: ", "",
  "Thank you."
].join("\r\n");

const WELLNESS_DATA = {
  counsellors: null,
  instructors: null,
  workshops: null,
  wellbeingAmbassadors: null,
  studentMentors: null,
  facultyTeam: null,
  studentsReachedThisYear: null,
  onlineCounsellingSessions: null,
  helplines: {
    wrtPhoneWhatsApp: "+91 8356-810252", // confirm before publishing
    wrtEmail: "wellness@iitb.ac.in",     // confirm before publishing
    psychiatry24x7: null,
    teleManas: "14416",                  // Government of India mental health helpline
    emergency: "112"                     // all-India police, fire and ambulance
  },
  links: {
    careBooking: "mailto:" + BOOKING_EMAIL + "?subject=" + encodeURIComponent("Counselling session request") + "&body=" + encodeURIComponent(BOOKING_DRAFT),
    guidance: null
  },
  asOf: "2026-10",
  // A short motto under the hero title, only once sir supplies one, e.g. { text: "...", lang: "hi" }
  motto: null
};

// "Our journey" (home and About). Oldest first. here: true marks where we stand today.
// date: null shows "Date being confirmed". link is optional.
const JOURNEY = [
  { date: "May 2024", title: "A national programme begins",
    text: "The Ministry of Education starts the Integrated Approach to Promoting Positive Mental Health in higher education, under the Malaviya Mission Teacher Training Programme." },
  { date: "Nov 2024", title: "1st National Wellbeing Conclave",
    text: "Institutions from across India meet at IIT Hyderabad to share what works for student wellbeing." },
  { date: "22–23 Nov 2025", title: "IIT Bombay hosts the 2nd Conclave", ours: true, link: "events.html",
    text: "Students and faculty from institutions across the country spend two days on our campus in talks, panels, workshops and exhibitions." },
  { date: "6–7 Dec 2026", title: "3rd National Wellbeing Conclave",
    text: "The conversation moves to IIT Ropar, and the network of campuses keeps growing." },
  { date: "Now", title: "RISE IITB and SHINE", here: true,
    text: "A wellness app for every student and quiet support in every department are on their way." }
];
// IIT Bombay's own milestones (CARE, the 24x7 WRT, the Flourishing Hub) go in JOURNEY once the office confirms their dates.
const JOURNEY_NOTE = "Our own milestones, from the first CARE sessions to the 24x7 Wellness Response Team and the Flourishing Hub, will be added here once their dates are confirmed.";

// Quiet places on campus (About page). mapQuery opens Google Maps; keep the list short and calm.
const QUIET_PLACES = [
  { name: "The Powai Lake side", when: "Sunrise and sunset", text: "The campus sits beside Powai Lake. A slow walk along the lakeside road is one of the gentlest ways to start or end a day. Stay on the road, away from the water's edge.", mapQuery: "Powai Lake IIT Bombay" },
  { name: "Central Library", when: "During library hours", text: "Quiet reading rooms for the days when you need stillness more than conversation.", mapQuery: "Central Library IIT Bombay" },
  { name: "Gymkhana grounds", when: "Early morning or evening", text: "Open grounds for a walk, a run, or simply sitting under the sky for a while.", mapQuery: "Gymkhana IIT Bombay" }
];

// The numbers in the "Get help now" panel and on the Get Help page, in this order.
// key points into WELLNESS_DATA.helplines; a null number shows as "to be confirmed".
const CALL_LIST = [
  { key: "wrtPhoneWhatsApp", name: "Wellness Response Team", note: "24x7, on campus. Call or WhatsApp." },
  { key: "psychiatry24x7", name: "Psychiatry", note: "24x7, a psychiatrist on call." },
  { key: "teleManas", name: "Tele-MANAS", note: "Government of India mental health helpline. Free, 24x7, in many Indian languages." },
  { key: "emergency", name: "Emergency", note: "Police, fire and ambulance, anywhere in India." }
];

// Services on the Get Help page. null shows a placeholder until the office confirms it.
// how: "Walk in", "Book ahead", "Walk in or book ahead", "Call or WhatsApp", and so on.
const SERVICES = [
  { name: "CARE: Counselling", what: "One-to-one sessions with a professional counsellor.",
    when: "Booked: Mon–Fri, 10 am – 5 pm. Walk in: every day, 10 am – 4 pm", how: "Walk in or book ahead",
    where: "Student Wellness Centre, 3rd floor, Nandan Nilekani Main Building", link: "careBooking", linkLabel: "Book by email", page: "care.html" },
  { name: "Online Counselling", what: "Free, private audio or video sessions through TalktoAngel, for when you are off campus, on internship, or simply prefer it.",
    when: "24x7", how: "Sign in with your IITB email", where: "Online, from anywhere", url: "https://www.talktoangel.com/iit-bombay/login", linkLabel: "Start online", page: "online-counselling.html" },
  { name: "24x7 Wellness Response Team", what: "A trained team that comes to you anywhere on campus when it cannot wait.",
    when: "24x7, every day of the year", how: "Call or WhatsApp", where: "Comes to you", tel: "wrtPhoneWhatsApp", page: "wellness-response-team.html" },
  { name: "24x7 Psychiatry Support", what: "A psychiatrist on call for urgent and ongoing clinical care.",
    when: "24x7, every day of the year", how: null, where: null, tel: "psychiatry24x7", page: "psychiatry.html" },
  { name: "Wellbeing Ambassadors and Student Mentors", what: "Trained students in your hostel and department. Often the easiest first conversation.",
    when: null, how: "Talk to them directly", where: "Your hostel and department", link: "guidance", linkLabel: "Find your contact", page: "wellbeing-ambassadors.html" },
  { name: "SHINE", what: "Quiet support for academic or personal difficulty, starting in your own department.",
    when: "Launching soon", how: null, where: "Your department", page: "shine.html" }
];

// Newest first within each category. { title: "", year: 2026, category: "Annual Reports", file: "reports/name.pdf" }
const REPORTS = [];
const REPORT_CATEGORIES = ["Annual Reports", "Activity Reports", "Workshop Calendars", "Newsletters"];

// { name: "", designation: "", affiliation: "", photo: "images/name.webp" }
const ADVISORY_BOARD = [];
const BOARD_VISIBLE = 6;

// Counselling teams on the Our People page, below the Advisory Board.
// { name: "", designation: "Counsellor" or ["Line 1", "Line 2"], photo: "images/name.webp" }. An empty list shows placeholder cards.
const COUNSELLING_TEAMS = {
  wellness: [],     // Wellness Counselling Team (CARE)
  flourishing: [    // Flourishing Counselling Team (Flourishing Hub)
    { name: "Anchita Bhavsar", designation: ["Program Manager", "Wellness Instructor"], photo: "images/anchita-bhavsar.webp" },
    { name: "Chaitali Phadke", designation: ["Wellness Instructor", "Psychologist (Spl. Counseling)"], photo: "images/chaitali-phadke.webp" },
    { name: "Revati Shinde", designation: ["Wellness Instructor", "Psychologist (Spl. Clinical)"], photo: "images/revati-shinde.webp" },
    { name: "Charvi Joshi", designation: ["Wellness Instructor", "Psychologist (Spl. Industrial)"], photo: "images/charvi-joshi.webp" },
    { name: "Malvika Singhal", designation: ["Wellness Instructor", "Psychologist (Spl. Counseling)"], photo: "images/malvika-singhal.webp" },
    { name: "Chaitralee Deshpande", designation: ["Assistant Wellness Instructor", "Psychologist (Spl. Clinical)"], photo: "images/chaitralee-deshpande.webp" },
    { name: "Manasi Salvi", designation: ["Assistant Wellness Instructor", "Psychologist (Spl. Clinical)"], photo: "images/manasi-salvi.webp" },
    { name: "Ipshita Barman", designation: ["Assistant Wellness Instructor", "Psychologist (Spl. Counseling)"], photo: "images/ipshita-barman.webp" },
    { name: "Shivangi Harkare", designation: ["Assistant Wellness Instructor", "Pursuing MA Psychology (Counselling)"], photo: "images/shivangi-harkare.webp" },
    { name: "Apurva Kondgekar", designation: ["Program Coordinator", "MMS, BE"] },
    { name: "Dinesh Misal", designation: "Administrative Assistant", photo: "images/dinesh-misal.webp" },
    { name: "Riya Shinde", designation: "Administrative Assistant", photo: "images/riya-shinde.webp" },
    { name: "Pradeep Patil", designation: "Digital Content Creator", photo: "images/pradeep-patil.webp" }
  ]
};
const COUNSELLING_VISIBLE = 16;

// Student Body on the Our People page. { name: "", place: "Hostel 12" or "Department of Physics", photo: "images/name.webp" }
// An empty list shows placeholder cards until the names are supplied.
const STUDENT_BODY = {
  institute: [],   // Institute Wellbeing Ambassadors
  hostel: [],      // Hostel Wellbeing Ambassadors
  department: []   // Department Wellbeing Ambassadors
};
const STUDENT_BODY_VISIBLE = 10;

// { caption: "", photo: "images/name.webp", alt: "" }. Without a photo, a "Photograph coming soon" card shows the caption.
const HIGHLIGHTS = [
  { caption: "A workshop in progress" },
  { caption: "Wellbeing Ambassador training" },
  { caption: "A yoga or breathwork session" },
  { caption: "An orientation or hostel wellbeing event" },
  { caption: "A student mentors' meet" },
  { caption: "A Flourishing Hub gathering" }
];

/* ---- Page behaviour below; no content to edit. ---- */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // honest status labels stand in for anything the office has not confirmed yet
  const status = (text) => { const s = document.createElement("span"); s.className = "status"; s.textContent = text; return s; };
  const digits = (n) => n.replace(/[^\d+]/g, "");
  const fmt = (n) => Number(n).toLocaleString("en-IN");
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const icon = (name) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "ic");
    s.setAttribute("aria-hidden", "true");
    const u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#i-" + name);
    s.appendChild(u);
    return s;
  };

  /* shared header is already in place; add the footer and help panel before filling data */
  if (window.SITE_CHROME) window.SITE_CHROME.fill();

  /* numbers to call: help panel and Get Help page */
  $$("[data-call-list]").forEach((list) => {
    CALL_LIST.forEach((c) => {
      const v = WELLNESS_DATA.helplines[c.key];
      const li = el("li");
      const row = el(v ? "a" : "div", "call" + (v ? "" : " pending"));
      if (v) row.href = "tel:" + digits(v);
      const text = el("span", "call-text");
      text.append(el("b", "", c.name), el("span", "", c.note), v ? el("span", "call-number", v) : status("Number to be confirmed"));
      row.appendChild(text);
      if (v) row.appendChild(icon("phone"));
      li.appendChild(row);
      list.appendChild(li);
    });
  });

  /* services with times, how to reach and where */
  const services = $("#services");
  if (services) {
    SERVICES.forEach((sv) => {
      const card = el("article", "service reveal");
      const head = el("div", "service-head");
      head.append(el("h3", "", sv.name), el("span", "tag", "Confidential"));
      card.append(head, el("p", "", sv.what));
      const dl = el("dl", "facts");
      [["When", sv.when], ["How", sv.how], ["Where", sv.where]].forEach(([k, v]) => {
        const row = el("div"), dd = el("dd");
        dd.append(v || status("To be confirmed"));
        row.append(el("dt", "", k), dd);
        dl.appendChild(row);
      });
      card.appendChild(dl);
      if (sv.tel) {
        const v = WELLNESS_DATA.helplines[sv.tel];
        if (v) { const a = el("a", "learn", "Call " + v); a.href = "tel:" + digits(v); card.appendChild(a); }
      } else if (sv.link || sv.url) {
        const url = sv.url || WELLNESS_DATA.links[sv.link];
        if (url) { const a = el("a", "learn", sv.linkLabel); a.href = url; if (!url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; } card.appendChild(a); }
      }
      if (sv.page) { const a = el("a", "learn more-about", "More about " + sv.name.replace(/^24x7 |:.*$/g, "")); a.href = sv.page; card.appendChild(a); }
      services.appendChild(card);
    });
  }

  /* data into the page */
  // data-if: the whole phrase is left out until its figure is confirmed
  $$("[data-if]").forEach((n) => { if (WELLNESS_DATA[n.dataset.if] === null) n.remove(); });
  // data-bind: a confirmed figure; otherwise nothing on cards, or the data-empty words in a sentence
  $$("[data-bind]").forEach((n) => {
    const v = WELLNESS_DATA[n.dataset.bind];
    if (v !== null) { n.textContent = fmt(v); return; }
    const fig = n.closest(".figure");
    // on a card the figure simply stays out until it is confirmed; "At a glance" says the figures are being compiled
    if (fig) { fig.classList.add("pending"); fig.replaceChildren(); return; }
    if (n.isConnected) n.textContent = n.dataset.empty || "";
  });
  const counts = $$("[data-count]");
  counts.forEach((n) => {
    if (WELLNESS_DATA[n.dataset.count] !== null) return;
    n.replaceChildren(status("Being compiled"));
    n.closest("div").classList.add("pending");
  });
  if (counts.length && counts.every((n) => WELLNESS_DATA[n.dataset.count] === null) && $(".as-of")) {
    $(".as-of").replaceChildren("The Student Wellness office is compiling this year's figures. They will appear here once confirmed.");
  }
  const [y, m] = WELLNESS_DATA.asOf.split("-").map(Number);
  if ($("#asOf")) $("#asOf").textContent = new Date(y, m - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  const lines = WELLNESS_DATA.helplines;
  $$("[data-tel]").forEach((a) => {
    a.href = "tel:" + digits(lines.wrtPhoneWhatsApp);
    if ("showNumber" in a.dataset) a.textContent = lines.wrtPhoneWhatsApp;
  });
  $$("[data-wa]").forEach((a) => { a.href = "https://wa.me/" + digits(lines.wrtPhoneWhatsApp).replace("+", ""); });
  $$("[data-mail]").forEach((a) => { a.href = "mailto:" + lines.wrtEmail; a.textContent = a.textContent.includes("@") ? lines.wrtEmail : a.textContent; });
  $$("[data-phone]").forEach((n) => {
    const v = lines[n.dataset.phone];
    if (v === null) { n.replaceChildren(status(n.dataset.empty || "To be confirmed")); return; }
    const a = el("a", "", v);
    a.href = "tel:" + digits(v);
    n.replaceChildren(a);
  });
  $$("[data-link]").forEach((n) => {
    const url = WELLNESS_DATA.links[n.dataset.link];
    if (!url) return;
    const a = el("a", n.dataset.class || "", n.dataset.label);
    a.href = url;
    if (!url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    n.replaceWith(a);
  });

  /* motto under the hero title, once supplied */
  const motto = $("[data-motto]");
  if (motto && WELLNESS_DATA.motto) {
    motto.textContent = WELLNESS_DATA.motto.text;
    if (WELLNESS_DATA.motto.lang) motto.lang = WELLNESS_DATA.motto.lang;
    motto.hidden = false;
  }

  /* feedback: an email draft with a subject line; nothing is stored by the site */
  $$("[data-feedback]").forEach((a) => {
    a.href = "mailto:" + lines.wrtEmail + "?subject=" + encodeURIComponent("Feedback on Student Wellness");
  });

  /* our journey: a milestone path, with "You are here" on today's step */
  $$("[data-journey]").forEach((ol) => {
    JOURNEY.forEach((j) => {
      const li = el("li", "jr" + (j.ours ? " ours" : "") + (j.here ? " here" : ""));
      if (j.here) li.setAttribute("aria-current", "step");
      const when = el("p", "jr-when");
      when.append(j.date ? j.date : status("Date being confirmed"));
      if (j.ours) when.append(el("span", "jr-flag", "IIT Bombay"));
      if (j.here) when.append(el("span", "jr-flag here", "You are here"));
      const body = el("div", "jr-body");
      body.append(when, el("h3", "", j.title), el("p", "", j.text));
      if (j.link) { const a = el("a", "learn", "See the conclave"); a.href = j.link; a.appendChild(icon("right")); body.appendChild(a); }
      li.append(el("span", "jr-dot"), body);
      ol.appendChild(li);
    });
    if (JOURNEY_NOTE) {
      const note = el("p", "jr-note");
      note.append(status("Being compiled"), " " + JOURNEY_NOTE);
      ol.after(note);
    }
  });

  /* Flourishing Hub: the Wellness Instructors, from COUNSELLING_TEAMS.flourishing */
  $$("[data-instructors]").forEach((ul) => {
    COUNSELLING_TEAMS.flourishing
      .filter((p) => [].concat(p.designation).some((d) => /Wellness Instructor/.test(d)))
      .forEach((p) => {
        const li = el("li");
        if (p.photo) {
          const img = el("img");
          img.src = p.photo; img.alt = ""; img.width = 64; img.height = 64; img.loading = "lazy";
          li.appendChild(img);
        } else {
          const s = el("span", "crs-face-empty"); s.setAttribute("aria-hidden", "true"); s.appendChild(icon("user")); li.appendChild(s);
        }
        li.appendChild(el("span", "crs-face-name", p.name));
        ul.appendChild(li);
      });
  });

  /* quiet places on campus */
  const quiet = $("#quietPlaces");
  if (quiet) {
    QUIET_PLACES.forEach((q) => {
      const li = el("li", "quiet");
      const a = el("a", "learn", "Open in Google Maps");
      a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q.mapQuery);
      a.target = "_blank"; a.rel = "noopener";
      li.append(el("p", "quiet-when", q.when), el("h3", "", q.name), el("p", "", q.text), a);
      quiet.appendChild(li);
    });
  }

  /* one observer helper: each block runs once when it enters view */
  function once(nodes, fn, threshold = 0.12) {
    if (reduced || !("IntersectionObserver" in window)) { nodes.forEach(fn); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } });
    }, { threshold });
    nodes.forEach((n) => io.observe(n));
  }
  once($$(".reveal"), (n) => n.classList.add("in"));

  /* counters: null shows the placeholder and does not animate */
  once(counts.filter((n) => WELLNESS_DATA[n.dataset.count] !== null), (n) => {
    const to = WELLNESS_DATA[n.dataset.count];
    if (reduced) { n.textContent = fmt(to); return; }
    const start = performance.now(), dur = 1500;
    (function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      n.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }, 0.5);

  /* mobile menu */
  const nav = $("#mainNav"), toggle = $("#menuToggle");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    $("use", toggle).setAttribute("href", open ? "#i-close" : "#i-menu");
  }
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  /* dropdowns: hover or focus opens them on wide screens; the arrow button opens them anywhere */
  const subs = $$(".has-sub", nav);
  function setSub(li, open) {
    li.classList.toggle("sub-open", open);
    $(".sub-toggle", li).setAttribute("aria-expanded", String(open));
  }
  subs.forEach((li) => {
    $(".sub-toggle", li).addEventListener("click", () => {
      const open = !li.classList.contains("sub-open");
      subs.forEach((o) => setSub(o, false));
      setSub(li, open);
    });
    li.addEventListener("mouseleave", () => setSub(li, false));
    li.addEventListener("focusout", (e) => { if (!li.contains(e.relatedTarget)) setSub(li, false); });
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* slide-in help panel: available on every page */
  const panel = $("#helpPanel"), scrim = $("#helpScrim"), opener = $("#helpOpen");
  const focusables = () => $$("a[href], button", panel);
  function openPanel() {
    setMenu(false);
    panel.hidden = scrim.hidden = false;
    void panel.offsetWidth;
    panel.classList.add("open");
    document.body.classList.add("locked");
    $("#helpClose").focus();
  }
  function closePanel() {
    if (panel.hidden) return;
    panel.classList.remove("open");
    scrim.hidden = true;
    document.body.classList.remove("locked");
    setTimeout(() => { panel.hidden = true; }, reduced ? 0 : 300);
    opener.focus();
  }
  opener.addEventListener("click", (e) => { e.preventDefault(); openPanel(); });
  $("#helpClose").addEventListener("click", closePanel);
  scrim.addEventListener("click", closePanel);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const inSub = document.activeElement && document.activeElement.closest(".has-sub");
      subs.forEach((o) => setSub(o, false));
      if (inSub) $(".sub-toggle", inSub).focus(); // back to the arrow that opened the list
      closePanel(); setMenu(false); return;
    }
    if (e.key !== "Tab" || panel.hidden) return;
    const f = focusables(), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* Email links open a small box with choices, because a plain mailto: does nothing on a
     computer with no mail app set up. Nothing typed or copied here is sent or stored by the site. */
  const mailBox = el("dialog", "mail-box");
  if (mailBox.showModal) {
    mailBox.setAttribute("aria-labelledby", "mailBoxTitle");
    document.body.appendChild(mailBox);
    const touch = matchMedia("(pointer: coarse)").matches;

    const copyButton = (label, text) => {
      const b = el("button", "btn outline", label);
      b.type = "button";
      b.addEventListener("click", async () => {
        let done = false;
        try { await navigator.clipboard.writeText(text); done = true; } catch (e) { /* not allowed: use the older way */ }
        if (!done) {
          const t = el("textarea"); t.value = text; mailBox.appendChild(t); t.select();
          done = document.execCommand("copy"); t.remove(); b.focus();
        }
        $(".mail-said", mailBox).textContent = done ? "Copied. Paste it into your email." : "Could not copy. Please select the text above.";
      });
      return b;
    };

    const openMailBox = (href) => {
      const url = new URL(href), to = decodeURIComponent(url.pathname);
      const subject = url.searchParams.get("subject") || "", body = url.searchParams.get("body") || "";

      const top = el("div", "mail-top");
      const title = el("h2", "", body ? "Book by email" : "Write to us");
      title.id = "mailBoxTitle";
      const close = el("button", "round");
      close.type = "button"; close.setAttribute("aria-label", "Close"); close.appendChild(icon("close"));
      close.addEventListener("click", () => mailBox.close());
      top.append(title, close);

      const address = el("p", "mail-to", "To: ");
      address.appendChild(el("b", "", to));

      const gmail = el("a", "btn" + (touch ? " outline" : ""), "Open in Gmail");
      gmail.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) +
        (subject ? "&su=" + encodeURIComponent(subject) : "") + (body ? "&body=" + encodeURIComponent(body) : "");
      gmail.target = "_blank"; gmail.rel = "noopener";
      const app = el("a", "btn" + (touch ? "" : " outline"), "Open my mail app");
      app.href = href; app.dataset.direct = "";

      const actions = el("div", "mail-actions");
      actions.append(...(touch ? [app, gmail] : [gmail, app]), copyButton("Copy email address", to));
      if (body) actions.appendChild(copyButton("Copy message", body));

      const said = el("p", "mail-said"); said.setAttribute("role", "status");
      mailBox.replaceChildren(top, address);
      if (subject) { const p = el("p", "mail-to", "Subject: "); p.appendChild(el("b", "", subject)); mailBox.appendChild(p); }
      if (body) mailBox.appendChild(el("pre", "mail-draft", body.replace(/\r/g, "")));
      mailBox.append(actions, el("p", "mail-tip", "Using IITB webmail? Copy the address" + (body ? " and message" : "") + ", then paste into a new email."), said);
      mailBox.showModal();
    };

    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="mailto:"]');
      if (!a || "direct" in a.dataset) return;
      e.preventDefault();
      openMailBox(a.href);
    });
    mailBox.addEventListener("click", (e) => { if (e.target === mailBox) mailBox.close(); });
    // Escape and Tab belong to this box while it is open, not to the help panel behind it
    mailBox.addEventListener("keydown", (e) => e.stopPropagation());
  }

  /* messages expand in place */
  $$("[data-expand]").forEach((b) => {
    b.addEventListener("click", () => {
      const t = document.getElementById(b.dataset.expand), open = t.hidden;
      t.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
      b.textContent = open ? "Show less" : "Read full message";
    });
  });

  /* people grids (people page): advisory board and student body, with "View all" past a limit */
  function personCard(p) {
    const li = el("li");
    if (p.photo) {
      const img = el("img", "avatar");
      img.src = p.photo; img.alt = p.name; img.loading = "lazy"; img.width = img.height = 112;
      li.appendChild(img);
    } else {
      const ph = el("span", "avatar");
      ph.setAttribute("role", "img");
      ph.setAttribute("aria-label", "Photograph to be supplied");
      ph.appendChild(icon("user"));
      li.appendChild(ph);
    }
    li.appendChild(el("b", "", p.name));
    p.lines.forEach((t) => li.appendChild(el("span", "", t)));
    return li;
  }
  function peopleGrid(list, visible) {
    const ul = document.getElementById(list.id), btn = document.getElementById(list.id + "Toggle");
    if (!ul) return;
    if (!list.people.length) {
      const li = el("li", "soon-card");
      li.append(status("Coming soon"), el("p", "", list.soon));
      ul.classList.add("is-soon");
      ul.appendChild(li);
      return;
    }
    list.people.forEach((p, i) => {
      const li = personCard(p);
      if (i >= visible) li.hidden = true;
      ul.appendChild(li);
    });
    if (btn && list.people.length > visible) {
      btn.hidden = false;
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") !== "true";
        $$("li", ul).slice(visible).forEach((li) => { li.hidden = !open; });
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? "Show fewer" : "View all";
      });
    }
  }
  peopleGrid({ id: "board", soon: "The members of the Advisory Board will be introduced here.",
    people: ADVISORY_BOARD.map((p) => ({ name: p.name, photo: p.photo, lines: [p.designation, p.affiliation] })) }, BOARD_VISIBLE);
  [["wellness", "wellnessCounsellors", "The CARE counsellors will be introduced here."],
   ["flourishing", "flourishingCounsellors", "The Flourishing Hub team will be introduced here."]].forEach(([key, id, soon]) => {
    peopleGrid({ id, soon, people: COUNSELLING_TEAMS[key].map((p) => ({ name: p.name, photo: p.photo, lines: [].concat(p.designation) })) }, COUNSELLING_VISIBLE);
  });
  [["institute", "ambInstitute", "Institute"], ["hostel", "ambHostel", "Hostel"], ["department", "ambDepartment", "Department"]]
    .forEach(([key, id, level]) => {
      peopleGrid({ id, soon: level + " Wellbeing Ambassadors for this year will be listed here once they are selected.",
        people: STUDENT_BODY[key].map((p) => ({ name: p.name, photo: p.photo, lines: [p.place] })) }, STUDENT_BODY_VISIBLE);
    });

  /* report tabs (reports page) */
  const tabs = $("#reportTabs"), reportPanel = $("#reportPanel");
  if (tabs) {
  function showCategory(i, focus) {
    const cat = REPORT_CATEGORIES[i];
    $$(".tab", tabs).forEach((t, j) => {
      t.setAttribute("aria-selected", String(j === i));
      t.tabIndex = j === i ? 0 : -1;
      if (j === i) { reportPanel.setAttribute("aria-labelledby", t.id); if (focus) t.focus(); }
    });
    const items = REPORTS.filter((r) => r.category === cat).sort((a, b) => b.year - a.year);
    reportPanel.replaceChildren();
    if (!items.length) {
      const row = el("div", "report soon");
      const title = el("div", "report-title");
      title.append(el("b", "", cat), el("span", "", "The first documents in this section will be published here."));
      row.append(icon("file"), title, status("Coming soon"));
      reportPanel.appendChild(row);
      return;
    }
    items.forEach((r) => {
      const row = el("div", "report");
      const title = el("div", "report-title");
      title.append(el("b", "", r.title), el("span", "", String(r.year)));
      row.append(icon("file"), title);
      const a = el("a", "btn outline", "Download");
      a.href = r.file;
      a.download = "";
      a.setAttribute("aria-label", "Download " + r.title + ", " + r.year);
      row.appendChild(a);
      reportPanel.appendChild(row);
    });
  }
  REPORT_CATEGORIES.forEach((cat, i) => {
    const t = el("button", "tab", cat);
    t.type = "button"; t.id = "tab-" + i;
    t.setAttribute("role", "tab");
    t.setAttribute("aria-controls", "reportPanel");
    t.addEventListener("click", () => showCategory(i));
    t.addEventListener("keydown", (e) => {
      const n = REPORT_CATEGORIES.length;
      if (e.key === "ArrowRight") { e.preventDefault(); showCategory((i + 1) % n, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); showCategory((i - 1 + n) % n, true); }
    });
    tabs.appendChild(t);
  });
  showCategory(0);
  }

  /* highlights: native swipe with scroll snap, plus buttons (reports page) */
  const slides = $("#slides");
  if (slides) {
  HIGHLIGHTS.forEach((h) => {
    const li = el("li");
    if (h.photo) {
      const img = el("img", "slide-img");
      img.src = h.photo; img.alt = h.alt || h.caption; img.loading = "lazy"; img.width = 1600; img.height = 900;
      li.appendChild(img);
    } else {
      const ph = el("div", "slide-img");
      ph.setAttribute("role", "img");
      ph.setAttribute("aria-label", "Event photograph coming soon");
      ph.append(icon("image"), status("Photograph coming soon"));
      li.appendChild(ph);
    }
    li.appendChild(el("p", "", h.caption));
    slides.appendChild(li);
  });
  function step(dir) {
    const w = slides.clientWidth + 12;
    const max = slides.scrollWidth - slides.clientWidth;
    let to = slides.scrollLeft + dir * w;
    if (to > max + 4) to = 0;
    if (to < -4) to = max;
    slides.scrollTo({ left: to, behavior: reduced ? "auto" : "smooth" });
  }
  $("#prevSlide").addEventListener("click", () => step(-1));
  $("#nextSlide").addEventListener("click", () => step(1));
  }
  /* ---- events page ---- */
  // section links: mark the section being read
  const evLinks = $$(".ev-tabs a");
  if (evLinks.length && "IntersectionObserver" in window) {
    const byId = new Map(evLinks.map((a) => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        evLinks.forEach((a) => a.removeAttribute("aria-current"));
        const a = byId.get(e.target.id);
        a.setAttribute("aria-current", "true");
        a.parentNode.parentNode.scrollTo({ left: a.offsetLeft - 24, behavior: reduced ? "auto" : "smooth" });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    byId.forEach((a, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // home: initiatives as a programme, with Prevent / Respond / Flourish tabs (without JavaScript all three show)
  const prog = $("[data-prog]");
  if (prog) {
    const pTabs = $$("[role=tab]", prog);
    let pCur = 0;
    const pShow = (n, focus) => {
      pCur = (n + pTabs.length) % pTabs.length;
      pTabs.forEach((t, i) => {
        const on = i === pCur;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) pTabs[pCur].focus();
    };
    prog.classList.add("js");
    pTabs.forEach((t, i) => {
      t.addEventListener("click", () => pShow(i));
      t.addEventListener("keydown", (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); pShow(pCur + d, true); }
        if (e.key === "Home") { e.preventDefault(); pShow(0, true); }
        if (e.key === "End") { e.preventDefault(); pShow(pTabs.length - 1, true); }
      });
    });
    pShow(0);
  }

  // RISE: the four pillars turn every few seconds until someone picks one; arrow keys move between them
  const rsTabs = $$(".rs-tabs [role=tab]");
  if (rsTabs.length) {
    const dots = $$(".rs-dots span");
    let cur = 0, timer = null;
    const show = (n, focus) => {
      cur = (n + rsTabs.length) % rsTabs.length;
      rsTabs.forEach((t, i) => {
        const on = i === cur;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
        if (dots[i]) dots[i].classList.toggle("on", on);
      });
      if (focus) rsTabs[cur].focus();
    };
    const stop = () => { clearInterval(timer); timer = null; };
    rsTabs.forEach((t, i) => {
      t.addEventListener("click", () => { stop(); show(i); });
      t.addEventListener("keydown", (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); stop(); show(cur + d, true); }
      });
    });
    if (!reduced) {
      const box = $(".rs-eco");
      timer = setInterval(() => { if (!box.matches(":hover, :focus-within")) show(cur + 1); }, 5000);
    }
  }

  // testimonials: arrows, swipe and a dot for each quote
  const voices = $("#voices-track");
  if (voices) {
    const cards = $$(".ev-voice", voices), dots = $("#voiceDots");
    cards.forEach(() => dots.appendChild(el("span")));
    const current = () => {
      let best = 0;
      cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - voices.offsetLeft - voices.scrollLeft) < Math.abs(cards[best].offsetLeft - voices.offsetLeft - voices.scrollLeft)) best = i; });
      return best;
    };
    const mark = () => {
      const atEnd = voices.scrollLeft + voices.clientWidth >= voices.scrollWidth - 4;
      const n = atEnd ? cards.length - 1 : current();
      $$("span", dots).forEach((d, i) => d.classList.toggle("on", i === n));
    };
    const go = (dir) => {
      const atEnd = voices.scrollLeft + voices.clientWidth >= voices.scrollWidth - 4;
      let n = current() + dir;
      if (dir > 0 && atEnd) n = 0;
      if (n < 0) n = cards.length - 1;
      voices.scrollTo({ left: cards[n].offsetLeft - voices.offsetLeft - 4, behavior: reduced ? "auto" : "smooth" });
    };
    $("#voicePrev").addEventListener("click", () => go(-1));
    $("#voiceNext").addEventListener("click", () => go(1));
    let vTick = false;
    voices.addEventListener("scroll", () => { if (!vTick) { vTick = true; requestAnimationFrame(() => { vTick = false; mark(); }); } }, { passive: true });
    mark();
  }

  // photo viewer: arrows, keyboard and swipe; Escape or the backdrop closes it
  const viewer = $("#viewer"), shots = $$(".ev-shot");
  if (viewer && shots.length && viewer.showModal) {
    const vImg = $("#viewerImg"), vCap = $("#viewerCap"), vCount = $("#viewerCount");
    let at = 0, from = null;
    const show = (i) => {
      at = (i + shots.length) % shots.length;
      const s = shots[at];
      vImg.src = s.dataset.full;
      vImg.alt = $("img", s).alt;
      vCap.textContent = s.dataset.caption;
      vCount.textContent = (at + 1) + " / " + shots.length;
    };
    shots.forEach((s, i) => s.addEventListener("click", () => { from = s; show(i); viewer.showModal(); }));
    $("#viewerPrev").addEventListener("click", () => show(at - 1));
    $("#viewerNext").addEventListener("click", () => show(at + 1));
    $("#viewerClose").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", (e) => { if (e.target === viewer || e.target.tagName === "FIGURE") viewer.close(); });
    viewer.addEventListener("close", () => { if (from) from.focus(); });
    viewer.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
    });
    let x0 = null;
    viewer.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    viewer.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---- motion: grids fade up one item after another; nothing else moves ---- */
  if (!reduced) {
    // grids rise into place one item after another
    $$(".cards, .trio, .counters, .services, .ladder, .call-list.wide, .ev-facts, .ev-goals, .ev-gallery").forEach((grid) => {
      grid.classList.remove("reveal");
      Array.from(grid.children).forEach((it, i) => {
        it.classList.remove("reveal");
        it.classList.add("rise");
        it.style.setProperty("--d", ((i % 3) * 110 + Math.floor(i / 3) * 60) + "ms");
      });
    });
    once($$(".rise"), (n) => {
      n.classList.add("in");
      setTimeout(() => n.classList.add("settled"), 1100 + parseInt(n.style.getPropertyValue("--d") || 0, 10));
    });
  }

  // thin reading-progress bar at the top; it only follows the scroll position
  const bar = el("div", "progress");
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  let pTick = false;
  const progress = () => {
    pTick = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(4) + ")";
  };
  addEventListener("scroll", () => { if (!pTick) { pTick = true; requestAnimationFrame(progress); } }, { passive: true });
  progress();
})();

/* ==== Calm scroll: the lakeside scene on the home page, and soft arrivals below it ====
   s is the scroll distance through the scene in screens, eased each frame. Every part reads the same s,
   so scrolling back plays it in reverse. The loop stops as soon as the scene has settled. */
(function () {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const calm = document.querySelector(".calm");
  if (calm) {
    const part = {};
    calm.querySelectorAll("[data-c]").forEach((n) => { part[n.dataset.c] = n; });
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const show = (n, o, y) => { n.style.opacity = o; n.style.translate = "0 " + y + "px"; };
    const move = (name, x, y) => { part[name].setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")"); };
    calm.classList.add("on");
    let s = 0, last = 0, running = false;
    const goal = () => Math.min(2, Math.max(0, -calm.getBoundingClientRect().top / innerHeight));

    function draw() {
      const rise = smooth(0, 1.9, s), join = smooth(1.02, 1.55, s), out = smooth(.18, .5, s);
      part.day.setAttribute("opacity", rise.toFixed(3));
      move("sun", 0, -150 * rise);
      move("far", 0, 26 * rise);
      move("mid", 0, 14 * rise);
      move("birds", 800 + 400 * (s / 2), 80 - 60 * rise);
      part.birds.setAttribute("opacity", smooth(.25, .55, s).toFixed(3));
      move("tree", 60 * rise, -46 * rise);
      move("head", 0, 9 * (1 - join));
      move("two", 90 * (1 - join), 0);
      part.two.setAttribute("opacity", smooth(1.02, 1.35, s).toFixed(3));
      show(part.copy, 1 - out, -40 * out);
      part.copy.style.visibility = out === 1 ? "hidden" : "";
      show(part.line1, smooth(.5, .74, s) * (1 - smooth(.98, 1.18, s)), 26 * (1 - smooth(.5, .8, s)) - 26 * smooth(.98, 1.2, s));
      show(part.line2, smooth(1.24, 1.5, s), 26 * (1 - smooth(1.24, 1.56, s)));
    }
    function frame(now) {
      const g = goal(), dt = Math.min(60, now - last || 16);
      last = now;
      s += (g - s) * (1 - Math.exp(-dt / 160));
      if (Math.abs(g - s) < .0008) s = g;
      draw();
      if (s !== g) requestAnimationFrame(frame); else running = false;
    }
    const wake = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
    s = goal();
    draw();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    new IntersectionObserver(([e]) => calm.classList.toggle("still", !e.isIntersecting)).observe(calm);
  }

  // Blocks further down arrive softly, once. Anything already on screen is left alone.
  if (!document.body.classList.contains("plain")) return;
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("here"); seen.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -7% 0px" });
  document.querySelectorAll("main > section:not(.calm) > .wrap > *, .h-says > li, .h-group, .cards.init > .card, .ladder > .step").forEach((n) => {
    if (n.matches(".h-says, .cards.init, .ladder, dialog, [hidden]") || n.getBoundingClientRect().top < innerHeight) return;
    n.classList.add("soft-in");
    seen.observe(n);
  });
})();
