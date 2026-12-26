# Fålla

**Live site: https://ltd-2005.github.io/falla/**

A fictional Swedish clothing brand. Static site, no framework.

- `npm install`, then `npm run build` writes the finished site to `dist/`. Any static host can serve it.
- Words, products and stores: `src/data.mjs`. The 50 photos, their batches and prompts: `src/photos.mjs`. Page layouts: `src/pages.mjs`. Look: `src/site.css`.
- `node build.mjs --preview` makes a second copy in `preview/` with the 3D models packed as text, for hosts that refuse `.glb` files.
- Every push to `main` builds the site and puts it on GitHub Pages (the `gh-pages` branch).
- Motion: `src/js/main.js`. Cloth background and titles: `src/js/fabric.js`. The three garments: `src/js/stage.js`.
- Prompts for all 50 photos: `PHOTOS.md`, in eight batches. `npm run prompts` writes it again from the photo list and the crops measured on the built site (serve `dist/` on port 8123 first).
- Add photos: name each file with its prompt number, for example `12-isdal-snow-shop.jpg`, put them in a folder and run `npm run photos -- <folder>` (add `--trim` to cut a plain border, `--mark` to take out the star Gemini puts in the lower right corner; use `--mark` only once, on fresh files). Numbers follow the batches, and the number may be left out if the rest of the name is right. The originals land in `photos/`, the web sizes in `public/images/`, which is generated and not in git.
- `npm run placeholders` redraws all 50 placeholders in `photos/`, so it overwrites real photos there.
- `scripts/clean-models.mjs <folder>` turns the three downloaded garments into the ones on the site: it smooths the scans, evens out the colour, models the coat buttons, matches the jacket sleeves, adds the woven surfaces, and writes a full and a light copy of each. The downloaded originals are in the first commit, under `public/models/`.
- `public/sw.js` keeps photos and models in the visitor's browser. Add `?nosw` to the address to rule it out when something looks old.
- Checks (need Chromium in `CHROME_PATH` and a local server): `scripts/check.mjs`, `scripts/clip.mjs`, `scripts/shots.mjs`.

3D models, CC BY 4.0, credited on the site: "Wool Coat" by 3DECraft, "Puffer Jacket" by sivayuce, "Beanie" by oluwaphemi (Sketchfab). All three were changed: shapes smoothed, surfaces replaced, one jacket sleeve mirrored, and labels removed from the coat.
