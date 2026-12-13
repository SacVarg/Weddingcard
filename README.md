# Merin & Gheevar — Royal Garden Wedding Invitation

A single continuous, fixed-stage invitation. The landing crest opens into one illustrated Indian royal-garden arch; all eight rooms remain inside that same arch world. The page itself never scrolls or falls back to the former stacked webpage.

## Runtime structure

- `index.html` — metadata and the single-stage runtime entry point. No legacy section markup.
- `content.js` — existing invitation wording, family information, event data, calendar details, venue destinations, QR inputs, gallery and livestream settings.
- `scene.config.js` — 1080 × 1920 design system, safe-area coordinates, intro timing and one placement record per positioned scene layer.
- `arch-scene.js` — builds the landing, nine scene panels (intro tableau + eight rooms), preloads the SVGs behind a loader, drives the configurable intro timeline and four parallax camera tracks, pauses ambient loops outside the active and adjacent rooms, and handles countdown, event/venue carousels, QR codes, calendar download, gallery overlay, hash navigation and gestures.
- `arch-scene.css` — fixed-stage layout, parchment palette, arch-safe typography and responsive styling.
- `arch-scene-motion.css`, `arch-scene-details.css`, `arch-scene-entrance.css`, `arch-scene-reduced.css`, `arch-scene-responsive.css`, `arch-scene-transitions.css`, `arch-scene-variations.css`, `arch-scene-viewport.css`, `arch-scene-navigation.css`, `arch-scene-parallax.css` — intro choreography, peacock/couple entrance, staggered reveals, foil shine, scaled-layout tuning, room transitions and reduced-motion crossfades.
- `arch-scene-fixes.js`, `arch-scene-input.js`, `arch-scene-debug.js` — intrinsic SVG anchoring, safe-area scroll handling, keyboard/touch input and active-scene debug bounds.
- `.github/workflows/visual-qa.yml`, `qa/visual-qa.mjs` — Playwright screenshots and browser interaction checks at the four requested viewport sizes.
- `assets/vendor/qrcode.min.js` — local QRCode.js library.
- `assets/music.mp3` — optional wedding music, started only by the guest's opening gesture.
- `assets/og.svg` — social preview image.
- `.nojekyll` — GitHub Pages configuration.

## Content fidelity

The content data was extracted from the previous `index.html` and `script.js`. Existing family wording, Bible verse, Malayalam and German lines, event titles/dates/times/venues, the one supplied map URL, calendar start/end times, and all configured copy are retained. The original code did not contain event descriptions, a livestream URL, gallery image paths, or map URLs for three of the four events; those remain empty rather than being invented. Venue QR codes are generated from the same map destination used by each Open map link. If a venue has no supplied map URL, the existing Google Maps search fallback is used.

Edit `content.js` to update the content. Set `livestream.url` when the stream is ready and add image paths to `gallery.images` when approved photographs are available.

## Stage and coordinates

The design stage is 1080 × 1920. All listed x/y/w values are design units. SVG aspect ratios are preserved; the debug layer calculates each height from the actual SVG intrinsic dimensions. The viewport uniformly scales the stage to fit both width and height. On desktop it remains a centered portrait stage with parchment around it; on taller phones it sits flush to the bottom so the water strip reaches the viewport edge while parchment extends above.

### Complete `/assets/` inventory

| File | Type | Intrinsic size / details |
|---|---|---:|
| `assets/music.mp3` | MP3 | 5,419,858 bytes |
| `assets/og.svg` | SVG | width 1200, height 630, viewBox `0 0 1200 630` |
| `assets/scene/arch.svg` | SVG | 941 × 1672; viewBox `0 0 941 1672` |
| `assets/scene/balustrade.svg` | SVG | 2172 × 501; viewBox `0 0 2172 501` |
| `assets/scene/butterfly.svg` | SVG | 128 × 128; viewBox `0 0 128 128` |
| `assets/scene/bushes.svg` | SVG | 1945 × 761; viewBox `0 0 1945 761` |
| `assets/scene/cactus-banana.svg` | SVG | 1084 × 1292; viewBox `0 0 1084 1292` |
| `assets/scene/couple.svg` | SVG | 964 × 1413; viewBox `0 0 964 1413` |
| `assets/scene/crest.svg` | SVG | 1065 × 1360; viewBox `0 0 1065 1360` |
| `assets/scene/fern.svg` | SVG | 545 × 1844; viewBox `0 0 545 1844` |
| `assets/scene/flower-spikes.svg` | SVG | 780 × 1849; viewBox `0 0 780 1849` |
| `assets/scene/foliage-left.svg` | SVG | 932 × 1455; viewBox `0 0 932 1455` |
| `assets/scene/foliage-right.svg` | SVG | 970 × 1452; viewBox `0 0 970 1452` |
| `assets/scene/lotus-leaves.svg` | SVG | 1536 × 1008; viewBox `0 0 1536 1008` |
| `assets/scene/parrot.svg` | SVG | 974 × 1219; viewBox `0 0 974 1219` |
| `assets/scene/peacock.svg` | SVG | 1340 × 863; viewBox `0 0 1340 863` |
| `assets/scene/pillar.svg` | SVG | 941 × 1672; viewBox `0 0 941 1672` |
| `assets/scene/water-strip.svg` | SVG | 2153 × 730; viewBox `0 0 2153 730` |
| `assets/scene/readme.md` | Markdown | 1 byte (empty file) |
| `assets/vendor/README.md` | Markdown | 439 bytes |
| `assets/vendor/qrcode.min.js` | JavaScript | 19,927 bytes |

### SVG placement map

| Asset | x | y | width | anchor | z |
|---|---:|---:|---:|---|---:|
| arch.svg | 0 | 0 | 1080 | top-left | 1 |
| pillar.svg (left edge) | 0 | 960 | 1080 | center | 4 |
| pillar.svg (right edge) | 1080 | 960 | 1080 | center | 4 |
| fern.svg | 740 | -15 | 245 | top-left | 3 |
| flower-spikes.svg (left) | -60 | 1000 | 300 | top-left | 5 |
| flower-spikes.svg (right) | 850 | 1000 | 285 | top-left | 5 |
| parrot.svg | 65 | 980 | 170 | center | 7 |
| cactus-banana.svg | 625 | 1070 | 360 | top-left | 4 |
| bushes.svg | -70 | 1160 | 1220 | top-left | 8 |
| balustrade.svg | -30 | 1480 | 1140 | top-left | 9 |
| water-strip.svg | -40 | 1720 | 1160 | top-left | 2 |
| foliage-left.svg | -170 | 1035 | 490 | top-left | 11 |
| foliage-right.svg | 760 | 1030 | 500 | top-left | 11 |
| lotus-leaves.svg | 700 | 1620 | 490 | top-left | 10 |
| peacock.svg | 25 | 1500 | 420 | bottom-left | 12 |
| couple.svg | 540 | 1650 | 320 | bottom-center | 13 |
| butterfly.svg | 175 | 1200 | 70 | center | 14 |
| butterfly.svg (closing left) | 175 | 1200 | 56 | center | 14 |
| butterfly.svg (closing right) | 900 | 1180 | 60 | center | 14 |
| crest.svg | 80 | 155 | 920 | top-left | 20 |

The content safe area is x=150, y=470, width=780, height=970. The crest is placed separately in the landing group, with live M & G text in its shield. `?debug=1` draws the 1080 × 1920 grid, safe area, and intrinsic SVG bounds/name labels.

## Navigation and accessibility

- No hash: landing crest. A supported hash (`#hero`, `#blessing`, `#events`, `#countdown`, `#venues`, `#gallery`, `#live`, `#closing`) opens that room directly.
- Tap/click, swipe up, scroll down, Enter or Space opens the intro. Skip intro goes to Room 1 in the same arch.
- Vertical navigation changes rooms; horizontal gestures in the event and venue carousels change their current item.
- Browser back/forward follows room hashes. Non-current rooms are inert and marked aria-hidden.
- Reduced-motion mode keeps the same stage and replaces the camera pans and swarm with crossfades. The page contains only a no-script notice, not a second invitation layout.

## Verification status

The repository files and SVG intrinsic dimensions were audited. JavaScript syntax parsing passed for the runtime scripts; all local asset/CSS/JS references in `index.html` resolve, and the former layout files are absent from the branch. A Playwright workflow captures the landing and all eight rooms at 360×740, 390×844, 430×932 and 1440×900, measures SVG anchor positions, checks QR/calendar/gallery interactions, hash refresh, browser history, keyboard navigation and Skip intro, and uploads screenshots plus a JSON report as a GitHub Actions artifact. The latest browser run is pending; its result and any visual issues will be recorded here.

### Motion fidelity notes

The supplied couple illustration is a single composite SVG. Its entrance uses a decelerating step-like bob and glide, not independently articulated leg animation; a true walk cycle requires a new layered bride/groom illustration. The rendering is structured for compositing and pauses off-screen loops, but 60fps has not been benchmarked on a physical mid-range Android device.
