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
