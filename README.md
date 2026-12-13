# Merin & Gheevar — Wedding Invitation

A static, mobile-first invitation for GitHub Pages. Existing event and family content is retained, with the visual system updated to the Kerala Jewel Festival direction.

## Files
- `index.html` — semantic invitation, sections, accessibility and social metadata.
- `style.css` — jewel-toned visual system, responsive glass cards and motion styling.
- `script.js` — CONFIG, map fallback, venue QR codes, countdown, calendar export, optional media and WebGL aurora.
- `assets/vendor/qrcode.min.js` — locally hosted QRCode.js.
- `assets/og.svg` — social preview artwork.
- `.nojekyll` — disables Jekyll processing.

## GitHub Pages
The intended deployment is **Deploy from a branch → main → /(root)**. Check Settings → Pages to confirm the repository's current Pages source; this repository connection does not expose a verified Pages configuration state.

## How to edit
Open `script.js` and edit the `CONFIG` object:
- `events`: each event includes title, date, time, start/end (with +05:30 IST), venue, locality, tone and `mapUrl`.
- `mapUrl`: use the supplied Google Maps URL. If it is an empty string, the site builds a Google Maps search URL from the venue and locality. Event buttons, venue buttons, QR codes and calendar locations use this resolved destination.
- `LIVESTREAM_URL`: paste the livestream URL when available. When empty, the page shows “Link coming soon”.
- `musicSrc`: defaults to `assets/music.mp3`; upload that file to enable the music toggle. The control hides if the file is missing or cannot load. Music begins only when a guest taps “Tap to open”, fades in, and can be paused/resumed from the floating glass control.
- `galleryImages`: add uploaded image paths, e.g. `["assets/gallery/photo-1.jpg"]`. The gallery remains collapsed by default.

All event times are India Standard Time (+05:30). The calendar downloads all four events.

## Motion, performance and accessibility
The aurora uses a lightweight custom WebGL shader, with a CSS fallback if WebGL is unavailable. The desktop event sequence uses a pinned horizontal transform rail; at tablet/mobile sizes it becomes a vertical stack. Ecclesiastes lines illuminate on entry and the closing scene triggers a restrained particle finale. Device pixel ratio is capped at 1.5; the animation pauses when the tab is hidden and respects reduced-motion preferences. The QR library is local. The current smooth-scroll experience uses native smooth scrolling and scroll-linked transforms; the official Lenis package is not bundled in this build. Semantic landmarks, skip navigation, focus styles and responsive layouts are included.

## Before sharing
1. Confirm all event details and map destinations.
2. Upload optional licensed `assets/music.mp3` and approved gallery photographs.
3. Add `LIVESTREAM_URL` when ready.
4. Confirm GitHub Pages is publishing from `main` at the repository root and test all QR codes on a phone.


## Royal garden visual redesign

The `royal-garden-redesign` branch adds a separate visual layer without changing the existing invitation copy, event configuration, RSVP/venue destinations, countdown, calendar export, gallery, livestream, or music logic.

- `scene.css`, `scene-layout-fix.css`, `scene-gate.css` — watercolor parchment palette, centered portrait stage, arch framing, layered illustration positioning, responsive layout and reduced-motion styling.
- `scene.js` — preloads the illustration layers, runs the configurable 23-second opening, draws butterflies on one DPR-aware canvas, provides Skip intro, stores the once-per-session flag, and reveals the existing content sections on scroll.
- `assets/scene/` — separate transparent SVG placeholders. Replace the placeholder artwork while retaining the filenames and viewBoxes.

### Artwork to supply

Replace the SVG placeholders with final transparent WebP or SVG illustrations:
`arch.svg`, `foliage-left.svg`, `foliage-right.svg`, `flower-spikes.svg`, `fern.svg`, `parrot.svg`, `balustrade.svg`, `bushes.svg`, `cactus-banana.svg`, `peacock.svg`, `lotus-leaves.svg`, `water-strip.svg`, `crest.svg`, and `couple.svg`.

The parchment texture and butterfly swarm are generated in CSS/canvas, so they do not need separate image files. Keep each illustration on a transparent background, export at roughly 2x its displayed dimensions, and optimize for mobile delivery.
