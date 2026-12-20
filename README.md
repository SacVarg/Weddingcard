# Merin & Gheevar — A Promise Before God

A single-file, self-contained cinematic wedding invitation for **Merin & Gheevar** ("A Promise Before God"), presented bride-first from Merin's family side.

**Live site:** https://sacvarg.github.io/Weddingcard/

## What is in this repository

- `index.html` — the complete invitation: HTML, CSS, JavaScript, embedded fonts, original SVG artwork and the composed Web Audio instrumental all live in this one file. No build step, no backend, no external requests.
- `.nojekyll` — tells GitHub Pages to serve the files as-is.

Everything else (the previous Royal Garden fixed-stage invitation) remains in the repository history if you ever need to reference it.

## The experience

- **Opening:** blurred backdrop, ivory hardcover with a gold cross, arch and lilies, tap-to-open 3D book reveal, then an inner page with the invitation title. Music starts only after the guest taps.
- **Welcome** with the exact invitation message and 1 Corinthians 13:13.
- **The Bride & The Groom** — Merin first, then Gheevar, with both families' details.
- **Engagement** (featured first event): Monday, 28 December 2026, 4:30 PM at Little Flower Syro-Malabar Church, Kurumassery; reception 6:30 PM at Kurumassery Panchayath Community Hall.
- **Golden tassel date reveal** that uncovers the wedding date.
- **Madhuramveppu:** Sunday, 27 December 2026 from 6:30 PM at the Bride's Residence, Kannampuzha House, Kurumassery, Angamaly.
- **Wedding:** Saturday, 02 January 2027, 2:30 PM at Galeelakunnu St. Mary's Jacobite Syrian Church, Ooramana, Ernakulam, Kerala; reception 6:30 PM at The ARC Convention Center, Poothrika, Aikaranad South.
- **Live countdown** to 2:30 PM IST on 02 January 2027, which switches to "TODAY IS THE DAY!" on the day.
- **Gallery** — swipeable carousel with full-screen viewer, captions and keyboard controls. Illustrated keepsake plates are shown until photos are added.
- **Venues** — four cards with exact names, addresses and Google Maps directions.
- **Blessing** — closing message, families' sign-off, and an animated golden heart.
- **Floating music control** with play/pause, mute/unmute, fades and an animated indicator. Never autoplays.
- **Calendar downloads** — five `.ics` files (Madhuramveppu, engagement ceremony & reception, wedding ceremony & reception) using `Asia/Kolkata`, with no invented end times or contacts.
- **Accessibility:** responsive from small phones upward, keyboard-operable, lightbox focus trap, and `prefers-reduced-motion` support.

## Adding your own photos and music

Open `index.html` and find the `MEDIA` configuration block near the top of the `<script>` (search for `var MEDIA = {`). Update it with your own paths:

```js
var MEDIA = {
  photos: [
    'photos/01-engagement.jpg',
    { src: 'photos/02-haldi.jpg', caption: 'Our engagement day' }
  ],
  bridePhoto: 'photos/merin.jpg',
  groomPhoto: 'photos/gheevar.jpg',
  couplePhoto: 'photos/couple.jpg',
  music: 'audio/our-song.mp3',
  musicTitle: 'A Promise Before God — Instrumental'
};
```

- The **first photo** is also used, softly blurred, behind the opening cover.
- A plain string uses the neutral caption *"A cherished moment in our story."*; an object lets you set a custom caption.
- Put photo files in `photos/` and audio in `audio/` in this repository, then commit and push to `main`.
- Any missing or broken photo falls back to the illustrated plate; a missing or broken audio file falls back to the built-in instrumental.

## Deployment

GitHub Pages serves `index.html` from the root of `main`. To update the invitation, edit `index.html`, commit and push to `main`; no build or workflow is required.
