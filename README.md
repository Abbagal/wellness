# Wellness at IIT Bombay

A static website. No framework, no database, no build step.

## Pages
- `index.html`: Home. The garden, then three ways in.
- `get-help.html`: phone numbers, emails, timings and booking.
- `flourishing-hub.html`: workshops, the Wellness Course, other courses, RISE IITB.
- `community.html`: ambassadors, mentors, Faculty Team, SHINE, quiet places on campus.
- `people.html`: leadership and teams.
- `events.html`: the 2nd National Wellbeing Conclave and the calendar link.
- `about.html`: how we work, how it grew, reports.

## Shared files
- `site-chrome.js`: header menu and footer for every page.
- `script.js`: phone menu, email box, photo viewer, soft arrivals.
- `garden.js`: the flowers that open under the pointer or finger.
- `play.js`: lively headings, opening panels, the workshop flower, the timeline, the photo ring and the team strip.
- `styles.css`: colours are at the top. Greens, with rose, marigold and lilac as accents. No blue.

## The sky and the page colours
The sky follows the visitor's clock. To preview it, add `?time=morning`, `day`, `evening`, `night` or `late` to any address.
Each page has one flower colour, set by the class on `<body>`: `rose`, `sun`, `lilac` or `sage`.
The feelings on the home page are a plain list in `index.html`. Nothing a visitor picks is saved or sent.

## Two rules
1. Every fact is written once. Contact details go on `get-help.html` only; other pages link to it. The two Flourishing Hub emails are on `flourishing-hub.html`.
2. Nothing is published with a placeholder such as `[XX]`. Leave it out until it is confirmed.

Text is edited directly in the HTML pages. Comments there show where to add a person or a report.

Pages that were merged redirect to their new place. The list is in both `nginx.conf` (IITB server) and `vercel.json` (preview site).

The share image `images/hero.jpg` is a Wikimedia Commons photo (CC BY-SA 4.0), credited in the footer. Keep the credit while it is used.

## Running on the IIT Bombay server
- `Dockerfile`: packs the website files with Nginx. The container listens on port **8080** and runs without root.
- `nginx.conf`: security headers, compression and caching.
- `.dockerignore`: lets only the website files into the container.

Try it locally: `docker build -t wellness .` then `docker run --rm -p 8080:8080 wellness`, and open http://localhost:8080.

Once a month, compare the version in `Dockerfile` with the stable version on https://nginx.org/en/download.html. If it is newer, change it, test, push, and ask WMC to redeploy.
