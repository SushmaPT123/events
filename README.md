# einvite-builder

A mobile-first digital wedding invitation with **50 swappable templates**.

## Run

```bash
npm install
npm run dev
```

Open the printed URL. Use the dropdown at top-right to switch templates, or pass `?theme=navy-royal`.

## Customize

- **Content:** edit `src/data/invite.json` (names, dates, events, venue, gallery, music URL).
- **Templates:** `src/themes.js` lists the templates grouped Hindu / Muslim / Christian / Modern (Modern: Our Little Love Story, Happily Ever After, The Wedding Movie; Hindu etc.: Divine Muhurtham, Royal Vivaha, Mysore Elegance, Golden Kasavu, Raj Mahal, The Big Fat Punjabi Wedding, Shubho Bibaho, Mangalashtak, Garba & Forever, Eternal Nikah, Heavenly Vows). Each has its own SVG artwork (`src/art/Backdrop.jsx`), palette, particles, opening animation, hero layout, card style and wording.
  - New template = add a `T(...)` entry in `themes.js` (and a drawing in `Backdrop.jsx` if it needs new art).
  - Real AI images: see **ART-GUIDE.md** for exactly what to create, then map them in `artwork` in `themes.js`.
- **Sections:** `src/sections/*.jsx`. Reorder or remove them in `src/App.jsx`.
- **RSVP:** `api/rsvp.js` is a Vercel function. Set `RSVP_WEBHOOK_URL` (e.g. a Google Apps Script URL) to store responses.

## Deploy

Push to GitHub and import into Vercel, or run `npx vercel`.

Remove `<ThemePicker />` in `src/App.jsx` before sharing with guests, or keep it for a template showcase.

## Ideas to extend

- Illustrated background art per theme (add an `art` field in `themes.js`).
- More layouts: curtain-open envelope, video intro, multi-language toggle.
- One `invite.json` per client, selected by URL slug.
