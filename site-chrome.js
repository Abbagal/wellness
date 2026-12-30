/* The header and footer of every page. Change them here and every page follows.
   Phone numbers, emails and booking live on ONE page only, get-help.html (the crisis number is also on wrt.html). Please keep it that way:
   other pages link there instead of repeating them. */
(function () {
  "use strict";
  var NAV = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["care.html", "CARE"],
    ["flourishing-hub.html", "Flourishing Hub"],
    ["shine.html", "SHINE"],
    ["rise.html", "RISE"],
    ["wrt.html", "WRT"],
    ["community.html", "Community"],
    ["people.html", "People"],
    ["events.html", "Events"]
  ];
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (page.indexOf(".") < 0) page += ".html";
  function here(href) { return href === page ? ' aria-current="page"' : ""; }

  var links = NAV.map(function (n) { return '<li><a href="' + n[0] + '"' + here(n[0]) + ">" + n[1] + "</a></li>"; }).join("");

  // The sky follows the visitor's clock. To preview: add ?time=morning, day, evening, night or late to the address.
  var ask = /[?&]time=(morning|day|evening|night|late)\b/.exec(location.search), h = new Date().getHours();
  var time = ask ? ask[1] : h >= 22 || h < 4 ? "late" : h < 5 || h >= 19 ? "night" : h < 9 ? "morning" : h < 16 ? "day" : "evening";
  document.documentElement.classList.add(time);
  if (time === "late") document.documentElement.classList.add("night");

  document.currentScript.insertAdjacentHTML("afterend",
    '<header class="top"><div class="top-in">' +
      '<a class="logo" href="index.html" aria-label="Wellness at IIT Bombay, home">' +
        '<img src="images/iitb-logo.webp" width="180" height="176" alt="">' +
        "<span>Wellness<small>IIT Bombay</small></span></a>" +
      '<button class="menu" type="button" aria-expanded="false" aria-controls="nav"><span></span><span></span><b class="sr">Menu</b></button>' +
      '<nav id="nav" aria-label="Main"><ul>' + links + "</ul></nav>" +
      '<a class="btn help" href="get-help.html"' + here("get-help.html") + ">Get help</a>" +
    "</div></header>");

  window.SITE_FOOTER =
    '<footer class="foot"><div class="wrap foot-in">' +
      '<p class="foot-name">Student Wellness, IIT Bombay</p>' +
      '<ul><li><a href="https://swc.iitb.ac.in" target="_blank" rel="noopener">Student Wellness Centre</a></li>' +
      '<li><a href="https://www.flourishing-iitb.org" target="_blank" rel="noopener">Flourishing Hub portal</a></li>' +
      '<li><a href="https://www.iitb.ac.in" target="_blank" rel="noopener">IIT Bombay</a></li></ul>' +
      '<p class="foot-small">This site has no sign-ups, no forms and no tracking, and keeps none of your data. Share image: <a href="https://commons.wikimedia.org/wiki/File:Main_building_in_IIT_Bombay.jpg" target="_blank" rel="noopener">Main Building</a> by Shishirdasika, CC BY-SA 4.0, cropped.</p>' +
    "</div></footer>";
})();
