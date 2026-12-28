# Wellness at IIT Bombay: plain static files served by Nginx. No build step, no database.
# Security update: change the version below, push, and ask WMC to redeploy.
# Newest stable version: https://nginx.org/en/download.html
FROM nginx:1.30.9-alpine-slim

COPY nginx.conf /etc/nginx/nginx.conf

# Only the website itself. A new kind of file has to be added here to go live.
RUN rm -rf /usr/share/nginx/html/*
COPY *.html styles.css script.js garden.js play.js site-chrome.js /usr/share/nginx/html/
COPY images/ /usr/share/nginx/html/images/

# Runs without root, so it listens on 8080 instead of 80
USER nginx
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
