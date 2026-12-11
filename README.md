# LukFlix

A small, responsive TV show discovery site built with HTML, CSS, and vanilla JavaScript. Browse and search shows from the [TVmaze API](https://www.tvmaze.com/api), open available trailers, create a local demo account, and manage a watchlist.

## Run locally

The project has no build step or package dependencies. Start a local static web server from this folder, then open its address in a browser. For example, with Python installed:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Notes

- Account and watchlist data are stored in the browser's `localStorage`; they are not synced between devices.
- This is a front-end demo. Do not use a real password or sensitive personal information.
- Show listings require an internet connection and are provided by TVmaze. Trailer links are available for selected shows.

## Project files

- `index.html` — home page and show listing
- `index2.html`, `index3.html` — sign-up and log-in pages
- `index4.html`, `index5.html` — watchlist and profile pages
- `trailer.html` — trailer player
- `css/` — page styles
- `js/` — page behavior
