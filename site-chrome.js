/* The header and footer of every page. Change them here and every page follows.
   Phone numbers, emails and booking live on ONE page only, get-help.html (the crisis number is also on wrt.html,
   and the footer has the crisis number, the address and the wellness email). Please keep it that way:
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
    ["team.html", "Team"],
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
      '<a class="btn help" href="get-help.html"' + here("get-help.html") + ">Connect</a>" +
    "</div></header>");

  var EXPLORE = ["care.html", "flourishing-hub.html", "shine.html", "rise.html", "wrt.html", "events.html", "team.html"];
  var explore = NAV.filter(function (n) { return EXPLORE.indexOf(n[0]) >= 0; }).concat([["get-help.html", "Connect"]])
    .map(function (n) { return '<li><a href="' + n[0] + '"' + here(n[0]) + ">" + n[1] + "</a></li>"; }).join("");

  window.SITE_FOOTER =
    '<footer class="foot"><div class="wrap">' +
      '<p class="foot-now"><span>Need someone now?</span> <a href="tel:+918356810252">WRT, 24x7: <b>+91 8356-810252</b></a></p>' +
      '<div class="foot-in">' +
        '<div><p class="foot-name">Student Wellness, IIT Bombay</p>' +
          "<address>Student Wellness Centre<br>6th floor, New Student Activity Centre<br>IIT Bombay, Powai, Mumbai 400076</address>" +
          '<p><a class="mail" href="get-help.html">wellness [at] iitb [dot] ac [dot] in</a></p></div>' +
        '<nav aria-label="Explore"><h2>Explore</h2><ul class="foot-two">' + explore + "</ul></nav>" +
        '<nav aria-label="IIT Bombay sites"><h2>IIT Bombay</h2><ul>' +
          '<li><a href="https://swc.iitb.ac.in" target="_blank" rel="noopener">Student Wellness Centre</a></li>' +
          '<li><a href="https://www.flourishing-iitb.org" target="_blank" rel="noopener">Flourishing Hub portal</a></li>' +
          '<li><a href="https://www.iitb.ac.in" target="_blank" rel="noopener">IIT Bombay</a></li></ul></nav>' +
      "</div>" +
      // The photo credit is required by its licence for as long as images/hero.jpg is the share image.
      '<p class="foot-small"><span>© ' + new Date().getFullYear() + ' Student Wellness, IIT Bombay</span> <span>Share image: <a href="https://commons.wikimedia.org/wiki/File:Main_building_in_IIT_Bombay.jpg" target="_blank" rel="noopener">Main Building</a> by Shishirdasika, CC BY-SA 4.0, cropped</span></p>' +
    "</div></footer>";
})();
