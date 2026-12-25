# Isle of Cats: score counter

PWA that counts points for the board game Isle of Cats. Works offline.
Czech is the default language. A button on the first screen switches to English.

## Stack

Plain HTML, CSS and JavaScript in `index.html`. No build step, no dependencies.

Write each visible text as `L('czech','english')`. Static texts outside `#app` use `data-cs` and `data-en`.

## Run

    python3 -m http.server 8000 --bind 127.0.0.1

Open http://localhost:8000. The service worker needs https or localhost.

## Deploy

GitHub Pages serves the root of `main`. A push to `main` deploys.

When you change any file, raise the version in `CACHE` in `sw.js`. If you do not, installed apps keep the old files.
