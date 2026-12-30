# Wellness at IIT Bombay

A static website. No framework, no database, no build step.

## Pages
- `index.html`: Home. The flower garden, the work in four numbers, the tree of initiatives, the national role and our leadership.
- `get-help.html`: phone numbers, emails, timings and booking.
- `care.html`, `shine.html`, `rise.html`, `wrt.html`: one page for each initiative, from the November 2026 slides.
- `flourishing-hub.html`: workshops, the Wellness Course and other courses.
- `community.html`: ambassadors, mentors, faculty, peer circles, Yogastha and quiet places.
- `team.html`: leadership and teams.
- `events.html`: the 2nd National Wellbeing Conclave and the calendar link.
- `about.html`: how we work, how it grew, reports.

## Shared files
- `site-chrome.js`: header menu and footer for every page.
- `script.js`: phone menu, email links, photo viewer, soft arrivals.
- `garden.js`: the flowers that open under the pointer or finger.
- `home.js`: the breathing flower and the sky button on the home page.
- `scenes.js`: the five living pictures: plant, paths, lamps, sun and mandala. Chosen by `data-scene` on the list.
- `play.js`: lively headings, opening panels, the timeline, and the home page tree.
- `styles.css`: colours are at the top. Greens, with rose, marigold and lilac as accents. No blue.

## The sky and the page colours
The sky follows the visitor's clock. To preview it, add `?time=morning`, `day`, `evening`, `night` or `late` to any address.
Each page has one flower colour, set by the class on `<body>`: `rose`, `sun`, `lilac` or `sage`.

## Three rules
1. Emails are written as `<a class="mail">name [at] iitb [dot] ac [dot] in</a>`; `script.js` makes them clickable.
2. Every fact is written once. Contact details go on `get-help.html` only; other pages link to it. The crisis number is also on `wrt.html`. The two Flourishing Hub emails are on `flourishing-hub.html`.
3. Nothing is published with a placeholder such as `[XX]`. Leave it out until it is confirmed.

Text is edited directly in the HTML pages. Comments there show where to add a person or a report.

Pages that were merged redirect to their new place. The list is in `vercel.json`, which works on the preview site only.

The share image `images/hero.jpg` is a Wikimedia Commons photo (CC BY-SA 4.0), credited in the footer. Keep the credit while it is used.

## Running on the IIT Bombay server
Plain static files: copy every `.html`, `.css` and `.js` file and the `images` folder to the web server. No build step.

The earlier container files and their security headers are in the git tag `site-before-docker-removed` on GitHub.
