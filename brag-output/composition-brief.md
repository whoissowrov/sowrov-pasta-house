# Hyperframes Composition Brief: SOWROV Pasta House

## Objective
Create a 22-second polished launch-style brag video for **SOWROV Pasta House** showcasing its real interactive turning olive-wood pasta board, 6 classic worlds + 4 new house creations (10 total), `LA SALA` dining room, `LA TAVOLA` orbiting table, table-board reservation action, and iconic cobalt `SOWROV` footer.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Poster frame: `brag-output/brag.jpg` (baked as frame 0)
- Format: landscape — 1920x1080 at 30fps
- Duration: 22.0 seconds

## Source Material
- Project root: `c:\NIYD\My Creation\fast-food`
- Primary files read: `index.html`, `css/style.css`, `js/data.js`, `js/app.js`
- Product name: `SOWROV` (`SOWROV PASTA HOUSE`)
- Tagline / strongest claims:
  - `Ten Plates. Ten Worlds.`
  - `Sunday sauce, every day.`
  - `Every sheet is rolled the morning it is eaten.`
  - `MORE THAN DINNER. A long Sunday`
  - `ORDER FOR THE TABLE. Everything turns.`
  - `Good pasta, long tables.`
  - `ROLLED BY HAND · COOKED TO ORDER`
- Key UI / visual moments to recreate:
  - Dotted white circular seal with cobalt italic `S`
  - Turning olive-wood board with matching speckled cobalt-rim stoneware plates
  - Majolica radial ceramic medallion (cobalt on most worlds, terracotta on `NERO` & `NORMA` & `ZAFFERANO`)
  - Frosted pill bottom dish selector bar (`01`–`10`)
  - 4 NEW house creation cards (`07 BURRATA`, `08 ZAFFERANO`, `09 NORMA`, `10 PISTACCHIO`) with cobalt `NEW` badges
  - `LA SALA` dining room + `IL PASSE` sliding ribbon
  - `LA TAVOLA` cobalt sunburst + 10 orbiting plates + stats (`7am`, `64kg`, `10`, `0`)
  - `PULL UP A CHAIR.` reservation card with `HOLD MY TABLE` button & attached board (`4 NEW CREATIONS · €92`)
  - Full-bleed cobalt footer with 3D-extruded cream `SOWROV` wordmark + 5 floating ingredients
- Copy that must appear verbatim:
  - `SOWROV`
  - `Sunday sauce, every day.`
  - `TEN PLATES.` / `FOUR NEW CREATIONS.`
  - `MORE THAN DINNER.` / `A long Sunday`
  - `Good pasta,` / `long tables.`
  - `© 2026 SOWROV PASTA HOUSE`
  - `ROLLED BY HAND · COOKED TO ORDER`

## Creative Direction
- Tone preset: `polished`
- Creative direction: Sun-drenched Italian editorial launch film
- Interpretation: Confident 2-beat cadence (109.96 BPM), bold poster typography, crisp real-photo depth, zero SaaS fluff.
- Avoid: Generic SaaS claims, abstract filler blobs, equalizer/waveform bars, unreadable flashed text.

## Visual Identity
- Background tokens: `#B83412` (Pomodoro), `#355317` (Basilico), `#F7CD28` (Limone), `#4B2A14` (Tartufo), `#07142C` (Nero), `#C67205` (Carbonara), `#8E1B3A` (Burrata), `#0D5B62` (Zafferano), `#3C1B4E` (Norma), `#DDE7BA` (Pistacchio), `#FCFBE9` (Cream), `#0C0704` (Espresso), `#0C38B2` (Majolica Cobalt)
- Text: `#F9F4E8` (on dark), `#1A150E` (on light/cream), `#F5C97B` (warm gold accent)
- Fonts: `Anton` (display), `Barlow Condensed` (prices/stats), `Fraunces` (editorial serif/italic), `JetBrains Mono` (labels/eyebrows)
- Real project assets copied locally into `brag-output/composition/assets/img/`:
  - All 10 pasta plates (`pasta-*.png`)
  - `olive-board.png`, `dining-room.png`, `silver-fork.png`
  - Key floating ingredients (`ing-tomato-vine.png`, `ing-basil.png`, `ing-parmigiano.png`, `ing-chilli.png`, `ing-lemon-slice.png`, `ing-lemon-half.png`, `ing-truffle.png`, `ing-prawn.png`, `ing-guanciale.png`, `ing-burrata.png`, `ing-pistachio.png`, `ing-saffron.png`, `ing-eggplant.png`, `ing-mortadella.png`)

## Audio
- Music: `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (vol `0.34`, fade-in 0.35s, fade-out `20.2–22.0s`)
- Strong cue locks: `8.74s` (Scene 3 reveal), `13.11s` (Scene 4 `LA SALA`), `17.47s` (Scene 5 reservation card), `19.66s` (cobalt `SOWROV` slam)
- SFX selected (all low/medium HF risk from `sfx-analysis.md`, copied to `assets/sfx/`):
  - `assets/sfx/impact/impactSoft_medium_001.ogg` (`0.10s`, vol `0.68`)
  - `assets/sfx/impact/impactWood_medium_001.ogg` (`2.70s`, vol `0.58`)
  - `assets/sfx/interface/switch_007.ogg` (`3.82s`, vol `0.55`) — `LIMONE` light-theme flip
  - `assets/sfx/casino/card-slide-1.ogg` (`6.00s`, vol `0.58`) — `NERO` flip
  - `assets/sfx/impact/impactSoft_medium_004.ogg` (`8.72s`, vol `0.68`) — Scene 3 reveal
  - `assets/sfx/interface/click_003.ogg` (`9.29s`, `10.37s`, `11.46s`, vol `0.52`) — sequential new dish cards
  - `assets/sfx/impact/impactWood_medium_000.ogg` (`15.27s`, vol `0.65`) — `LA TAVOLA` table reveal
  - `assets/sfx/interface/click_002.ogg` (`18.56s`, vol `0.68`) — `HOLD MY TABLE` cursor click
  - `assets/sfx/impact/impactBell_heavy_000.ogg` (`19.64s`, vol `0.76`) — final cobalt `SOWROV` payoff
- Every overlapping `<audio>` element uses a unique ascending `data-track-index` (10 music, 11+ SFX).
- Audio-reactive: Subtle RMS-free CSS glow/breath synchronized with the music's beat grid (and if audio extraction helper is available later, optional per-frame RMS).

## Verification Notes
- Every factual claim (prices `€16–€29`, `7am`, `64kg`, `10` worlds, `0` shortcuts, `© 2026 SOWROV PASTA HOUSE`) matches `index.html` and `js/data.js` verbatim.
- Ensure every text element has strong WCAG contrast and zero overlap inside `1920x1080`.
- Validate via `npx hyperframes check` before rendering `brag-output/brag.mp4`.
