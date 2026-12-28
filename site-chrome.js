/* The header and footer of every page. Change them here and every page follows.
   Phone numbers, emails and booking live on ONE page only, get-help.html. Please keep it that way:
   other pages link there instead of repeating them. */
(function () {
  "use strict";
  var NAV = [
    ["index.html", "Home"],
    ["flourishing-hub.html", "Flourishing Hub"],
    ["community.html", "Community"],
    ["people.html", "People"],
    ["events.html", "Events"],
    ["about.html", "About"]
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
        '<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#E98BA0">' +
          [0, 60, 120, 180, 240, 300].map(function (a) { return '<ellipse cx="20" cy="10.5" rx="5.6" ry="9" transform="rotate(' + a + ' 20 20)"/>'; }).join("") +
        '</g><circle cx="20" cy="20" r="4.6" fill="#F6B73C"/></svg>' +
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
