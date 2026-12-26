# Fålla

**Live site: https://ltd-2005.github.io/falla/**

A fictional Swedish clothing brand. Static site, no framework.

- `npm install`, then `npm run build` writes the finished site to `dist/`. Any static host can serve it.
- Words, products, stores and the 50 photo slots: `src/data.mjs`. Page layouts: `src/pages.mjs`. Look: `src/site.css`.
- `node build.mjs --preview` makes a second copy in `preview/` with the 3D models packed as text, for hosts that refuse `.glb` files.
- Every push to `main` builds the site and puts it on GitHub Pages (the `gh-pages` branch).
- Motion: `src/js/main.js`. Cloth background and titles: `src/js/fabric.js`. The three garments: `src/js/stage.js`.
- Photos: replace `public/images/img-01.jpg` to `img-50.jpg`, keeping the names. Sizes are in `PHOTOS.md`.
- `npm run placeholders` redraws the placeholder photos, and overwrites whatever is in `public/images`.
- Checks (need Chromium in `CHROME_PATH` and a local server): `scripts/check.mjs`, `scripts/clip.mjs`, `scripts/shots.mjs`.

3D models, CC BY 4.0, credited on the site: "Wool Coat" by 3DECraft, "Puffer Jacket" by sivayuce, "Beanie" by oluwaphemi (Sketchfab). Labels on the coat were painted out.
