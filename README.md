# Wellness at IIT Bombay

A static website built from the web team brief, split into pages. No framework, no database, no build step.

- `index.html`: Home, a short summary (hero, Wellness at a Glance, Our Work, the Director's and Associate Dean's messages, Our Team, links to every page)
- `about.html`: Our Work and the leadership messages
- `initiatives.html`: Our Initiatives, all nine side by side
- One page per initiative: `care.html`, `online-counselling.html`, `wellness-response-team.html`, `psychiatry.html`, `flourishing-hub.html`, `shine.html`, `rise.html`, `wellbeing-ambassadors.html`, `student-mentors.html`. They share one layout (hero with "At a glance", sections, previous/next and all initiatives), so change them together. Facts come from swc.iitb.ac.in and flourishing-iitb.org; anything unconfirmed shows as a placeholder.
- `get-help.html`: How to Get Help
- `people.html`: core team, Advisory Board, Wellness and Flourishing Counselling Teams (`COUNSELLING_TEAMS` in script.js) and Student Body (Wellbeing Ambassadors)
- `reports.html`: reports and Activity Highlights
- `events.html`: Events, featuring the 2nd National Wellbeing Conclave 2025 (content and photos from swc.iitb.ac.in/NWC2025; photos in `images/events/`). The home page shows it under "Recent Events".
- `styles.css`: all styling
- `script.js`: page behaviour and all editable data
- `images/`: photographs

- `site-chrome.js`: the header, footer and "Get help now" panel, shared by every page, including the Initiatives and Get Help dropdown menus. Change them here once.

## Updating numbers and links
Edit the data at the top of `script.js`. A value of `null` shows as a placeholder such as `[XX]`. Do not publish with placeholders.

- `WELLNESS_DATA`: counts, helplines, booking links and the "as of" month
- `REPORTS`: reports and calendars, added in one place
- `ADVISORY_BOARD`: names, designations, affiliations and photographs
- `HIGHLIGHTS`: Activity Highlights captions and photographs
- `STUDENT_BODY`: Institute, Hostel and Department Wellbeing Ambassadors
- `CALL_LIST`: the tap-to-dial numbers in the help panel and on the Get Help page
- `SERVICES`: hours, how to reach and location for each service on the Get Help page

## Before launch
Confirm the WRT number, email and booking link. Block 9 (Voices) stays out until real, consented, anonymised testimonials are supplied.

The hero is a Wikimedia Commons photo (CC BY-SA 4.0), credited in the footer. Keep the credit until it is replaced with the Institute's own photo.

## Running on the IIT Bombay server
- `Dockerfile`: packs the website files with Nginx. The container listens on port **8080** and runs without root.
- `nginx.conf`: security headers, compression and caching.
- `.dockerignore`: lets only the website files into the container.

Try it locally: `docker build -t wellness .` then `docker run --rm -p 8080:8080 wellness`, and open http://localhost:8080.

Once a month, compare the version in `Dockerfile` with the stable version on https://nginx.org/en/download.html. If it is newer, change it, test, push, and ask WMC to redeploy.
