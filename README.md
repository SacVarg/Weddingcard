# Merin & Gheevar — Wedding Invitation

A static, mobile-first wedding invitation for GitHub Pages. No build tools or server-side runtime are required.

**Live URL:** https://sacvarg.github.io/Weddingcard/

## Files
- `index.html` — semantic page structure, accessibility, SEO and social metadata.
- `style.css` — responsive midnight-green, antique-gold and Kasavu-inspired visual system.
- `script.js` — event data, countdown, calendar export, venue QR codes, optional music/gallery configuration and animation setup.
- `assets/vendor/gsap.min.js` and `ScrollTrigger.min.js` — local GSAP animation libraries.
- `assets/vendor/qrcode.min.js` — local QRCode.js library.
- `assets/og.svg` — social-sharing artwork.
- `.nojekyll` — tells GitHub Pages not to run Jekyll processing.

All local references are relative, so the project works at the GitHub Pages project path.

## GitHub Pages deployment
In repository **Settings → Pages**, select **Deploy from a branch**, choose branch `main` and folder `/(root)`, then save. GitHub Pages may take a few minutes to publish after the first setup.

## Edit the invitation
Open `script.js` and edit the `CONFIG` object:
- `events`: dates, times, venue names, map search locations and calendar event durations.
- `galleryImages`: add paths to uploaded photographs, such as `assets/gallery/photo-1.jpg`.
- `musicSrc`: add a licensed local audio file path, such as `assets/music.mp3`. The music control appears only when a source is configured.
- `livestreamUrl`: reserved for a broadcast link once one is actually available. The page intentionally shows a coming-soon placeholder until then.

Times are written with the India Standard Time offset (+05:30). The calendar button downloads all four celebrations as an `.ics` file. Venue QR codes point to Google Maps search directions for each venue.

## Motion and accessibility
GSAP and ScrollTrigger are loaded from local files. Scroll-triggered reveals and the hero entrance automatically respect `prefers-reduced-motion`. The invitation includes a skip link, labelled navigation, focus styles, descriptive QR labels, and semantic sections.

## Before sharing with guests
1. Confirm the four event dates, times, venue spellings and map destinations.
2. Add approved photographs and licensed music if desired.
3. Add the livestream URL only when it is ready.
4. Open the deployed site on a phone and desktop and scan each venue QR code with a second device.
