# Priya Singh portfolio (React + Vite)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

Routes: `/`, `/works`, `/case-studies`, `/case-studies/:slug`, `/about`.
Edit all copy in `src/data/content.js`. Keys: arrows navigate, Esc goes back.
Host on any static host with an SPA fallback to index.html.

## Diary prototype (`/diary/`)

A scrapbook diary that installs on a phone: plain HTML, CSS and JavaScript in `public/diary`, copied into the build as is.

- Add `?today=2027-03-10` to the address to pretend it is another day.
- `app.js` pages and page turning, `store.js` saving and backups, `picture.js` vision board and share pictures, `art.js` stickers and month themes, `sw.js` offline.
- Entries live in the browser's IndexedDB on that one device, tied to the web address. Moving the app to another address starts an empty diary, so save a backup first.
- When you change the files, bump `CACHE` in `sw.js`.

## VIBE prototype (`/vibe/`)

A mood-matching app: pick a feeling, and the scene, jokes, plans, events, evenings to host and films follow it. Plain HTML, CSS and JavaScript in `public/vibe`, copied into the build as is. Friends, events, places and replies are sample data in `data.js` and `map.js`.

- `app.js` screens and actions, `data.js` moods, matching, plans, jokes, films and evenings, `faces.js` characters, mood scenes, covers and icons, `map.js` the drawn map and events, `camera.js` aura reading, filters and share cards, `sw.js` offline.
- Add `?demo` to skip the first visit, `?now=18:10` to pretend it is another time, `?sample` to use the drawn portrait instead of the camera, `?still` to stop friends changing mood.
- When you change the files, bump `CACHE` in `sw.js`.

## Trackmax prototype (`/trackmax/`)

A working version of the Gantt view from the Trackmax case study: plain HTML, CSS and JavaScript in `public/trackmax`, copied into the build as is. All lines, places, machines and jobs are invented in `data.js`. Changes are kept in the browser's localStorage.

## Workflow Builder prototype (`/workflow/`)

Build an approval workflow, change a possession, and answer the notifications it raises. Plain HTML, CSS and JavaScript in `public/workflow`, copied into the build as is. `engine.js` runs the workflows and `data.js` holds the sample data, all invented. Emails are shown, never sent. Changes are kept in the browser's localStorage.

## Virtual try-on prototype (`/try-on/`)

The try-on flow of 3M Wear it Right, from its Figma file: scan a face, get respirators suggested, see one on the wearer and compare. Plain HTML, CSS and JavaScript in `public/try-on`, copied into the build as is. The scan is simulated, no camera is used, and the ratings and fit factors are sample values from the design.

- `data.js` respirators, `draw.js` where the face sits in the portrait, `img/` pictures. To change the portrait, replace `wearer.jpg` and the two `n95-*.webp` overlays.
- The portrait is by drobotdean on Magnific. Its free licence needs the credit shown on the prototype and the case study.
