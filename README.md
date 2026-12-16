# Maily Open Tracking Lab

A tiny Netlify proof of concept for email open tracking.

## Endpoint

`GET /.netlify/functions/open?id=<tracking-id>`

The function logs a structured `tracked_open` event with the tracking ID, timestamp, user-agent and referrer, then returns a transparent 1×1 GIF.

## Deploy

Deploy this repository as a Netlify site. No build command or external dependencies are required.

## Verify

Open the site and inspect the Netlify Function logs for `event: "tracked_open"`. The page also loads a sample pixel automatically.

## Limitations

This is a mechanism test, not a mail sender or analytics product. Function logs are the event store and are not a durable analytics database. Email opens are approximate: image proxies, privacy features and automated scanners can request the pixel without a human reading the message.