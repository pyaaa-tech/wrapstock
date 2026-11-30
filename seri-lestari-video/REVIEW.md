# Seri Lestari Spa — logo baharu (9:16) · review notes

**Output:** `out/seri-lestari-logo-baru.mp4`, 1080×1920, 30 fps, H.264 + AAC, 18.5 s.

## Maroon update (30 Nov)

- At the person's request, the new logo's black ground is now maroon **#5A1220**, saved as `assets/logo-baru-maroon.png` (lossless).
- Every gold artwork pixel is kept exactly as supplied. Only the background changed, with anti-aliased edges re-blended onto maroon.
- The film's black field (scene 4 ripple, scene 5's fourth strip and its hex label, the scene 6 end card, the page background) now uses #5A1220. The original `logo-baru.jpg` is kept in `assets/`.

## Inputs

- **New logo:** `assets/logo-baru.jpg` (1280×905, gold on pure `#000000`). It is shown whole, never cropped or recoloured, at 1.07× and then 1.113× (uniform scale). Its black ground is the film's black field. The field and the image measure the same black (25,24,21 after grain), so no rectangle edge shows.
- **Old logo:** `assets/logo-lama.png` (447×447), shown whole at 480×480 on a paper card.
- **Music:** `assets/lagu.mp3` (20.04 s). I used the section from 1.5 s to 20.0 s, saved as `assets/lagu-section.wav`: +9.3 dB gain and a true-peak limiter, measuring −14.3 LUFS and −1.1 dBTP. The 0.5 s fade-in and 1.5 s fade-out are `<audio>` attributes.
- **Footage:** none supplied, so scene 2 uses the no-footage fallback (batik lines inside the letters).
- **Palette (k-means on the logo's gold pixels):** `#D1A961` (dominant), `#C18E40`, `#DABD83`, `#9B815D`, `#6B5437`; lightest `#E8D29E`; background `#000000`. Derived: paper `#F5EDDD`, ink `#241C12`.
- **Beats:** 80.7 BPM, 0.74 s apart. The track's drum entrance is at 12.03 s in the track, which is **10.525 s in the video** (the new-logo reveal).

## Timing (video seconds)

| Scene | Span | Hero, snapped to |
| --- | --- | --- |
| 1 | 0–2.295 | Fraunces morph wght 300→500, SOFT 0→100; cut on beat 2.295 |
| 2 | 2.295–5.255 | Three-speed parallax, then the zoom through the "I" from beat 3.775 to a gold field |
| 3 | 5.255–8.945 | Line enters on 6.015; ink-in-water dissolve from beat 7.415 |
| 4 | 8.945–12.025 | Ripple from beat 8.945; logo lands on the hit at 10.525; orbit at 20 s per turn |
| 5 | 12.025–15.015 | Curtains drop on half-beats 12.025, 12.40, 12.775 and 13.15; headline 12.775, body 13.515 |
| 6 | 15.015–18.5 | Curtains open on 15.015 onto the end card; seal at 24 s per turn; pandan draws in |

## Creative calls

- **Colour story:** paper (announcement), then gold (the accent field), then the logo's own black, which is the new identity. The frame and labels switch from ink to gold as the black arrives.
- **Corner labels:** placed at y 230 and y 1472, inside your safe zone, with hairline rails at y 266 and y 1460 instead of sitting on the 60 px frame corners.
- **Curtain strips:** they hang from the top rail, and a gold hairline outlines the black strip so it reads on the black ground.
- **No soft shadow on the new logo:** it sits on its own black ground, so a shadow would not show.
- **Handle (`[@USERNAME]`) and logo meaning (`[MAKSUD LOGO]`):** both were blank and are left out. Add the handle as a line in `#s6-acc`'s block in `compositions/s6.html`.

## What was checked

- **Measured:** `hyperframes check` passes. Remaining warnings:
  - `outside_safe_zone`, because HyperFrames' built-in zone (y 288–1248) is stricter than your 220 / 420 / 140 px brief, which everything follows.
  - `text_below_floor` on the 22–24 px mono labels, which is the size you asked for.
  - Two contrast warnings on the corner labels while they fade out during the ripple (9.25 s).
- **Looked at:** stills at 0, 1.5, 2.6, 3.5, 4.1–4.8, 5.1, 6, 7.8–8.6, 9.5–10.6, 11.6, 12.5, 13.8, 15.4, 16 and 17.8 s.
- **Audio:** measured, not heard.

## Weakest shot

Scene 2's zoom. About 0.2 s before the field turns fully gold, a sliver of paper shows past the slanted "I". With more time I'd zoom into a solid letter cell instead.
